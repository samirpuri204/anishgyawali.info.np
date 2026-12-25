import { useEffect, useRef } from 'react';
import { YoyoSpool } from './Icons';

interface PullState {
  rest: { angle: number; length: number };
  current: { angle: number; length: number };
  frame: number;
  grab?: { pointerId: number; offsetX: number; offsetY: number };
}

const DEG_TO_RAD = Math.PI / 180;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function HeroYoyo() {
  const containerRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const stateRef = useRef<PullState | null>(null);

  function applyPose(state: PullState, next: { angle: number; length: number }) {
    state.current = next;
    lineRef.current?.style.setProperty('--pull-angle', `${next.angle}deg`);
    lineRef.current?.style.setProperty('--pull-length', `${100 * next.length}%`);
  }

  function initPull(): PullState | null {
    const line = lineRef.current;
    if (!line) return null;
    if (stateRef.current) {
      cancelAnimationFrame(stateRef.current.frame);
      return stateRef.current;
    }
    const styles = getComputedStyle(line);
    const rest = {
      angle: Number.parseFloat(styles.rotate) || 0,
      length: Number.parseFloat(styles.getPropertyValue('--yoyo-extension')) / 100 || 0.28,
    };
    const nextState: PullState = { rest, current: rest, frame: 0 };
    stateRef.current = nextState;
    applyPose(nextState, rest);
    return nextState;
  }

  function releasePull(state: PullState) {
    const line = lineRef.current;
    if (!line) return;
    line.dataset.pull = 'return';
    const start = state.current;
    const { rest } = state;
    const t0 = performance.now();

    const finish = () => {
      delete line.dataset.pull;
      line.style.removeProperty('--pull-angle');
      line.style.removeProperty('--pull-length');
      stateRef.current = null;
    };

    if (
      start === rest ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      finish();
      return;
    }

    const tick = (now: number) => {
      const p = (now - t0) / 620;
      if (p >= 1) {
        finish();
        return;
      }
      const w = 11 * p;
      const decay = Math.exp(-5.7 * p) * (Math.cos(w) + (5.7 / 11) * Math.sin(w));
      applyPose(state, {
        angle: clamp(rest.angle + (start.angle - rest.angle) * decay, -55, 55),
        length: clamp(rest.length + (start.length - rest.length) * decay, 0.04, 1.22),
      });
      state.frame = requestAnimationFrame(tick);
    };
    state.frame = requestAnimationFrame(tick);
  }

  function endPointer(e: React.PointerEvent<HTMLButtonElement>) {
    const state = stateRef.current;
    if (state?.grab && state.grab.pointerId === e.pointerId) {
      state.grab = undefined;
      releasePull(state);
    }
  }

  useEffect(() => {
    return () => {
      if (stateRef.current) {
        cancelAnimationFrame(stateRef.current.frame);
      }
    };
  }, []);

  return (
    <span className="character-yoyo" ref={containerRef}>
      <span className="yoyo-line" ref={lineRef} data-animated="true">
        <span className="yoyo-string" aria-hidden="true" />
        <button
          type="button"
          className="yoyo-handle"
          aria-label="Play with the yo-yo"
          onPointerDown={(e) => {
            if (e.button !== 0 || !e.isPrimary || stateRef.current?.grab) return;
            const box = containerRef.current;
            const line = lineRef.current;
            if (!box || !line) return;
            const state = initPull();
            if (!state) return;
            const rect = box.getBoundingClientRect();
            const rad = state.current.angle * DEG_TO_RAD;
            const len = state.current.length * rect.height;
            state.grab = {
              pointerId: e.pointerId,
              offsetX: e.clientX - (rect.left + rect.width / 2 - Math.sin(rad) * len),
              offsetY: e.clientY - (rect.top + Math.cos(rad) * len),
            };
            line.dataset.pull = 'drag';
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const state = stateRef.current;
            const box = containerRef.current;
            if (!state?.grab || state.grab.pointerId !== e.pointerId || !box) return;
            const rect = box.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const pad = rect.width / 2 + 8;
            const dx = clamp(e.clientX - cx - state.grab.offsetX, pad - cx, window.innerWidth - pad - cx);
            const dy = Math.max(0, e.clientY - rect.top - state.grab.offsetY);
            applyPose(state, {
              angle: clamp(Math.atan2(-dx, dy) / DEG_TO_RAD, -55, 55),
              length: clamp(Math.hypot(dx, dy) / rect.height, 0.04, 1.22),
            });
          }}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
          onLostPointerCapture={endPointer}
          onClick={(e) => {
            if (e.detail !== 0) return;
            if (
              stateRef.current?.grab ||
              window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ) {
              return;
            }
            const state = initPull();
            if (!state) return;
            applyPose(state, {
              angle: state.current.angle,
              length: Math.min(1.22, state.current.length + 0.35),
            });
            releasePull(state);
          }}
        >
          <YoyoSpool />
        </button>
      </span>
    </span>
  );
}
