// The interface painted into the same canvas: hotspot rings and labels, the
// keeper's dialogue panel, the pocket strip, the hint line, the win banner and
// the title card. Every control is drawn, so the screenshots show the game.
import { HOTSPOTS, ITEMS } from './state.js';
import { linear } from './brush.js';

const SERIF = "Georgia, 'Iowan Old Style', 'Times New Roman', serif";
const SANS = "'Trebuchet MS', 'Segoe UI', sans-serif";

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function textPlate(ctx, text, x, y, size, color, plate) {
  ctx.save();
  ctx.font = `${size}px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '2px';
  const w = ctx.measureText(text).width + 26;
  if (plate) {
    rounded(ctx, x - w / 2, y - 14, w, 27, 6);
    ctx.fillStyle = plate;
    ctx.fill();
    ctx.strokeStyle = 'rgba(242,180,92,0.24)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

// ---------------------------------------------------------------- hotspots

export function drawHotspots(ctx, state, t) {
  const hover = state.hover;
  HOTSPOTS.forEach((spot, index) => {
    const done =
      (spot.id === 'chest' && state.chestOpen) ||
      (spot.id === 'logbook' && state.notes.includes('logbook'));

    const phase = index * 1.7;
    const pulse = 2.6 * Math.sin(t * 2.1 + phase);
    const active = hover === spot.id;
    const r = spot.r + pulse + (active ? 3 : 0);
    const alpha = (active ? 0.85 : done ? 0.34 : 0.52) + 0.12 * Math.sin(t * 2.1 + phase);

    ctx.save();
    // Dark halo so a dashed amber ring reads on any paint.
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = active ? 'rgba(4,13,17,0.6)' : 'rgba(4,13,17,0.42)';
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.setLineDash([7, 7]);
    ctx.lineDashOffset = -t * 10;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = active
      ? `rgba(255,217,160,${Math.min(0.95, alpha + 0.2)})`
      : `rgba(242,180,92,${alpha})`;
    ctx.lineWidth = active ? 3 : 2.2;
    ctx.stroke();
    ctx.setLineDash([]);

    if (active) {
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, r + 8, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,217,160,0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, r - 9, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,217,160,0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // A check badge on the two errands already run.
    if (done) {
      ctx.beginPath();
      ctx.arc(spot.x + r * 0.72, spot.y - r * 0.72, 11, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(4,13,17,0.85)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,217,160,0.6)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(spot.x + r * 0.72 - 4, spot.y - r * 0.72);
      ctx.lineTo(spot.x + r * 0.72 - 1, spot.y - r * 0.72 + 4);
      ctx.lineTo(spot.x + r * 0.72 + 5, spot.y - r * 0.72 - 4);
      ctx.strokeStyle = '#ffd9a0';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    const labelY = spot.y + spot.r + 22;
    textPlate(
      ctx,
      spot.label,
      spot.x,
      labelY,
      18,
      active ? '#ffe6b8' : done ? 'rgba(242,214,166,0.7)' : '#f2d6a6',
      active ? 'rgba(30,20,8,0.8)' : 'rgba(4,13,17,0.62)',
    );
    ctx.restore();
  });

  if (hover) {
    const spot = HOTSPOTS.find((s) => s.id === hover);
    if (spot) {
      const offset = {
        chest: [70, -42],
        logbook: [-86, -38],
        lens: [84, -34],
      }[spot.id] ?? [58, -36];
      drawHandCursor(ctx, spot.x + offset[0], spot.y + offset[1], t);
    }
  }
}

// A small painterly hand cursor for hover cues and the cover.
export function drawHandCursor(ctx, x, y, t) {
  const bob = Math.sin(t * 4) * 1.2;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(0.95, 0.95);

  // One union of finger, palm and thumb: a wide dark stroke under a pale
  // fill leaves only the outside contour, like an ink outline.
  const hand = new Path2D();
  hand.addPath(
    new Path2D(
      'M-2,-31 L4,-31 A3,3 0 0 1 7,-28 L7,-4 L-5,-4 L-5,-28 A3,3 0 0 1 -2,-31 Z',
    ),
  );
  hand.addPath(
    new Path2D(
      'M-8,-5 L13,-5 A5,5 0 0 1 18,0 L18,10 A7,7 0 0 1 11,17 L-1,17 A7,7 0 0 1 -8,10 L-8,0 A5,5 0 0 1 -8,-5 Z',
    ),
  );
  const thumb = new Path2D();
  thumb.ellipse(-11, 3, 5, 9, -0.6, 0, Math.PI * 2);
  hand.addPath(thumb);

  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(4,13,17,0.92)';
  ctx.lineWidth = 4.6;
  ctx.stroke(hand);
  ctx.fillStyle = '#f7f0e2';
  ctx.fill(hand);

  // Knuckle creases.
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.lineTo(0, 12);
  ctx.moveTo(6, 4);
  ctx.lineTo(6, 12);
  ctx.strokeStyle = 'rgba(4,13,17,0.22)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- dialogue

export function drawDialogue(ctx, state) {
  const x = 40;
  const y = 562;
  const w = 784;
  const h = 90;

  rounded(ctx, x, y, w, h, 12);
  ctx.fillStyle = 'rgba(5,17,21,0.84)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(169,116,58,0.55)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  rounded(ctx, x + 4, y + 4, w - 8, h - 8, 9);
  ctx.strokeStyle = 'rgba(255,217,160,0.10)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Amber spine at the left of the panel.
  rounded(ctx, x + 14, y + 18, 3, h - 36, 2);
  ctx.fillStyle = 'rgba(242,180,92,0.7)';
  ctx.fill();

  ctx.save();
  ctx.font = `600 13px ${SANS}`;
  ctx.letterSpacing = '3px';
  ctx.fillStyle = '#f2b45c';
  ctx.fillText(state.dialogue.speaker, x + 30, y + 24);
  ctx.restore();

  ctx.save();
  ctx.font = `24px ${SERIF}`;
  const maxWidth = w - 64;
  const words = state.dialogue.text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  const shown = lines.slice(0, 2);
  const startY = shown.length === 1 ? y + 54 : y + 44;
  shown.forEach((row, i) => {
    ctx.fillStyle = '#f4e7cd';
    ctx.fillText(row, x + 30, startY + i * 27);
  });
  ctx.restore();
}

// ---------------------------------------------------------------- pockets

export function drawInventory(ctx, state, t) {
  const x = 856;
  const y = 562;
  const w = 388;
  const h = 90;

  rounded(ctx, x, y, w, h, 12);
  ctx.fillStyle = 'rgba(5,17,21,0.84)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(169,116,58,0.55)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  rounded(ctx, x + 4, y + 4, w - 8, h - 8, 9);
  ctx.strokeStyle = 'rgba(255,217,160,0.10)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.save();
  ctx.font = `600 12px ${SANS}`;
  ctx.letterSpacing = '3px';
  ctx.fillStyle = 'rgba(242,180,92,0.85)';
  ctx.fillText('POCKETS', x + 20, y + 24);
  ctx.restore();

  ITEMS.forEach((item) => {
    const sx = item.slotX;
    const sy = item.slotY;
    const taken = state.taken[item.id];
    const selected = state.selected === item.id;
    const hovered = state.hoverItem === item.id;
    const used = (item.id === 'oil' && state.oiled) || (item.id === 'match' && state.lit);

    rounded(ctx, sx - 32, sy - 32, 64, 64, 10);
    ctx.fillStyle = selected
      ? 'rgba(60,44,20,0.9)'
      : hovered
        ? 'rgba(40,34,22,0.8)'
        : 'rgba(12,30,34,0.9)';
    ctx.fill();
    ctx.strokeStyle = selected
      ? 'rgba(255,217,160,0.95)'
      : hovered
        ? 'rgba(242,180,92,0.7)'
        : 'rgba(120,90,52,0.5)';
    ctx.lineWidth = selected ? 2.2 : 1.2;
    ctx.stroke();

    if (selected) {
      ctx.save();
      ctx.shadowColor = 'rgba(255,217,160,0.65)';
      ctx.shadowBlur = 16;
      rounded(ctx, sx - 32, sy - 32, 64, 64, 10);
      ctx.strokeStyle = 'rgba(255,230,176,0.8)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = taken ? (used ? 0.45 : 1) : 0.25;
    if (item.id === 'oil') drawOilCan(ctx, sx, sy + 2);
    else drawMatchbox(ctx, sx, sy + 2);
    ctx.restore();

    if (!taken) {
      ctx.save();
      ctx.font = `13px ${SERIF}`;
      ctx.fillStyle = 'rgba(160,180,178,0.45)';
      ctx.textAlign = 'center';
      ctx.fillText('—', sx, sy + 6);
      ctx.restore();
    }

    if (used) {
      ctx.beginPath();
      ctx.arc(sx + 20, sy - 20, 10, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(4,13,17,0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,217,160,0.7)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(sx + 16, sy - 20);
      ctx.lineTo(sx + 19, sy - 17);
      ctx.lineTo(sx + 24, sy - 24);
      ctx.strokeStyle = '#ffd9a0';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Names to the right of each slot.
    ctx.save();
    ctx.font = `16px ${SERIF}`;
    ctx.fillStyle = taken ? (used ? 'rgba(225,210,180,0.55)' : '#efe0bf') : 'rgba(140,160,158,0.5)';
    ctx.fillText(item.name, sx + 42, sy - 2);
    ctx.font = `11px ${SANS}`;
    ctx.letterSpacing = '1px';
    ctx.fillStyle = selected ? '#f2b45c' : 'rgba(160,184,182,0.55)';
    ctx.fillText(
      used ? 'USED' : selected ? 'IN HAND' : taken ? `PRESS ${item.id === 'oil' ? '1' : '2'}` : 'EMPTY',
      sx + 42,
      sy + 17,
    );
    ctx.restore();
  });
}

function drawOilCan(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // Handle.
  ctx.beginPath();
  ctx.arc(0, -10, 12, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = '#8fb8c4';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Body.
  rounded(ctx, -15, -6, 30, 26, 6);
  ctx.fillStyle = 'rgba(84,140,158,0.95)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(18,44,52,0.9)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // Spout.
  ctx.beginPath();
  ctx.moveTo(-15, 6);
  ctx.lineTo(-26, 2);
  ctx.lineTo(-27, -2);
  ctx.lineTo(-15, -1);
  ctx.closePath();
  ctx.fillStyle = '#7fb0bd';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(15, 2);
  ctx.lineTo(24, -2);
  ctx.lineTo(24, 3);
  ctx.lineTo(15, 7);
  ctx.closePath();
  ctx.fillStyle = '#5f93a2';
  ctx.fill();
  // Cap and label.
  ctx.fillStyle = '#c9a05e';
  ctx.fillRect(-4, -10, 8, 5);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(-9, 2, 18, 10);
  ctx.fillStyle = 'rgba(50,70,80,0.7)';
  ctx.font = '6px Trebuchet MS';
  ctx.textAlign = 'center';
  ctx.fillText('OIL', 0, 10);
  // Highlight.
  ctx.beginPath();
  ctx.moveTo(-10, -2);
  ctx.lineTo(-10, 16);
  ctx.strokeStyle = 'rgba(220,244,248,0.5)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
}

function drawMatchbox(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // One match standing behind the box.
  ctx.save();
  ctx.rotate(-0.5);
  ctx.fillStyle = '#d9c39a';
  ctx.fillRect(8, -24, 2.6, 22);
  ctx.beginPath();
  ctx.arc(9.3, -25, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = '#b4452e';
  ctx.fill();
  ctx.restore();
  // Box.
  rounded(ctx, -17, -4, 34, 22, 3);
  ctx.fillStyle = '#8a5634';
  ctx.fill();
  ctx.strokeStyle = 'rgba(36,18,10,0.9)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  // Strike strip.
  ctx.fillStyle = '#3a2418';
  ctx.fillRect(-17, 6, 34, 6);
  // Label.
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(-13, -1, 26, 7);
  ctx.fillStyle = '#7a4a2c';
  ctx.font = 'bold 5.5px Trebuchet MS';
  ctx.textAlign = 'center';
  ctx.fillText('SAFETY', 0, 4.6);
  ctx.beginPath();
  ctx.moveTo(-17, -2);
  ctx.lineTo(17, -2);
  ctx.strokeStyle = 'rgba(240,210,160,0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- hint + banner

export function drawHint(ctx, state) {
  ctx.save();
  ctx.font = `16px ${SERIF}`;
  ctx.fillStyle = 'rgba(150,184,182,0.9)';
  ctx.fillText(state.hint, 42, 690);
  // A small warm diamond, the keeper's marker.
  ctx.beginPath();
  ctx.moveTo(28, 685);
  ctx.lineTo(32, 681);
  ctx.lineTo(36, 685);
  ctx.lineTo(32, 689);
  ctx.closePath();
  ctx.fillStyle = 'rgba(242,180,92,0.75)';
  ctx.fill();
  ctx.restore();
}

export function drawBanner(ctx, state, t) {
  if (!state.lit) return;
  const a = Math.min(1, Math.max(0, state.banner));
  if (a <= 0) return;
  const x = 402;
  const y = 88;
  const w = 476;
  const h = 86;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.shadowColor = 'rgba(255,217,160,0.35)';
  ctx.shadowBlur = 26;
  rounded(ctx, x, y, w, h, 10);
  ctx.fillStyle = 'rgba(4,13,17,0.78)';
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(242,180,92,0.8)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  rounded(ctx, x + 6, y + 6, w - 12, h - 12, 7);
  ctx.strokeStyle = 'rgba(255,217,160,0.18)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = `38px ${SERIF}`;
  ctx.letterSpacing = '7px';
  ctx.fillStyle = '#ffd9a0';
  ctx.fillText('THE LIGHT HOLDS', 640, y + 44);
  ctx.letterSpacing = '1px';
  ctx.font = `italic 17px ${SERIF}`;
  ctx.fillStyle = 'rgba(242,214,166,0.9)';
  ctx.fillText('the Mercy turns for the harbour', 640, y + 70);
  ctx.restore();
}

// ---------------------------------------------------------------- title

export function drawTitle(ctx, state, t) {
  if (!state.title) return;
  ctx.save();
  // The room drops almost to black: a card, not a paused game.
  ctx.fillStyle = linear(ctx, 0, 0, 0, 720, [
    [0, 'rgba(2,7,10,0.96)'],
    [0.5, 'rgba(3,9,12,0.92)'],
    [1, 'rgba(2,7,10,0.97)'],
  ]);
  ctx.fillRect(0, 0, 1280, 720);
  const g = ctx.createRadialGradient(640, 340, 30, 640, 340, 540);
  g.addColorStop(0, 'rgba(242,180,92,0.16)');
  g.addColorStop(1, 'rgba(242,180,92,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);

  // One slow shaft from where the lens stands, sweeping across the dark.
  const sway = Math.sin(t * 0.22) * 0.05;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const x0 = 820;
  const y0 = 334;
  const spread = 146;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(-60, y0 - spread + sway * 300);
  ctx.lineTo(-60, y0 + spread + sway * 300);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, x0, 0, -60, 0, [
    [0, 'rgba(255,222,160,0.16)'],
    [0.55, 'rgba(255,214,150,0.06)'],
    [1, 'rgba(255,214,150,0)'],
  ]);
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.font = `600 13px ${SANS}`;
  ctx.letterSpacing = '6px';
  ctx.fillStyle = 'rgba(242,180,92,0.8)';
  ctx.fillText('A POINT-AND-CLICK GAME', 640, 236);

  ctx.letterSpacing = '10px';
  ctx.font = `64px ${SERIF}`;
  ctx.fillStyle = '#ffd9a0';
  ctx.shadowColor = 'rgba(255,180,80,0.35)';
  ctx.shadowBlur = 24;
  ctx.fillText('THE LAST LIGHT', 640, 312);
  ctx.shadowBlur = 0;

  ctx.letterSpacing = '1px';
  ctx.font = `italic 21px ${SERIF}`;
  ctx.fillStyle = 'rgba(232,220,192,0.85)';
  ctx.fillText('A lighthouse, three nights before the relief ship', 640, 358);

  ctx.beginPath();
  ctx.moveTo(440, 386);
  ctx.lineTo(840, 386);
  ctx.strokeStyle = 'rgba(242,180,92,0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();

  const breath = 0.7 + 0.3 * Math.sin(t * 2.4);
  ctx.globalAlpha = breath;
  ctx.font = `23px ${SERIF}`;
  ctx.letterSpacing = '3px';
  ctx.fillStyle = '#f2d6a6';
  ctx.fillText('click to begin', 640, 438);
  ctx.globalAlpha = 1;

  ctx.font = `15px ${SANS}`;
  ctx.letterSpacing = '1px';
  ctx.fillStyle = 'rgba(150,184,182,0.75)';
  ctx.fillText('Mouse to look  ·  1 / 2 choose  ·  Esc put away  ·  R restart', 640, 486);
  ctx.restore();
}
