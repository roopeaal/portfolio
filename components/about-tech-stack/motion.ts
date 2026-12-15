import type { createRenderer } from "./render";

type Point = { x: number; y: number };
export type Ball = Point & {
  home: Point;
  radius: number;
  vx: number;
  vy: number;
  rx: number;
  ry: number;
};
type Drag = Point & {
  id: number;
  ball: Ball;
  start: Point;
  moving: boolean;
  last: number;
};
type Renderer = ReturnType<typeof createRenderer>;

const clamp = (n: number, min: number, max: number) => Math.min(Math.max(min, n), max);
const step = 1 / 120;

// Pick the number of rows using the actual panel, including landscape phones.
// Offset shorter rows and vary diameter and height for a loose packing.
function layout(width: number, height: number, count: number) {
  const rows = clamp(Math.round(Math.sqrt(count * height / width) * 1.08), 2, count);
  const cols = Math.ceil(count / rows);
  const base = Math.min((width - 18) / cols, (height - 18) / rows) * (rows === 2 ? .43 : .46);
  const dx = Math.min((width - 18) / cols, base * 2.85);
  const dy = Math.min((height - 18) / rows, base * 2.5);
  const slots: (Point & { radius: number })[] = [];
  for (let r = 0; r < rows; r++) {
    const n = Math.round(count * (r + 1) / rows) - Math.round(count * r / rows);
    for (let c = 0; c < n; c++) {
      const i = slots.length;
      const radius = base * (i === 7 ? 1.13 : .94 + .13 * Math.sin(i * 5.2 + .3));
      const x = width / 2 + dx * (c - (n - 1) / 2) + base * .17 * Math.cos(i * 4.1);
      const y = height / 2 + dy * (r - (rows - 1) / 2) + base * .31 * Math.sin(i * 2);
      slots.push({
        radius,
        x: clamp(x, radius + 7, width - radius - 7),
        y: clamp(y, radius + 7, height - radius - 7),
      });
    }
  }
  return slots;
}

function collide(a: Ball, b: Ball, held?: Ball) {
  const x = b.x - a.x;
  const y = b.y - a.y;
  const sum = a.radius + b.radius + 3;
  if (x * x + y * y >= sum * sum) return;
  const distance = Math.hypot(x, y);
  const nx = distance ? x / distance : 1;
  const ny = distance ? y / distance : 0;
  const share = a === held ? 0 : b === held ? 1 : b.radius ** 2 / (a.radius ** 2 + b.radius ** 2);
  const closing = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
  const impulse = Math.max(0, closing) * 1.62;
  const overlap = sum - distance;
  a.x -= nx * overlap * share;
  a.y -= ny * overlap * share;
  b.x += nx * overlap * (1 - share);
  b.y += ny * overlap * (1 - share);
  a.vx -= nx * impulse * share;
  a.vy -= ny * impulse * share;
  b.vx += nx * impulse * (1 - share);
  b.vy += ny * impulse * (1 - share);
}

