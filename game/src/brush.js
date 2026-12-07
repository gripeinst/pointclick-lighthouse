// Canvas brushes: the small shared vocabulary every painted thing is built
// from, plus the storm window's two arch paths. No game state lives here.

export function linear(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function radial(ctx, x, y, r0, r1, stops) {
  const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

// The arched storm window's glass opening, shared by the painter and the rain.
export function windowArch(ctx) {
  ctx.beginPath();
  ctx.moveTo(86, 408);
  ctx.lineTo(86, 300);
  ctx.bezierCurveTo(86, 152, 178, 66, 270, 66);
  ctx.bezierCurveTo(362, 66, 454, 152, 454, 300);
  ctx.lineTo(454, 408);
  ctx.closePath();
}

// The same arch inset past the frame's inner edge: rain stays on the glass.
export function windowGlass(ctx) {
  ctx.beginPath();
  ctx.moveTo(102, 402);
  ctx.lineTo(102, 302);
  ctx.bezierCurveTo(102, 164, 186, 84, 270, 84);
  ctx.bezierCurveTo(354, 84, 438, 164, 438, 302);
  ctx.lineTo(438, 402);
  ctx.closePath();
}
