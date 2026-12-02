/** Path helpers for the generated hair parts (curls, strands). Framework-free. */
export type Pt = readonly [number, number]

const r2 = (n: number) => Math.round(n * 10) / 10

/** Points on a circle, screen angles in degrees (0 = right, 90 = down), clockwise. */
export function arcPoints(cx: number, cy: number, r: number, from: number, to: number, steps: number): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i <= steps; i++) {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180
    out.push([r2(cx + r * Math.cos(a)), r2(cy + r * Math.sin(a))])
  }
  return out
}

/**
 * Bumps between consecutive points: each segment is an arc that bulges to the left of
 * the direction of travel, so a clockwise outline gets curls on its outside.
 * `bulge` > 1 flattens the bumps (radius = half the segment length times bulge).
 */
export function scallop(pts: readonly Pt[], bulge = 1, move = true): string {
  let d = move ? `M${pts[0][0]},${pts[0][1]}` : `L${pts[0][0]},${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    const r = r2((Math.hypot(x1 - x0, y1 - y0) / 2) * bulge)
    d += `A${r},${r} 0 0 1 ${x1},${y1}`
  }
  return d
}

/** Same outline, moved and scaled about (cx, cy): used for the lit inner part of a curly mass. */
export function shift(pts: readonly Pt[], dx: number, dy: number, k: number, cx: number, cy: number): Pt[] {
  return pts.map(([x, y]) => [r2(cx + (x - cx) * k + dx), r2(cy + (y - cy) * k + dy)] as Pt)
}
