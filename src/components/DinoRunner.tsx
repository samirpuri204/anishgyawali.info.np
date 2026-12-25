import { useEffect, useRef, useState } from 'react';
import '../styles/dino.css';

const BEST_STORAGE_KEY = 'sky-portfolio:dino-best';

const DINO_SPRITE = [
  '..........#######.',
  '.........#########',
  '.........##.######',
  '.........#########',
  '.........#####....',
  '.........######...',
  '#.......#####.....',
  '#......######.....',
  '##....##########..',
  '###..########..#..',
  '.############.....',
  '..##########......',
  '...########.......',
  '.....#####........',
  '......####........',
];

const OBS_DIAMOND = [
  '...#...#...',
  '..#.....#..',
  '.#.......#.',
  '#.........#',
  '.#.......#.',
  '..#.....#..',
  '...#...#...',
];

const OBS_PARENS = [
  '..##...##..',
  '.#.......#.',
  '.#.......#.',
  '#.........#',
  '.#.......#.',
  '.#.......#.',
  '..##...##..',
];

const OBS_ANGLE = [
  '...#.....#.#...',
  '..#......#..#..',
  '.#......#....#.',
  '#......#......#',
  '.#....#......#.',
  '..#...#.....#..',
  '...#.#.....#...',
];

interface ObstacleShape {
  rows: string[];
  width: number;
  height: number;
  minScore: number;
}

function makeShape(rows: string[], minScore = 0): ObstacleShape {
  return {
    rows,
    width: 2 * rows[0].length,
    height: 2 * rows.length,
    minScore,
  };
}

const FIRST_SHAPE = makeShape(OBS_DIAMOND);

const OBSTACLE_SHAPES: ObstacleShape[] = [
  FIRST_SHAPE,
  makeShape(OBS_PARENS),
  makeShape(['###.....###', '#.........#', '#.........#', '#.........#', '#.........#', '#.........#', '###.....###']),
  makeShape(['..#.....#..', '.#.......#.', '#.........#', '#.........#', '#.........#', '.#.......#.', '..#.....#..']),
  makeShape(['........', '.....#..', '####..#.', '.......#', '####..#.', '.....#..', '........']),
  makeShape(['.........', '.#....#..', '.#....#..', '###..###.', '.#....#..', '.#....#..', '.........']),
  makeShape(['.#...#.', '#######', '.#...#.', '.#...#.', '#######', '.#...#.', '.#...#.'], 25),
  makeShape(['###...#', '#.#..#.', '###.#..', '...#...', '..#.###', '.#..#.#', '#...###'], 25),
  makeShape(['...#....', '#..#....', '#.#####.', '...#....', '#.#####.', '.#......', '#.......'], 25),
  makeShape(['.###....###.', '#...#..#...#', '.##.....##..', '.##.....##..', '#..##..#..##', '#..#...#..#.', '.##.#...##.#'], 25),
  makeShape(OBS_ANGLE, 25),
  makeShape(OBS_DIAMOND.map((row, idx) => `${row}...${OBS_PARENS[idx]}`), 55),
  makeShape([...OBS_ANGLE, '.'.repeat(OBS_ANGLE[0].length), ...OBS_ANGLE], 100),
];

const GAIT_FRAMES: Array<[number, number, number]> = [
  [2, 3, 5],
  [1, 2, 5],
  [0, 0, 5],
  [-1, -2, 5],
  [-2, -3, 5],
  [-1, -2, 3],
  [1, 0, 3],
  [2, 2, 4],
];

const IDLE_LEG: [number, number, number] = [0, 0, 5];
const JUMP_LEG: [number, number, number] = [-1, 1, 3];

interface GameState {
  elapsed: number;
  distance: number;
  lift: number;
  velocity: number;
  gait: number;
  obstacles: Array<{ x: number; shape: ObstacleShape }>;
  gapJitter: number;
}

function createInitialState(width = 320): GameState {
  return {
    elapsed: 0,
    distance: 0,
    lift: 0,
    velocity: 0,
    gait: 0,
    obstacles: [{ x: width - FIRST_SHAPE.width - 1, shape: FIRST_SHAPE }],
    gapJitter: 0.12,
  };
}

function drawPixels(ctx: CanvasRenderingContext2D, rows: string[], x: number, y: number) {
  ctx.fillStyle = '#fff';
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '#') {
        ctx.fillRect(x + 2 * c, y + 2 * r, 2, 2);
      }
    }
  });
}

function drawLeg(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  [knee, ankle, len]: [number, number, number],
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, 2, 2);
  ctx.fillRect(x + knee, y + 2, 2, 2);
  ctx.fillRect(x + 2 * knee, y + 4, 2, 2);
  for (let i = 3; i < len; i++) {
    const px = Math.round(knee + ((ankle - knee) * (i - 2)) / (len - 2));
    ctx.fillRect(x + 2 * px, y + 2 * i, 2, 2);
  }
  ctx.fillRect(x + 2 * ankle, y + 2 * len, 4, 2);
}