export function animateStack(stage: HTMLUListElement, canvas: HTMLCanvasElement, shuffle: HTMLButtonElement) {
  const elements = Array.from(stage.querySelectorAll("button"));
  let balls: Ball[] = [];
  let width = 0;
  let height = 0;
  let drag: Drag | undefined;
  let frame = 0;
  let lastFrame = 0;
  let remainder = 0;
  let stopAt = 0;
  let renderer: Renderer | undefined;
  const controller = new AbortController();
  const { signal } = controller;

  function advance() {
    // Tether the centres, not the logos. A throw can scatter neighbours,
    // but no skill drifts away or ends up turned to the back.
    const held = drag?.moving ? drag.ball : undefined;
    for (const b of balls) {
      if (held !== b) {
        b.vx += ((b.home.x - b.x) * 23 - b.vx * 5.1) * step;
        b.vy += ((b.home.y - b.y) * 23 - b.vy * 5.1) * step;
        b.x += b.vx * step;
        b.y += b.vy * step;
      }
    }
    // A wall or another contact may undo part of a previous separation.
    // Iterate the small set of constraints for tightly packed phone sizes.
    for (let pass = 0; pass < 8; pass++) {
      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        for (let j = 0; j < i; j++) collide(b, balls[j], held);
        const edge = b.radius + 5;
        if ((b.x < edge && b.vx < 0) || (b.x > width - edge && b.vx > 0)) b.vx *= -.66;
        if ((b.y < edge && b.vy < 0) || (b.y > height - edge && b.vy > 0)) b.vy *= -.66;
        b.x = clamp(b.x, edge, width - edge);
        b.y = clamp(b.y, edge, height - edge);
      }
    }
    for (const b of balls) {
      b.rx += (clamp(b.vy * .001, -.47, .47) - b.rx) * .09;
      b.ry += (clamp(b.vx * .001, -.47, .47) - b.ry) * .09;
    }
  }

  function draw() {
    balls.forEach((b, i) => {
      const button = elements[i];
      button.style.transform = "translate3d(" + (b.x - b.radius) + "px," + (b.y - b.radius) + "px,0)";
      // Keep the tooltip inside the stage even after a shuffle or a throw.
      if (button.matches(":hover, :focus-visible")) {
        const shift = clamp(b.x, 62, width - 62) - b.x;
        button.style.setProperty("--shift", shift + "px");
        button.style.setProperty("--label-y", b.y + b.radius > height - 23 ? "-16px" : "calc(100% - 9px)");
      }
    });
    renderer?.draw(balls);
  }

  function tick(now: number) {
    remainder += Math.min(Math.max(now - lastFrame, 0), 50) / 1000;
    lastFrame = now;
    while (remainder >= step) {
      advance();
      remainder -= step;
    }
    draw();
    frame = now < stopAt ? requestAnimationFrame(tick) : 0;
  }

  function wake() {
    const now = performance.now();
    stopAt = now + 2500;
    if (!frame) {
      lastFrame = now;
      frame = requestAnimationFrame(tick);
    }
  }

  function resize() {
    if (!stage.clientWidth || !stage.clientHeight) return;
    if (width === stage.clientWidth && height === stage.clientHeight) return;
    width = stage.clientWidth;
    height = stage.clientHeight;
    drag = undefined;
    balls = layout(width, height, elements.length).map((home, i) => {
      elements[i].style.width = home.radius * 2 + "px";
      const speed = balls.length ? 0 : home.radius * 3.2;
      return { home, ...home, vx: speed * Math.cos(i * 4), vy: speed * Math.sin(i * 4), rx: 0, ry: 0 };
    });
    renderer?.resize(width, height);
    draw();
    wake();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  resize();

  shuffle.addEventListener("click", () => {
    const slots = balls.map(b => b.home);
    for (const b of balls) {
      const [slot] = slots.splice(Math.floor(Math.random() * slots.length), 1);
      b.home = slot;
      b.vx = (Math.random() - .5) * b.radius * 17;
      b.vy = (Math.random() - .5) * b.radius * 17;
    }
    wake();
  }, { signal });

  stage.addEventListener("focusin", draw, { signal });
  let moved = false;
  stage.addEventListener("pointerdown", (event) => {
    if (drag || !event.isPrimary || event.button !== 0) return;
    const target = (event.target as Element).closest("button");
    if (!target) return;
    const ball = balls[elements.indexOf(target)];
    const start = { x: event.clientX, y: event.clientY };
    moved = false;
    drag = { ball, id: event.pointerId, start, x: ball.x, y: ball.y, moving: false, last: performance.now() };
    target.setPointerCapture(event.pointerId);
  }, { signal });
  stage.addEventListener("pointermove", e => {
    if (!drag) {
      if (e.pointerType !== "mouse" || e.buttons) return;
      const target = (e.target as Element).closest("button");
      if (!target) return;
      const b = balls[elements.indexOf(target)];
      b.vx = clamp(b.vx + e.movementX * 1.8, -240, 240);
      b.vy = clamp(b.vy + e.movementY * 1.8, -240, 240);
      wake();
      return;
    }
    if (e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.start.x;
    const dy = e.clientY - drag.start.y;
    if (!drag.moving && Math.hypot(dx, dy) < 6) return;
    moved = drag.moving = true;
    const b = drag.ball;
    const now = performance.now();
    const dt = Math.max(8, now - drag.last) / 1000;
    const x = clamp(drag.x + dx, b.radius, width - b.radius);
    const y = clamp(drag.y + dy, b.radius, height - b.radius);
    b.vx = clamp((x - b.x) / dt, -1100, 1100);
    b.vy = clamp((y - b.y) / dt, -1100, 1100);
    b.x = x;
    b.y = y;
    drag.last = now;
    wake();
  }, { signal });

  function release(e: PointerEvent) {
    if (!drag || drag.id !== e.pointerId) return;
    if (performance.now() - drag.last > 70) drag.ball.vx = drag.ball.vy = 0;
    drag = undefined;
    wake();
  }
  stage.addEventListener("lostpointercapture", release, { signal });
  stage.addEventListener("pointercancel", release, { signal });
  stage.addEventListener("pointerup", release, { signal });
  stage.addEventListener("click", e => {
    if (moved && e.detail) e.stopPropagation();
  }, { capture: true, signal });

  // DOM buttons already display a complete, playable version. WebGL adds
  // lighting and rotation only, so slow connections and context loss are safe.
  function fallback() {
    delete stage.dataset.lit;
    renderer?.dispose();
    renderer = undefined;
  }
  canvas.addEventListener("webglcontextlost", fallback, { signal });
  let gl: WebGL2RenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    // Privacy settings can block WebGL context creation entirely.
  }
  if (gl) {
    void import("./render").then(({ createRenderer }) => {
      if (signal.aborted || !gl || gl.isContextLost()) return;
      renderer = createRenderer(canvas, gl);
      renderer.resize(width, height);
      draw();
      stage.dataset.lit = "true";
    }).catch(fallback);
  }

  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    fallback();
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
