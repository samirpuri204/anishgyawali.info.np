import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';

const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

export function AboutStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || !('IntersectionObserver' in window)) return;

    const letters = el.querySelectorAll('.statement-letter');
    const cues = parent.querySelectorAll<HTMLElement>('[data-about-cue]');
    const mq = window.matchMedia(MOTION_QUERY);
    let cleanup: (() => void) | undefined;

    const init = () => {
      const mm = gsap.matchMedia();
      cleanup = () => mm.revert();

      mm.add(
        {
          motion: MOTION_QUERY,
          compact: '(max-width: 700px), (pointer: coarse)',
        },
        (ctx) => {
          const conditions = ctx.conditions;
          if (!conditions?.motion) return;

          const computed = getComputedStyle(el);
          const accent = computed.getPropertyValue('--about-accent').trim() || '#403c42';
          const baseColor = computed.color;
          const targets = conditions.compact
            ? el.querySelectorAll('.statement-chunk')
            : letters;

          const accentProps = conditions.compact
            ? {}
            : {
                scale: 1.12,
                rotation: gsap.utils.wrap([-4, 2, -2, 4, 1, -3, 3]),
                textShadow: `0 0 0.045em ${accent}`,
              };
          const settleProps = conditions.compact
            ? {}
            : {
                scale: 1,
                rotation: 0,
                textShadow: '0 0 0 transparent',
              };

          const stagger = { amount: 1.6, from: 'start' as const };
          const tl = gsap.timeline({ paused: true });

          tl.fromTo(
            targets,
            { color: '#666' },
            { color: accent, ...accentProps, duration: 0.12, ease: 'power1.out', stagger },
            0
          ).to(
            targets,
            { color: baseColor, ...settleProps, duration: 0.16, ease: 'power1.inOut', stagger },
            0.12
          );

          const compactText = text.replace(/\s+/g, '');
          cues.forEach((cueEl) => {
            const phrase = cueEl.dataset.aboutCue?.replace(/\s+/g, '');
            if (!phrase || letters.length < 2) return;
            const idx = compactText.indexOf(phrase);
            if (idx < 0) return;
            const center = idx + phrase.length / 2;
            const at = (center / (letters.length - 1)) * 1.6 + 0.12;
            tl.fromTo(
              cueEl,
              { opacity: 0, scale: 0.7, y: 10 },
              { opacity: 1, scale: 1, y: 0, ease: 'back.out(1.7)', duration: 0.42 },
              at
            );
          });

          let started = false;
          const observer = new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.target === parent) {
                  if (!entry.isIntersecting && started) {
                    tl.pause(0);
                    started = false;
                  }
                  continue;
                }
                if (!started && entry.intersectionRatio >= 0.25) {
                  started = true;
                  tl.restart();
                }
              }
            },
            { threshold: [0, 0.25] }
          );

          observer.observe(parent);
          observer.observe(el);
          return () => observer.disconnect();
        }
      );
    };

    if (mq.matches) {
      init();
    } else {
      mq.addEventListener('change', init, { once: true });
    }

    return () => {
      mq.removeEventListener('change', init);
      cleanup?.();
    };
  }, [text]);

  return (
    <p className="about-statement" data-text-reveal="copy" ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, wIdx) => (
          <Fragment key={wIdx}>
            {wIdx > 0 && ' '}
            <span className="statement-chunk">
              {[...word].map((ch, cIdx) => (
                <span className="statement-letter" key={cIdx}>
                  {ch}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </p>
  );
}
