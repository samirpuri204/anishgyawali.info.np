import { useEffect, useRef } from 'react';
import { YoyoSpool } from './Icons';

interface Waypoint {
  x: number;
  y: number;
}

const WAYPOINTS: Waypoint[] = [
  { x: 790, y: 180 },
  { x: 230, y: 540 },
  { x: 730, y: 900 },
];

const DESKTOP_CURVES: Array<[number, number, number, number, number, number]> = [
  [690, 70, 790, 94, 790, 180],
  [790, 350, 230, 370, 230, 540],
  [230, 710, 730, 730, 730, 900],
  [730, 978, 640, 1030, 520, 1080],
];

const CANVAS_W = 612;
const CANVAS_H = Math.round(713440 / 1146);

interface PoseSpec {
  name: string;
  src: string;
  head: number;
  hand: [number, number];
  string: number;
  swing: number;
}

const RELEASE_POSE: PoseSpec = {
  name: 'release',
  src: '/images/character-space-release-scream.webp',
  head: 0.46,
  hand: [0.125, 0.433],
  string: 56,
  swing: -9,
};

const GLIDE_POSE: PoseSpec = {
  name: 'glide',
  src: '/images/character-space-glide-gasp.webp',
  head: 0.29,
  hand: [0.038, 0.58],
  string: 66,
  swing: 15,
};

const POSES: PoseSpec[] = [
  { name: 'seated', src: '', head: 0.47, hand: [0.0742, 0.3703], string: 46, swing: 0 },
  RELEASE_POSE,
  GLIDE_POSE,
  {
    name: 'roll',
    src: '/images/character-space-roll-scream.webp',
    head: 0.67,
    hand: [0.107, 0.398],
    string: 73,
    swing: -14,
  },
  { ...GLIDE_POSE, src: '/images/character-space-glide-bracing.webp', swing: 5 },
  { ...RELEASE_POSE, swing: -16 },
  {
    name: 'bank',
    src: '/images/character-fall-bank-scream.webp',
    head: 0.42,
    hand: [0.048, 0.46],
    string: 61,
    swing: -16,
  },
  {
    name: 'tumble',
    src: '/images/character-fall-tumble.webp',
    head: 0.75,
    hand: [0.9, 0.5],
    string: 50,
    swing: 15,
  },
  { ...GLIDE_POSE, src: '/images/character-space-glide-shout.webp', swing: 9 },
  {
    name: 'landing',
    src: '/images/character-fall-landing.webp',
    head: 0.53,
    hand: [0.052, 0.35],
    string: 45,
    swing: -25,
  },
];

const POSE_SCALE_BOOST: Record<string, number> = {
  seated: 0,
  release: 0.1,
  glide: 0,
  roll: 0.13,
  bank: 0.15,
  tumble: 0.07,
  landing: 0,
};

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (t: number) => t * t * (3 - 2 * t);

function windowEase(x: number, center: number, width: number) {
  const t = clamp((x - center * (1 - width)) / width);
  return t * t * (3 - 2 * t);
}

function headBend(t: number, amount: number) {
  const s = clamp((0.68 - t) / 0.58);
  return amount * s * s * (3 - 2 * s);
}

interface Beat {
  scroll: number;
  x: number;
  y: number;
  scale: number;
  angle: number;
}

interface Cue {
  start: number;
  end: number;
}

interface Plan {
  width: number;
  height: number;
  viewportWidth: number;
  viewportHeight: number;
  lightweightArtwork: boolean;
  beats: Beat[];
  floor: number;
  approach: Beat;
  impact: Beat;
  cues: Cue[];
}

function interpolateBeats(beats: Beat[], scrollY: number) {
  const idx = beats.findIndex((b) => b.scroll >= scrollY);
  if (idx <= 0) {
    return beats[idx === 0 ? 0 : beats.length - 1];
  }
  const b1 = beats[idx - 1];
  const b2 = beats[idx];
  const b0 = beats[idx - 2] ?? b1;
  const b3 = beats[idx + 1] ?? b2;
  const span = b2.scroll - b1.scroll;
  const t = clamp((scrollY - b1.scroll) / span);
  const s = smoothstep(t);

  const hermite = (key: 'x' | 'y' | 'scale' | 'angle') => {
    const m1 = ((b2[key] - b0[key]) / (b2.scroll - b0.scroll)) * span;
    const m2 = ((b3[key] - b1[key]) / (b3.scroll - b1.scroll)) * span;
    return lerp(b1[key], b2[key], s) + t * (1 - t) * ((1 - t) * m1 - t * m2);
  };

  return {
    x: hermite('x'),
    y: hermite('y'),
    scale: hermite('scale'),
    angle: hermite('angle'),
  };
}