function renderScene(canvas: HTMLCanvasElement, state: GameState, running: boolean) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, 76);

  if (state.distance > 0) {
    ctx.fillStyle = '#ffffff42';
    const offset = Math.round(state.distance) % 72;
    for (let gx = -offset; gx < canvas.width; gx += 72) {
      ctx.fillRect(gx, 74, 7, 1);
      ctx.fillRect(gx + 19, 72, 2, 1);
    }
  }

  for (const obs of state.obstacles) {
    if (obs.x < canvas.width && obs.x + obs.shape.width > 0) {
      drawPixels(ctx, obs.shape.rows, Math.round(obs.x), 76 - obs.shape.height);
    }
  }

  const baseY = 64 - Math.round(state.lift);
  const frameIdx = Math.floor(state.gait * GAIT_FRAMES.length) % GAIT_FRAMES.length;
  const frontLeg =
    state.lift > 0 ? JUMP_LEG : running ? GAIT_FRAMES[frameIdx] : IDLE_LEG;
  const backLeg =
    state.lift > 0
      ? JUMP_LEG
      : running
        ? GAIT_FRAMES[(frameIdx + GAIT_FRAMES.length / 2) % GAIT_FRAMES.length]
        : IDLE_LEG;

  drawLeg(ctx, 57, baseY, backLeg, '#bcbcbc');
  drawLeg(ctx, 63, baseY, frontLeg, '#fff');

  const bob = running && state.lift === 0 && frameIdx % 4 === 2 ? 1 : 0;
  drawPixels(ctx, DINO_SPRITE, 45, baseY + 2 - 2 * DINO_SPRITE.length - bob);
}

function readBestScore(): number {
  try {
    const val = Number(localStorage.getItem(BEST_STORAGE_KEY));
    return Number.isSafeInteger(val) && val > 0 ? val : 0;
  } catch {
    return 0;
  }
}

export function DinoRunner() {
  const [phase, setPhase] = useState<'ready' | 'running' | 'over'>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState>(createInitialState());

  function triggerAction() {
    if (phase !== 'running') {
      stateRef.current = createInitialState(canvasRef.current?.width || 320);
      setScore(0);
      setPhase('running');
    } else if (stateRef.current.lift === 0) {
      stateRef.current.velocity = 250;
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const syncSize = () => {
      const w = canvas.clientWidth;
      if (w && w !== canvas.width) {
        canvas.width = w;
        if (stateRef.current.elapsed === 0) {
          stateRef.current.obstacles[0].x = w - FIRST_SHAPE.width - 1;
        }
        renderScene(canvas, stateRef.current, false);
      }
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || phase === 'over') return;

    if (phase === 'ready') {
      renderScene(canvas, stateRef.current, false);
      const id = requestAnimationFrame(() => setBest((prev) => Math.max(prev, readBestScore())));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    let lastTime: number | undefined;
    let lastScore = 0;

    const tick = (now: number) => {
      const dt =
        lastTime === undefined || document.hidden
          ? 0
          : Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const s = stateRef.current;
      s.elapsed += dt;
      const nextScore = Math.floor(10 * s.elapsed);
      s.velocity -= 780 * dt;
      s.lift = Math.max(0, s.lift + s.velocity * dt);

      const speed = Math.min(310, 110 + 0.15 * canvas.width) + Math.min(165, nextScore);
      const move = speed * dt;
      s.distance += move;

      if (s.lift === 0 && s.velocity <= 0) {
        s.velocity = 0;
        s.gait += Math.min(3.7, speed / 80) * dt;
      }

      for (const obs of s.obstacles) {
        obs.x -= move;
      }

      const lastObs = s.obstacles[s.obstacles.length - 1];
      const gapFactor = Math.max(0.74, 1.02 - 0.0024 * nextScore) + s.gapJitter;
      if (lastObs.x + lastObs.shape.width + speed * gapFactor <= canvas.width) {
        const pool = OBSTACLE_SHAPES.filter(
          (shape) => shape.minScore <= nextScore && shape !== lastObs.shape
        );
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        s.obstacles.push({ x: canvas.width, shape: chosen });
        s.gapJitter = 0.24 * Math.random();
      }

      if (s.obstacles.length > 1 && s.obstacles[0].x + s.obstacles[0].shape.width < 0) {
        s.obstacles.shift();
      }

      if (nextScore !== lastScore) {
        lastScore = nextScore;
        setScore(nextScore);
      }

      const hit = s.obstacles.some(
        ({ x, shape }) => x < 78 && x + shape.width > 57 && s.lift < shape.height - 4
      );
      renderScene(canvas, s, !hit);

      if (hit) {
        const stored = readBestScore();
        const nextBest = Math.max(best, nextScore, stored);
        setBest(nextBest);
        try {
          if (nextBest > stored) {
            localStorage.setItem(BEST_STORAGE_KEY, String(nextBest));
          }
        } catch {
          // ignore storage quota errors
        }
        setPhase('over');
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [best, phase]);

  return (
    <div className="dino-runner">
      <button
        type="button"
        aria-describedby="footer-dino-instructions"
        onClick={triggerAction}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && phase !== 'ready') {
            e.preventDefault();
            stateRef.current = createInitialState(canvasRef.current?.width || 320);
            setScore(0);
            setPhase('ready');
          }
          if (e.key === ' ' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (!e.repeat) triggerAction();
          }
        }}
      >
        <span className="dino-labels">
          <span>
            {phase === 'ready' ? 'Play Dino' : phase === 'running' ? 'Jump' : 'Play again'}
          </span>
          <span aria-hidden="true">
            {score} <span className="dino-best">Best {best}</span>
          </span>
        </span>
        <canvas
          ref={canvasRef}
          className="dino-scene"
          width={320}
          height={76}
          aria-hidden="true"
        />
      </button>
      <span id="footer-dino-instructions" className="sr-only">
        Tap or press Space or Arrow Up to jump over code symbols. Press Escape to reset.
      </span>
      <span className="sr-only" role="status">
        {phase === 'over' ? `Run over. Score ${score}. Best ${best}.` : ''}
      </span>
    </div>
  );
}
