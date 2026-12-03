/*
 * Figma-style smoothed corners ("corner smoothing") as a CSS clip-path for fixed-size shapes.
 * Same geometry as Figma's squircle: each corner is a circular arc flanked by two Bézier curves,
 * so with 60% smoothing the curve starts 1.6 × radius from the corner.
 */

const round = (value: number) => Math.round(value * 1000) / 1000;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

function cornerParams(radius: number, smoothing: number, budget: number) {
  const maxSmoothing = budget / radius - 1;
  const s = Math.max(0, Math.min(smoothing, maxSmoothing));
  const p = Math.min((1 + s) * radius, budget);
  const arcMeasure = 90 * (1 - s);
  const arc = Math.sin(rad(arcMeasure / 2)) * radius * Math.SQRT2;
  const alpha = (90 - arcMeasure) / 2;
  const p3ToP4 = radius * Math.tan(rad(alpha / 2));
  const beta = 45 * s;
  const c = p3ToP4 * Math.cos(rad(beta));
  const d = c * Math.tan(rad(beta));
  const b = (p - arc - c - d) / 3;
  const a = 2 * b;
  return { a: round(a), b: round(b), c: round(c), d: round(d), p: round(p), arc: round(arc), r: round(radius) };
}

/** SVG path of a width × height rectangle with Figma-smoothed corners. */
export function smoothRectPath(width: number, height: number, radius: number, smoothing = 0.6) {
  const { a, b, c, d, p, arc, r } = cornerParams(radius, smoothing, Math.min(width, height) / 2);
  const ab = round(a + b);
  const bc = round(b + c);
  const abc = round(a + b + c);
  return [
    `M ${round(width - p)} 0`,
    `c ${a} 0 ${ab} 0 ${abc} ${d}`,
    `a ${r} ${r} 0 0 1 ${arc} ${arc}`,
    `c ${d} ${c} ${d} ${bc} ${d} ${abc}`,
    `L ${width} ${round(height - p)}`,
    `c 0 ${a} 0 ${ab} ${-d} ${abc}`,
    `a ${r} ${r} 0 0 1 ${-arc} ${arc}`,
    `c ${-c} ${d} ${-bc} ${d} ${-abc} ${d}`,
    `L ${p} ${height}`,
    `c ${-a} 0 ${-ab} 0 ${-abc} ${-d}`,
    `a ${r} ${r} 0 0 1 ${-arc} ${-arc}`,
    `c ${-d} ${-c} ${-d} ${-bc} ${-d} ${-abc}`,
    `L 0 ${p}`,
    `c 0 ${-a} 0 ${-ab} ${d} ${-abc}`,
    `a ${r} ${r} 0 0 1 ${arc} ${-arc}`,
    `c ${c} ${-d} ${bc} ${-d} ${abc} ${-d}`,
    "Z",
  ].join(" ");
}

/** The same shape as a CSS `clip-path` value. */
export function smoothClipPath(width: number, height: number, radius: number, smoothing = 0.6) {
  return `path("${smoothRectPath(width, height, radius, smoothing)}")`;
}