function poseForScroll(cues: Cue[], scrollY: number) {
  const idx = cues.findIndex(({ end }) => scrollY < end);
  if (idx < 0) return { from: POSES.length - 1, to: POSES.length - 1, progress: 0 };
  const { start, end } = cues[idx];
  return {
    from: idx,
    to: idx + 1,
    progress: smoothstep(clamp((scrollY - start) / (end - start))),
  };
}

function createFlightController(mapEl: HTMLElement) {
  const svg = mapEl.querySelector('.experience-map-svg');
  const track = svg?.querySelector('.experience-track') as SVGPathElement | null;
  const routeReveal = svg?.querySelector('.experience-route-reveal') as SVGPathElement | null;
  const mobileReveal = svg?.querySelector('.experience-mobile-reveal') as SVGRectElement | null;
  const trace = svg?.querySelector('.experience-trace') as SVGPathElement | null;
  const plane = mapEl.querySelector('.experience-plane') as HTMLElement | null;

  if (!svg || !track || !routeReveal || !mobileReveal || !trace || !plane) return null;

  const stops = [...mapEl.querySelectorAll<HTMLElement>('[data-flight-stop]')];
  const narrowMq = window.matchMedia('(max-width: 760px)');
  const stopRatios = WAYPOINTS.map((w) => w.y / 1080);
  const milestoneRatios = [0, ...stopRatios, 1];

  let width = 0;
  let height = 0;
  let svgLeft = 0;
  let isNarrow = false;
  let startScroll = 0;
  let totalLen = 0;
  let samples: DOMPoint[] = [];
  let stopLengths: number[] = [];
  const lastArrival = stops.map(() => -1);
  let lastProgress = -1;
  let arrivedCount = -1;

  function samplePoint(len: number) {
    const idx = Math.max(0, Math.min(960, (960 * len) / totalLen));
    const lo = Math.min(959, Math.floor(idx));
    const frac = idx - lo;
    const p0 = samples[lo];
    const p1 = samples[lo + 1];
    return {
      x: p0.x + (p1.x - p0.x) * frac,
      y: p0.y + (p1.y - p0.y) * frac,
    };
  }

  let lastInfo = { x: 0, crossTrack: 0, bank: 0, progress: 0 };

  return {
    measure(viewportHeight: number) {
      const rect = svg.getBoundingClientRect();
      startScroll = rect.top + window.scrollY - 0.62 * viewportHeight;
      svgLeft = rect.left;
      lastProgress = -1;

      if (rect.width !== width || rect.height !== height || isNarrow !== narrowMq.matches) {
        width = rect.width;
        height = rect.height;
        isNarrow = narrowMq.matches;

        const d = isNarrow
          ? (() => {
              const railX = width - 23;
              const step = height / WAYPOINTS.length;
              return (
                `M${railX + 7} 0 C${railX + 7} ${0.2 * step} ${railX} ${0.3 * step} ${railX} ${0.5 * step}` +
                WAYPOINTS.map((_, i) => {
                  const y0 = step * (i + 0.5);
                  const y1 = Math.min(height, y0 + step);
                  const cx = railX + (i === 1 ? 17 : -30);
                  return `C${cx} ${y0 + (y1 - y0) / 3} ${cx} ${y1 - (y1 - y0) / 3} ${railX} ${y1}`;
                }).join('')
              );
            })()
          : (() => {
              const sx = width / 1000;
              const sy = height / 1080;
              return (
                `M${650 * sx} 0` +
                DESKTOP_CURVES.map(
                  ([x1, y1, x2, y2, x3, y3]) =>
                    `C${x1 * sx} ${y1 * sy} ${x2 * sx} ${y2 * sy} ${x3 * sx} ${y3 * sy}`
                ).join('')
              );
            })();

        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        track.setAttribute('d', d);
        trace.setAttribute('d', d);
        routeReveal.setAttribute('d', d);
        mobileReveal.setAttribute('width', String(width));

        totalLen = track.getTotalLength();
        routeReveal.style.strokeDasharray = `${totalLen} ${totalLen}`;
        samples = Array.from({ length: 961 }, (_, i) => track.getPointAtLength((i * totalLen) / 960));

        stopLengths = [
          0,
          ...WAYPOINTS.map((wp) => {
            const tx = isNarrow ? width - 23 : (wp.x * width) / 1000;
            const ty = (wp.y * height) / 1080;
            let bestIdx = 0;
            let bestDist = Infinity;
            samples.forEach((pt, i) => {
              const dist = Math.hypot(pt.x - tx, pt.y - ty);
              if (dist < bestDist) {
                bestDist = dist;
                bestIdx = i;
              }
            });
            return (bestIdx * totalLen) / 960;
          }),
          totalLen,
        ];
      }

      return { start: startScroll, end: startScroll + height };
    },

    draw(scrollY: number) {
      if (!totalLen) return lastInfo;
      const progress = clamp((scrollY - startScroll) / height);
      if (progress === lastProgress) {
        return lastInfo;
      }

      const segIdx = Math.max(
        1,
        milestoneRatios.findIndex((r, i) => i > 0 && progress <= r)
      );
      const local = (progress - milestoneRatios[segIdx - 1]) / (milestoneRatios[segIdx] - milestoneRatios[segIdx - 1]);
      const pathLen = stopLengths[segIdx - 1] + (stopLengths[segIdx] - stopLengths[segIdx - 1]) * local;

      const cur = samplePoint(pathLen);
      const prev = samplePoint(pathLen - 6);
      const next = samplePoint(pathLen + 6);
      const dx = next.x - prev.x;
      const dy = next.y - prev.y;
      const deg = (180 * Math.atan2(dy, dx)) / Math.PI;
      const bank = (180 * Math.atan2(dx, Math.hypot(4, dy))) / Math.PI;

      if (isNarrow) {
        mobileReveal.setAttribute('height', String(cur.y));
      } else {
        routeReveal.style.strokeDashoffset = String(totalLen - pathLen);
      }
      plane.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) rotate(${deg}deg)`;

      const nextArrived = stopRatios.filter((r) => progress >= r).length;
      if (nextArrived !== arrivedCount) {
        stops.forEach((st, i) => st.toggleAttribute('data-flight-arrived', i < nextArrived));
        arrivedCount = nextArrived;
      }

      stops.forEach((st, i) => {
        const arrival = clamp(((progress - stopRatios[i]) * height + 112) / 220);
        if (lastArrival[i] !== arrival) {
          st.style.setProperty('--arrival', arrival.toFixed(4));
          lastArrival[i] = arrival;
        }
      });

      if (lastProgress === -1) {
        mapEl.setAttribute('data-flight-motion', '');
      }
      lastProgress = progress;

      lastInfo = {
        x: svgLeft + cur.x,
        crossTrack: cur.x / width,
        bank,
        progress,
      };
      return lastInfo;
    },

    clear() {
      mapEl.removeAttribute('data-flight-motion');
      stops.forEach((st, i) => {
        st.removeAttribute('data-flight-arrived');
        st.style.removeProperty('--arrival');
        lastArrival[i] = -1;
      });
      plane.style.removeProperty('transform');
      lastProgress = -1;
      arrivedCount = -1;
    },
  };
}

export function FallingCharacter() {
  const layerRef = useRef<HTMLDivElement>(null);
  const airRef = useRef<SVGSVGElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const air = airRef.current;
    const figure = figureRef.current;
    const ctx = canvasRef.current?.getContext('2d');

    const heroCharacter = document.querySelector<HTMLElement>('.hero-character');
    const seatedImg = heroCharacter?.querySelector<HTMLImageElement>('.hero-seated-art');
    const emptyChairImg = heroCharacter?.querySelector<HTMLImageElement>('.hero-empty-chair');
    const aboutEl = document.getElementById('about');
    const workEl = document.getElementById('work');
    const expEl = document.getElementById('experience');
    const contactEl = document.getElementById('contact');
    const landingEl = contactEl?.querySelector<HTMLElement>('.fall-landing');
    const groundEl = landingEl?.querySelector<HTMLElement>('.fall-ground');

    if (
      !layer ||
      !air ||
      !figure ||
      !ctx ||
      !heroCharacter ||
      !seatedImg ||
      !emptyChairImg ||
      !aboutEl ||
      !workEl ||
      !expEl ||
      !contactEl ||
      !landingEl ||
      !groundEl
    ) {
      return;
    }

    const motionMq = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const mapEl = expEl.querySelector<HTMLElement>('.experience-map');
    const flight = mapEl ? createFlightController(mapEl) : null;

    const imageCache = new Map<string, HTMLImageElement>();
    const poseImages = POSES.map(({ src }) => {
      if (!src) return seatedImg;
      const existing = imageCache.get(src);
      if (existing) return existing;
      const img = new Image();
      img.fetchPriority = 'low';
      imageCache.set(src, img);
      return img;
    });
    const allImages = [seatedImg, ...imageCache.values()];
    const seatedClip = new Path2D(
      'M379 0H690V225C674 256 653 277 623 296C691 301 753 316 784 352L884 464C951 482 997 523 1000 585L979 663L932 675L912 635L901 572L844 560L810 565L786 601L777 642C871 660 937 701 950 769L982 947L1060 1220L1146 1308V1372H753L686 1011L677 913L654 833C630 811 618 811 592 806C546 799 508 813 480 842L455 928L411 1149L406 1325H180L196 1169L249 1082L237 1010L262 960L220 911L220 858L247 797L266 717L341 673L365 657L368 606L357 567L339 548L307 524L272 544L240 536L201 540L163 537L117 540L0 531V335L226 340L241 428C283 355 341 304 381 293L448 281L420 248L399 208L380 187Z'
    );

    const offsetYFor = (idx: number) => (POSES[idx].name === 'landing' ? 0.064 : 0);

    let plan: Plan | null = null;
    let routeBounds: { start: number; end: number } | undefined;
    let rafId = 0;
    let measureRaf = 0;
    let smoothScroll = window.scrollY;
    let lastTime = 0;
    let lastScroll = smoothScroll;
    let velocity = 0;
    let lastBend = Infinity;
    let lastBlend = -1;
    let lastFrom = -1;
    let lastTo = -1;
    let lastFlightInfo: { x: number; crossTrack: number; bank: number; progress: number } | null = null;

    const reset = () => {
      plan = null;
      routeBounds = undefined;
      flight?.clear();
      cancelAnimationFrame(rafId);
      rafId = 0;
      landingEl.hidden = true;
      layer.hidden = true;
      contactEl.removeAttribute('data-fall-ready');
      contactEl.removeAttribute('data-fall-landed');
      heroCharacter.removeAttribute('data-in-flight');
    };

    const drawPortrait = (
      fromIdx: number,
      toIdx: number,
      blend: number,
      bend: number,
      headShiftFrom: number,
      headShiftTo: number
    ) => {
      const renderLayer = (
        img: HTMLImageElement,
        offsetY: number,
        headShift: number,
        isNext: boolean
      ) => {
        ctx.save();
        const clipSeated = fromIdx === 0 && !isNext;
        if (clipSeated) {
          ctx.setTransform(520 / 1146, 0, 0, CANVAS_H / 1372, 46, 0);
          ctx.clip(seatedClip);
        }
        const oy = offsetY * CANVAS_H;
        const shift = headShift + (fromIdx === 0 && !isNext ? 0 : bend);
        if (blend === 0 && shift === 0) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.drawImage(img, 46, oy, 520, CANVAS_H);
          ctx.restore();
          return;
        }
        ctx.globalCompositeOperation = isNext ? 'lighter' : 'source-over';
        const srcScaleY = img.naturalHeight / CANVAS_H;
        const sliceH = blend === 0 ? 28 : 10;
        for (let y = 0; y < CANVAS_H; y += sliceH) {
          const h = Math.min(sliceH, CANVAS_H - y);
          const ratio = y / CANVAS_H;
          const maskAlpha = windowEase(blend, (y + h / 2) / CANVAS_H, 0.21);
          const alpha = isNext ? maskAlpha : 1 - maskAlpha;
          if (alpha < 0.004) continue;
          const srcY = Math.max(0, y - oy);
          const dstY = Math.max(y, oy);
          const drawH = Math.min(y + h - dstY, CANVAS_H - srcY);
          if (drawH <= 0) continue;
          ctx.globalAlpha = alpha;
          const dx0 = headBend(ratio, shift);
          const dx1 = headBend((y + h) / CANVAS_H, shift);
          const skew = (dx1 - dx0) / h;
          ctx.setTransform(1, 0, skew, 1, 46 + dx0 - skew * y, 0);
          ctx.drawImage(img, 0, srcY * srcScaleY, img.naturalWidth, drawH * srcScaleY, 0, dstY, 520, drawH);
        }
        ctx.restore();
      };

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      renderLayer(poseImages[fromIdx], offsetYFor(fromIdx), headShiftFrom, false);
      if (blend > 0) {
        renderLayer(poseImages[toIdx], offsetYFor(toIdx), headShiftTo, true);
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      const scrollY = window.scrollY;
      const dtScale = lastTime ? clamp((now - lastTime) / 16.67, 0.6, 3) : 1;
      lastTime = now;
      velocity = lerp(velocity, clamp((scrollY - lastScroll) / (40 * dtScale), -1, 1), 0.44);
      lastScroll = scrollY;

      const diff = scrollY - smoothScroll;
      smoothScroll = Math.abs(diff) < 0.42 ? scrollY : smoothScroll + diff * (1 - 0.73 ** dtScale);
      const stillMoving = Math.abs(scrollY - smoothScroll) >= 0.42 || Math.abs(velocity) > 0.015;
      const inFlight = scrollY > 30;

      if (routeBounds) {
        const nextInfo = flight?.draw(inFlight ? smoothScroll : scrollY);
        if (nextInfo) lastFlightInfo = nextInfo;
      }

      if (!plan) {
        if (stillMoving) scheduleTick();
        return;
      }

      layer.hidden = !inFlight;
      heroCharacter.toggleAttribute('data-in-flight', inFlight);

      if (!inFlight) {
        smoothScroll = scrollY;
        contactEl.removeAttribute('data-fall-landed');
        landingEl.style.setProperty('--splash-opacity', '0');
        return;
      }

      const effScroll = Math.min(smoothScroll, scrollY) < 100 ? scrollY : smoothScroll;
      const {
        width,
        height,
        viewportWidth,
        viewportHeight,
        lightweightArtwork,
        beats,
        approach,
        impact,
        floor,
        cues,
      } = plan;

      const landingProgress = clamp((effScroll - approach.scroll) / Math.max(1, impact.scroll - approach.scroll));
      const landed = effScroll >= impact.scroll;
      const bounceT = clamp((effScroll - impact.scroll) / 68);
      const bounceWave = Math.sin(bounceT * Math.PI) * (1 - bounceT);

      const cueState = poseForScroll(cues, effScroll);
      const poseA = POSES[cueState.from];
      const poseB = POSES[cueState.to];
      const tumbleMix = lerp(
        Number(poseA.name === 'tumble'),
        Number(poseB.name === 'tumble'),
        cueState.progress
      );

      let state: { x: number; y: number; scale: number; angle: number };
      if (landed) {
        state = {
          ...impact,
          y: floor - scrollY - 10 * bounceWave,
          angle: impact.angle + 5 * bounceWave,
        };
      } else if (effScroll >= approach.scroll) {
        const lp2 = landingProgress * landingProgress;
        state = {
          x: lerp(approach.x, impact.x, landingProgress),
          y: Math.min(lerp(approach.y, impact.y, lp2), floor - scrollY),
          scale: lerp(approach.scale, impact.scale, lp2),
          angle: lerp(approach.angle, impact.angle, lp2),
        };
      } else {
        state = interpolateBeats(beats, effScroll);
        if (lastFlightInfo && routeBounds && lastFlightInfo.progress > 0 && lastFlightInfo.progress < 1) {
          const blendIn = smoothstep(
            clamp(
              Math.min(
                (effScroll - routeBounds.start) / 140,
                (routeBounds.end - effScroll) / 92,
                (approach.scroll - effScroll) / 100
              )
            )
          );
          const wave = Math.sin(lastFlightInfo.progress * Math.PI * 4);
          const lateral = Math.min(180, 0.125 * viewportWidth) * clamp((lastFlightInfo.crossTrack - 0.5) / 0.19, -1, 1);
          state = {
            x: lerp(state.x, lastFlightInfo.x + lateral, blendIn),
            y: lerp(state.y, 0.52 * viewportHeight + 27 * wave, blendIn),
            scale: lerp(state.scale, state.scale * (0.9 + 0.09 * wave + 0.18 * tumbleMix), blendIn),
            angle: lerp(state.angle, 0.63 * lastFlightInfo.bank + 8 * wave + 12 * tumbleMix, blendIn),
          };
        }
      }

      const airborneStart = clamp((effScroll - 55) / 280);
      const tiltVel = velocity * airborneStart * (1 - landingProgress);
      const angle = state.angle - 18 * tiltVel;
      const rad = (angle * Math.PI) / 180;
      const boost = lerp(POSE_SCALE_BOOST[poseA.name], POSE_SCALE_BOOST[poseB.name], cueState.progress);
      const scale = clamp(state.scale * (1 + boost * airborneStart * (1 - landingProgress)), 0.14, 1);
      const squash = landed ? (1 - bounceT) ** 3 : 0;
      const sx = scale * (1 + 0.08 * squash);
      const sy = scale * (1 - 0.095 * squash + 0.055 * Math.max(0, tiltVel));

      const pivotY = height * scale * 0.47;
      const sin = Math.sin(rad);
      const cos = Math.cos(rad);
      const tx = -sin * pivotY;
      const ty = (cos - 1) * pivotY;

      const boxW = width * (1 + 92 / 520) * sx;
      const boxH = height * sy;
      const minY = (Math.abs(cos) * boxH + Math.abs(sin) * boxW) / 2 - ty + (cos * boxH) / 2 + 12;
      const rawY = state.y + tiltVel * Math.min(73, 0.16 * viewportHeight);
      const clampMix = smoothstep(clamp((effScroll - 118) / 170)) * (1 - landingProgress);
      const finalY = Math.min(lerp(rawY, Math.max(rawY, minY), clampMix), viewportHeight - 10);

      const minX = Math.min(
        viewportWidth / 2,
        lerp(
          Math.hypot(width, height) * scale * 0.42 + 4,
          (Math.abs(cos) * boxW + Math.abs(sin) * boxH) / 2 + Math.abs(tx + (sin * boxH) / 2) + 6,
          clampMix
        )
      );
      const finalX = clamp(state.x, minX, viewportWidth - minX);

      figure.style.transform = `translate3d(${finalX - width / 2 + tx}px, ${finalY - height + ty}px, 0) rotate(${angle}deg) scale(${sx}, ${sy})`;

      const landingEase = smoothstep(landingProgress);
      const airStrength = smoothstep(airborneStart) * (1 - landingEase);
      layer.toggleAttribute('data-airborne', airStrength > 0);
      layer.style.setProperty('--fall-drift-strength', String(airStrength));

      const airOpacity = airStrength * lerp(0.43, 0.78, clamp(1.6 * velocity + Math.max(0, diff) / 160));
      const streaming = airOpacity > 0.015;
      air.toggleAttribute('data-streaming', streaming);
      air.style.opacity = String(streaming ? airOpacity : 0);
      air.style.transform = `translate3d(${finalX}px, ${finalY - pivotY}px, 0) translate(-50%, -50%) rotate(${0.22 * angle}deg) scale(${(width * scale) / 150})`;
      layer.toggleAttribute('data-near-floor', landingProgress > 0.3);

      const dominant = cueState.progress < 0.5 ? cueState.from : cueState.to;
      const { from: fromIdx, to: toIdx, progress: blend } =
        cueState.from !== 0 || lightweightArtwork
          ? { from: dominant, to: dominant, progress: 0 }
          : cueState;

      const pa = POSES[fromIdx];
      const pb = POSES[toIdx];
      const handYA = pa.hand[1] + offsetYFor(fromIdx);
      const handYB = pb.hand[1] + offsetYFor(toIdx);
      const bend = lightweightArtwork ? 0 : landed ? 8 * bounceWave : (8 * sin + 9 * tiltVel) * airborneStart;
      const midHead = lerp(pa.head, pb.head, windowEase(blend, 0.12, 0.21));
      const headShiftA = (midHead - pa.head) * 520;
      const headShiftB = (midHead - pb.head) * 520;
      const handMix = windowEase(blend, (handYA + handYB) / 2, 0.21);

      if (Math.abs(bend - lastBend) > 0.23 || blend !== lastBlend || fromIdx !== lastFrom || toIdx !== lastTo) {
        drawPortrait(fromIdx, toIdx, blend, bend, headShiftA, headShiftB);
        lastBend = bend;
        lastBlend = blend;
        lastFrom = fromIdx;
        lastTo = toIdx;

        const hxA = pa.hand[0] + headBend(handYA, headShiftA + (fromIdx === 0 ? 0 : bend)) / 520;
        const hxB = pb.hand[0] + headBend(handYB, headShiftB + bend) / 520;
        figure.style.setProperty('--fall-hand-x', `${100 * lerp(hxA, hxB, handMix)}%`);
        figure.style.setProperty('--fall-hand-y', `${100 * lerp(handYA, handYB, handMix)}%`);
      }

      const strLen = lerp(pa.string, pb.string, handMix) + 18 * Math.abs(tiltVel);
      const strSwing = lerp(pa.swing, pb.swing, handMix);
      figure.style.setProperty('--fall-string-length', `${landed ? 49 + 28 * bounceWave : strLen}%`);
      figure.style.setProperty(
        '--fall-string-angle',
        `${landed ? strSwing + 45 * bounceWave : strSwing - 24 * Math.sin(rad) - 36 * tiltVel + 9 * Math.sin(effScroll / 134)}deg`
      );
      layer.toggleAttribute('data-yoyo-moving', airStrength + landingEase > 0.015);
      figure.style.setProperty('--fall-yoyo-sway', `${14 * airStrength + 10 * landingEase}deg`);
      figure.style.setProperty('--fall-yoyo-travel', `${17 * airStrength + 25 * landingEase}%`);

      contactEl.toggleAttribute('data-fall-landed', landed);
      landingEl.style.setProperty('--splash-opacity', landed ? String(lerp(0.28, 1, clamp(1.8 * bounceT))) : '0');
      landingEl.style.setProperty('--splash-scale', String(lerp(0.32, 1, clamp(1.8 * bounceT))));

      if (stillMoving) scheduleTick();
    };

    const scheduleTick = () => {
      if (!rafId && (plan || routeBounds)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const measure = () => {
      if (!motionMq.matches) {
        reset();
        return;
      }
      const vh = window.innerHeight;
      routeBounds = flight?.measure(vh);
      imageCache.forEach((img, src) => {
        if (!img.getAttribute('src')) img.src = src;
      });
      if (!emptyChairImg.naturalWidth || allImages.some((img) => !img.naturalWidth)) {
        scheduleTick();
        return;
      }

      landingEl.hidden = false;
      const charRect = seatedImg.getBoundingClientRect();
      const groundRect = groundEl.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const sy = window.scrollY;
      const topOf = (el: HTMLElement) => el.getBoundingClientRect().top + sy;

      const isCompact = vw <= 700;
      const floorY = groundRect.top + sy;
      const floorX = groundRect.left + groundRect.width / 2;
      const midW = Math.min(isCompact ? Math.min(116, 0.36 * vw) : 198, 0.3 * vh);
      const endW = Math.min(isCompact ? 124 : 194, 0.4 * vh);
      const midScale = Math.min(0.54, midW / charRect.width);
      const endScale = Math.min(0.63, endW / charRect.width);
      const docH = document.documentElement.scrollHeight;
      const impactScroll = Math.max(1, docH - vh - clamp(0.1 * vh, 58, 98));
      const approachScroll = Math.max(
        impactScroll - clamp(0.32 * vh, 150, 295),
        Math.min((routeBounds?.end ?? 0) + 80, impactScroll - 115)
      );
      const aboutY = topOf(aboutEl) - 0.42 * vh;
      const workY = topOf(workEl) - 0.18 * vh;
      const expY = Math.min(topOf(expEl) - 0.19 * vh, (routeBounds?.start ?? Infinity) - 70, approachScroll - 170);
      const rStart = routeBounds?.start ?? expY;
      const rEnd = routeBounds?.end ?? approachScroll;
      const contactY = Math.max(topOf(contactEl) - 0.52 * vh, (routeBounds?.end ?? -Infinity) + 45);

      const beats: Beat[] = [];
      const pushBeat = (scroll: number, x: number, y: number, scale: number, angle: number) => {
        const prev = beats[beats.length - 1]?.scroll ?? -1;
        beats.push({ scroll: Math.max(prev + 1, scroll), x, y, scale, angle });
      };

      const startY = charRect.bottom + sy;
      const startX = charRect.left + charRect.width / 2;

      pushBeat(0, startX, startY, 1, 0);
      pushBeat(42, startX, startY - 42, 1, 0);
      pushBeat(118, startX + 0.055 * vw, startY - 63, 0.88, -10);
      pushBeat(aboutY, vw * (isCompact ? 0.87 : 0.81), vh * (isCompact ? 0.57 : 0.69), 1.25 * midScale, -13);
      pushBeat(workY, 0.89 * vw, vh * (isCompact ? 0.26 : 0.31), 1.1 * midScale, 10);
      pushBeat(lerp(workY, expY, 0.56), 0.9 * vw, vh * (isCompact ? 0.36 : 0.39), 1.07 * midScale, -4);
      pushBeat(expY, vw * (isCompact ? 0.91 : 0.87), 0.53 * vh, 0.91 * midScale, -12);
      pushBeat(Math.min(contactY, approachScroll - 72), vw * (isCompact ? 0.82 : 0.58), 0.51 * vh, 1.08 * midScale, 14);
      pushBeat(approachScroll, floorX + (isCompact ? 22 : 38), Math.min(0.53 * vh, floorY - impactScroll - 54), 0.92 * endScale, -9);

      plan = {
        width: charRect.width,
        height: charRect.height,
        viewportWidth: vw,
        viewportHeight: vh,
        lightweightArtwork: isCompact || coarseMq.matches,
        beats,
        floor: floorY,
        approach: beats[beats.length - 1],
        impact: { scroll: impactScroll, x: floorX, y: floorY - impactScroll, scale: endScale, angle: 0 },
        cues: [
          { start: 42, end: 116 },
          { start: Math.max(145, 0.34 * aboutY), end: Math.max(210, 0.7 * aboutY) },
          { start: lerp(aboutY, workY, 0.62), end: lerp(aboutY, workY, 0.78) },
          { start: lerp(workY, expY, 0.21), end: lerp(workY, expY, 0.39) },
          { start: lerp(workY, expY, 0.64), end: lerp(workY, expY, 0.83) },
          { start: lerp(rStart, rEnd, 0.24), end: lerp(rStart, rEnd, 0.35) },
          { start: lerp(rStart, rEnd, 0.41), end: lerp(rStart, rEnd, 0.49) },
          { start: lerp(rStart, rEnd, 0.64), end: lerp(rStart, rEnd, 0.75) },
          { start: impactScroll - 9, end: impactScroll + 9 },
        ],
      };

      contactEl.setAttribute('data-fall-ready', '');
      figure.style.width = `${charRect.width}px`;
      lastScroll = smoothScroll = window.scrollY;
      velocity = 0;
      lastTime = 0;
      scheduleTick();
    };

    const queueMeasure = () => {
      if (!measureRaf) {
        measureRaf = requestAnimationFrame(() => {
          measureRaf = 0;
          measure();
        });
      }
    };

    allImages.forEach((img) => img.addEventListener('load', queueMeasure));
    emptyChairImg.addEventListener('load', queueMeasure);

    const ro = new ResizeObserver(queueMeasure);
    ro.observe(seatedImg);
    ro.observe(contactEl);
    ro.observe(workEl);
    ro.observe(aboutEl);
    ro.observe(expEl);

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', queueMeasure);
    motionMq.addEventListener('change', measure);
    coarseMq.addEventListener('change', queueMeasure);

    queueMeasure();

    return () => {
      cancelAnimationFrame(measureRaf);
      ro.disconnect();
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', queueMeasure);
      motionMq.removeEventListener('change', measure);
      coarseMq.removeEventListener('change', queueMeasure);
      allImages.forEach((img) => img.removeEventListener('load', queueMeasure));
      emptyChairImg.removeEventListener('load', queueMeasure);
      reset();
    };
  }, []);

  return (
    <div className="fall-layer" ref={layerRef} aria-hidden="true" hidden>
      <svg ref={airRef} className="fall-air" viewBox="0 0 200 220" fill="none">
        <path d="M26 85C22 69 18 61 19 44" />
        <path d="M42 139C36 123 37 110 32 100" />
        <path d="M17 175C14 168 12 161 12 154" />
        <path d="M170 79C173 64 180 55 180 36" />
        <path d="M183 152C188 139 189 127 190 115" />
        <path d="M157 192C160 185 163 176 164 166" />
      </svg>
      <div className="fall-figure" ref={figureRef} style={{ aspectRatio: '1146 / 1372' }}>
        <canvas
          className="fall-portrait"
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          style={{ width: `${(1 + 92 / 520) * 100}%`, left: `${(-46 / 520) * 100}%` }}
        />
        <span className="character-yoyo fall-yoyo">
          <span className="yoyo-line">
            <span className="yoyo-string" />
            <span className="yoyo-handle">
              <YoyoSpool />
            </span>
          </span>
        </span>
      </div>
    </div>
  );
}
