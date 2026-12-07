// The painting: one curved stone lamp room, its arched storm window, the great
// Fresnel lens, the keeper, the chest, the logbook desk and the beam.
// Everything is drawn with canvas gradients, never bitmap assets.
import { makeRng, range } from './rng.js';
import { ellipse, linear, radial, rounded, windowArch, windowGlass } from './brush.js';

const W = 1280;
const H = 720;

const COL = {
  wallTop: '#0e2b31',
  wallMid: '#0a2127',
  wallLow: '#07181d',
  shadow: '#041216',
  nearBlack: '#040d11',
  amber: '#f2b45c',
  glow: '#ffd9a0',
  brass: '#a9743a',
  brassHi: '#e0b06a',
  brassDark: '#5d3d1f',
  glass: '#9fb8bf',
  sea: '#0a1c26',
  shipLight: '#ffcf7a',
  coat: '#d9a13c',
  coatShade: '#a87528',
  coatHi: '#f0c46c',
  leather: '#4a2f22',
  paper: '#e8dcc0',
  wood: '#3a2418',
  woodHi: '#6b452a',
  iron: '#1d2a2d',
};

// ---------------------------------------------------------------- the wall

function paintWall(ctx, seed) {
  const rng = makeRng(seed + 101);

  ctx.fillStyle = linear(ctx, 0, 0, 0, 570, [
    [0, COL.wallTop],
    [0.55, COL.wallMid],
    [1, COL.wallLow],
  ]);
  ctx.fillRect(0, 0, W, 570);

  // Cool daylight bleeding off the window, warm lantern heat from the floor.
  ctx.fillStyle = radial(ctx, 260, 250, 40, 470, [
    [0, 'rgba(120,160,166,0.20)'],
    [1, 'rgba(120,160,166,0)'],
  ]);
  ctx.fillRect(0, 0, W, 570);
  ctx.fillStyle = radial(ctx, 700, 500, 30, 420, [
    [0, 'rgba(242,180,92,0.19)'],
    [1, 'rgba(242,180,92,0)'],
  ]);
  ctx.fillRect(0, 0, W, 570);
  ctx.fillStyle = radial(ctx, 760, 350, 30, 300, [
    [0, 'rgba(255,214,150,0.14)'],
    [1, 'rgba(255,214,150,0)'],
  ]);
  ctx.fillRect(420, 40, 680, 520);
  ctx.fillStyle = radial(ctx, 1230, 120, 30, 520, [
    [0, 'rgba(2,8,10,0.55)'],
    [1, 'rgba(2,8,10,0)'],
  ]);
  ctx.fillRect(0, 0, W, 570);

  // Broad wet-stone blotches, so the wall breathes like paint, not a gradient.
  for (let i = 0; i < 14; i++) {
    const x = range(rng, 20, W - 20);
    const y = range(rng, 40, 540);
    const rx = range(rng, 70, 220);
    const ry = range(rng, 42, 130);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = radial(ctx, 0, 0, 4, rx, [
      [0, i % 3 === 0 ? 'rgba(130,96,52,0.06)' : 'rgba(44,86,92,0.09)'],
      [1, 'rgba(0,0,0,0)'],
    ]);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Curved stone courses: horizontal arcs with staggered joints.
  for (let row = 0; row < 10; row++) {
    const y = 30 + row * 52;
    const bow = 8 + row * 1.4;
    ctx.beginPath();
    ctx.moveTo(-30, y);
    ctx.quadraticCurveTo(640, y + bow, 1310, y);
    ctx.strokeStyle = 'rgba(1,7,9,0.55)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-30, y - 3);
    ctx.quadraticCurveTo(640, y + bow - 3, 1310, y - 3);
    ctx.strokeStyle = 'rgba(64,110,116,0.16)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    const drift = (row % 2) * 52;
    for (let x = 20 + drift + rng() * 30; x < W; x += 92 + rng() * 60) {
      const lean = range(rng, -4, 4);
      ctx.beginPath();
      ctx.moveTo(x, y + 2);
      ctx.quadraticCurveTo(x + lean, y + 27, x + lean * 0.6, y + 42);
      ctx.strokeStyle = 'rgba(1,7,9,0.4)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 5);
      ctx.quadraticCurveTo(x + lean + 1.5, y + 27, x + lean * 0.6 + 1.5, y + 36);
      ctx.strokeStyle = 'rgba(92,138,144,0.10)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Corner pilasters and a shadowed vault line overhead.
  ctx.fillStyle = linear(ctx, 0, 0, 70, 0, [
    [0, 'rgba(2,8,10,0.6)'],
    [1, 'rgba(2,8,10,0)'],
  ]);
  ctx.fillRect(0, 0, 90, 570);
  ctx.fillStyle = linear(ctx, W - 70, 0, W, 0, [
    [0, 'rgba(2,8,10,0)'],
    [1, 'rgba(2,8,10,0.65)'],
  ]);
  ctx.fillRect(W - 90, 0, 90, 570);

  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.quadraticCurveTo(640, 46, W, 12);
  ctx.strokeStyle = 'rgba(1,6,8,0.7)';
  ctx.lineWidth = 16;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.quadraticCurveTo(640, 54, W, 20);
  ctx.strokeStyle = 'rgba(52,92,98,0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Loose brushmarks in the stone, to keep the wall from reading flat.
  for (let i = 0; i < 34; i++) {
    const x = range(rng, 0, W);
    const y = range(rng, 60, 540);
    const len = range(rng, 10, 46);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y - range(rng, 2, 7), x + len, y + range(rng, -3, 3));
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(96,140,146,0.07)' : 'rgba(2,10,13,0.12)';
    ctx.lineWidth = range(rng, 2, 7);
    ctx.stroke();
  }

  // A framed chart of the approaches, pinned beside the desk: the Mercy's
  // course, the rocks, and the lamp that has to answer for them.
  ctx.save();
  ctx.translate(1094, 196);
  ctx.rotate(-0.015);
  // Shadow and frame.
  ctx.fillStyle = 'rgba(2,8,10,0.45)';
  rounded(ctx, -62, -46, 128, 96, 3);
  ctx.fill();
  rounded(ctx, -66, -50, 128, 96, 3);
  ctx.fillStyle = linear(ctx, -66, -50, 62, 46, [
    [0, '#2a1a0e'],
    [0.5, '#5a3a22'],
    [1, '#1d1108'],
  ]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(224,176,106,0.35)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  // Paper.
  rounded(ctx, -56, -40, 108, 76, 1);
  ctx.fillStyle = linear(ctx, 0, -40, 0, 36, [
    [0, '#d8c9a4'],
    [0.7, '#c3b28a'],
    [1, '#a8956e'],
  ]);
  ctx.fill();
  // A worn fold and the coastline.
  ctx.beginPath();
  ctx.moveTo(-56, -6);
  ctx.lineTo(52, -8);
  ctx.strokeStyle = 'rgba(90,64,38,0.28)';
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-48, 10);
  ctx.bezierCurveTo(-24, -2, -8, 18, 10, 6);
  ctx.bezierCurveTo(24, -4, 34, 14, 50, 8);
  ctx.strokeStyle = 'rgba(54,36,20,0.75)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // Soundings and the marked reef.
  for (const [x, y] of [[-38, -18], [-14, -26], [16, -20], [38, -30], [-30, 24], [4, 26], [30, 22]]) {
    ctx.beginPath();
    ctx.arc(x, y, 1.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(54,36,20,0.6)';
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(20, 10);
  ctx.lineTo(28, 18);
  ctx.moveTo(28, 10);
  ctx.lineTo(20, 18);
  ctx.strokeStyle = 'rgba(150,58,40,0.8)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // The lamp, a small brass pin.
  ctx.beginPath();
  ctx.arc(-46, 12, 2.4, 0, Math.PI * 2);
  ctx.fillStyle = '#d3a05a';
  ctx.fill();
  ctx.restore();

  // A brass tide clock on the wall, quietly keeping time.
  ctx.save();
  ctx.translate(730, 122);
  ellipse(ctx, 0, 0, 34, 34);
  ctx.fillStyle = linear(ctx, -34, -34, 34, 34, [
    [0, '#7d5528'],
    [0.5, '#c9964f'],
    [1, '#5d3d1f'],
  ]);
  ctx.fill();
  ellipse(ctx, 0, 0, 27, 27);
  ctx.fillStyle = '#122228';
  ctx.fill();
  ctx.strokeStyle = 'rgba(224,176,106,0.55)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-9, -14);
  ctx.moveTo(0, 0);
  ctx.lineTo(14, 5);
  ctx.strokeStyle = 'rgba(232,220,192,0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#e0b06a';
  ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- floor

function paintFloor(ctx, lit) {
  ctx.fillStyle = linear(ctx, 0, 532, 0, H, [
    [0, '#0a1e24'],
    [0.5, '#08171c'],
    [1, '#040d11'],
  ]);
  ctx.fillRect(0, 532, W, H - 532);

  // Plank lines running to one vanishing point on the back wall.
  const vanish = { x: 640, y: 470 };
  ctx.save();
  ctx.lineWidth = 1.4;
  for (let i = -9; i <= 9; i++) {
    const bx = 640 + i * 118 + (i % 2) * 8;
    ctx.beginPath();
    ctx.moveTo(vanish.x + i * 13, vanish.y);
    ctx.lineTo(bx, H + 40);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(1,6,8,0.42)' : 'rgba(52,92,98,0.08)';
    ctx.stroke();
  }
  // Cross seams, nearer together toward the back.
  for (const [y, a] of [[560, 0.3], [592, 0.36], [636, 0.42], [692, 0.5]]) {
    ctx.beginPath();
    ctx.moveTo(0, y + 6);
    ctx.quadraticCurveTo(640, y - 10, W, y + 6);
    ctx.strokeStyle = `rgba(1,6,8,${a})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();

  // Wet sheen: a soft warm pool under the lantern and the lens.
  ctx.fillStyle = radial(ctx, 700, 588, 6, 150, [
    [0, `rgba(242,180,92,${lit ? 0.26 : 0.2})`],
    [1, 'rgba(242,180,92,0)'],
  ]);
  ctx.fillRect(560, 530, 320, 170);
  ctx.fillStyle = radial(ctx, 838, 600, 10, 180, [
    [0, `rgba(255,207,122,${lit ? 0.26 : 0.07})`],
    [1, 'rgba(255,207,122,0)'],
  ]);
  ctx.fillRect(620, 520, 440, 200);

  // A cool wash from the window on the near boards, balancing the lantern.
  ctx.fillStyle = radial(ctx, 260, 600, 10, 240, [
    [0, 'rgba(150,184,191,0.14)'],
    [1, 'rgba(150,184,191,0)'],
  ]);
  ctx.fillRect(20, 530, 500, 190);

  // A coil of tarred rope in the near left corner.
  const rng = makeRng(727);
  ctx.save();
  ctx.translate(250, 626);
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, range(rng, -3, 3), range(rng, -2, 2), 58 - i * 9, 21 - i * 3);
    ctx.strokeStyle = i < 2 ? 'rgba(74,47,34,0.85)' : 'rgba(122,86,55,0.7)';
    ctx.lineWidth = 6 - i;
    ctx.stroke();
  }
  ctx.restore();

  // A tin bucket by the desk leg, catching one glint.
  ctx.save();
  ctx.translate(1218, 606);
  ctx.beginPath();
  ctx.moveTo(-26, -18);
  ctx.lineTo(26, -18);
  ctx.lineTo(20, 24);
  ctx.lineTo(-20, 24);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, -26, 0, 26, 0, [
    [0, '#152a2d'],
    [0.45, '#4d6a6e'],
    [1, '#0f2327'],
  ]);
  ctx.fill();
  ellipse(ctx, 0, -18, 26, 7);
  ctx.fillStyle = '#0c1c20';
  ctx.fill();
  ctx.strokeStyle = 'rgba(224,176,106,0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(6, -12);
  ctx.lineTo(3, 20);
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- window

function paintSkyAndSea(ctx, rng) {
  ctx.save();
  windowArch(ctx);
  ctx.clip();

  // Dusk storm sky.
  ctx.fillStyle = linear(ctx, 0, 60, 0, 340, [
    [0, '#17262e'],
    [0.45, '#2c4149'],
    [0.8, '#5d7070'],
    [1, '#8b9a92'],
  ]);
  ctx.fillRect(60, 50, 420, 380);

  // Heavy clouds, layered from the top.
  for (let i = 0; i < 9; i++) {
    const cx = range(rng, 90, 440);
    const cy = range(rng, 80, 210);
    const rx = range(rng, 46, 104);
    const ry = range(rng, 14, 30);
    ellipse(ctx, cx, cy, rx, ry);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(10,22,28,0.42)' : 'rgba(28,46,53,0.34)';
    ctx.fill();
  }
  // Lighter cloud shoulders, where the storm thins.
  for (let i = 0; i < 7; i++) {
    const cx = range(rng, 80, 450);
    const cy = range(rng, 96, 222);
    const rx = range(rng, 30, 78);
    ellipse(ctx, cx, cy, rx, range(rng, 6, 14));
    ctx.fillStyle = 'rgba(176,190,180,0.10)';
    ctx.fill();
  }
  // A moon-break far out over the water.
  ctx.fillStyle = radial(ctx, 168, 214, 8, 130, [
    [0, 'rgba(214,224,204,0.26)'],
    [0.5, 'rgba(186,202,190,0.10)'],
    [1, 'rgba(186,202,190,0)'],
  ]);
  ctx.fillRect(60, 80, 320, 260);
  // A torn band of light under the cloud deck.
  ctx.fillStyle = linear(ctx, 0, 232, 0, 338, [
    [0, 'rgba(178,190,170,0)'],
    [0.72, 'rgba(178,190,170,0.20)'],
    [1, 'rgba(198,205,182,0.34)'],
  ]);
  ctx.fillRect(60, 232, 420, 108);

  // A far-off flicker inside the storm, more felt than seen.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(318, 96);
  ctx.lineTo(342, 138);
  ctx.lineTo(330, 142);
  ctx.lineTo(356, 188);
  ctx.strokeStyle = 'rgba(214,232,226,0.28)';
  ctx.lineWidth = 2;
  ctx.shadowColor = 'rgba(198,226,228,0.6)';
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.restore();

  // Sea.
  ctx.fillStyle = linear(ctx, 0, 328, 0, 412, [
    [0, '#17343c'],
    [0.35, '#0d222b'],
    [1, '#081820'],
  ]);
  ctx.fillRect(60, 328, 420, 90);
  ctx.beginPath();
  ctx.moveTo(60, 338);
  ctx.quadraticCurveTo(270, 332, 480, 338);
  ctx.strokeStyle = 'rgba(190,204,192,0.34)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Wave strokes, denser toward the horizon.
  for (let i = 0; i < 46; i++) {
    const y = range(rng, 340, 410);
    const len = range(rng, 12, 62) * (0.5 + (y - 340) / 70);
    const x = range(rng, 70, 450 - len);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.4, y - range(rng, 1, 4), x + len, y + range(rng, -1, 2));
    ctx.strokeStyle = y < 360 ? 'rgba(150,176,168,0.20)' : 'rgba(94,131,136,0.16)';
    ctx.lineWidth = range(rng, 0.8, 2);
    ctx.stroke();
  }
  // Whitecaps near the rocks.
  for (let i = 0; i < 8; i++) {
    const x = range(rng, 90, 430);
    const y = range(rng, 386, 408);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 6, y - 4, x + 13, y);
    ctx.strokeStyle = 'rgba(214,222,208,0.35)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Black rocks under the near sill, and the surf breaking on them.
  ctx.beginPath();
  ctx.moveTo(60, 414);
  ctx.lineTo(64, 396);
  ctx.lineTo(84, 402);
  ctx.lineTo(96, 386);
  ctx.lineTo(114, 398);
  ctx.lineTo(132, 388);
  ctx.lineTo(148, 402);
  ctx.lineTo(168, 392);
  ctx.lineTo(182, 414);
  ctx.closePath();
  ctx.fillStyle = '#041015';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(210, 414);
  ctx.lineTo(216, 400);
  ctx.lineTo(232, 406);
  ctx.lineTo(244, 396);
  ctx.lineTo(258, 407);
  ctx.lineTo(272, 414);
  ctx.closePath();
  ctx.fillStyle = 'rgba(4,16,21,0.9)';
  ctx.fill();
  for (let i = 0; i < 9; i++) {
    const x = range(rng, 70, 270);
    const y = range(rng, 396, 409);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 5, y - 5, x + 11, y - 1);
    ctx.strokeStyle = 'rgba(222,232,216,0.5)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // The Mercy, low in the weather, three lamps showing.
  ctx.save();
  ctx.translate(382, 322);
  ctx.scale(1.15, 1.15);
  ctx.beginPath();
  ctx.moveTo(-30, 6);
  ctx.lineTo(30, 6);
  ctx.lineTo(24, 15);
  ctx.lineTo(-24, 15);
  ctx.closePath();
  ctx.fillStyle = '#040d12';
  ctx.fill();
  ctx.fillRect(-12, -6, 24, 12);
  ctx.beginPath();
  ctx.moveTo(-6, -6);
  ctx.lineTo(-2, -26);
  ctx.moveTo(8, -6);
  ctx.lineTo(11, -22);
  ctx.strokeStyle = 'rgba(4,13,18,0.9)';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (const [lx, ly, r] of [[-20, -4, 2.2], [0, -16, 2.6], [20, -4, 2.2]]) {
    ctx.fillStyle = radial(ctx, lx, ly, 0, r * 5, [
      [0, 'rgba(255,207,122,0.55)'],
      [1, 'rgba(255,207,122,0)'],
    ]);
    ctx.fillRect(lx - r * 5, ly - r * 5, r * 10, r * 10);
    ellipse(ctx, lx, ly, r, r);
    ctx.fillStyle = COL.shipLight;
    ctx.fill();
  }
  ctx.restore();

  // Rain on the glass, a first still sheet; the living rain is drawn over it.
  ctx.lineCap = 'round';
  for (let i = 0; i < 64; i++) {
    const x = range(rng, 74, 466);
    const y = range(rng, 56, 412);
    const len = range(rng, 8, 26);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.26, y + len);
    ctx.strokeStyle = `rgba(196,214,214,${range(rng, 0.05, 0.16)})`;
    ctx.lineWidth = range(rng, 0.7, 1.5);
    ctx.stroke();
  }
  for (let i = 0; i < 22; i++) {
    const x = range(rng, 80, 458);
    const y = range(rng, 80, 404);
    const r = range(rng, 1, 2.4);
    ellipse(ctx, x, y, r, r * 1.2);
    ctx.fillStyle = 'rgba(206,222,220,0.16)';
    ctx.fill();
    ellipse(ctx, x - r * 0.3, y - r * 0.3, r * 0.4, r * 0.4);
    ctx.fillStyle = 'rgba(236,246,240,0.35)';
    ctx.fill();
  }

  // Glass tint and reflections.
  ctx.fillStyle = 'rgba(159,184,191,0.06)';
  ctx.fillRect(60, 50, 420, 380);
  ctx.beginPath();
  ctx.moveTo(110, 90);
  ctx.lineTo(190, 90);
  ctx.lineTo(120, 400);
  ctx.lineTo(96, 400);
  ctx.closePath();
  ctx.fillStyle = 'rgba(230,240,235,0.045)';
  ctx.fill();
  ctx.restore();
}

function paintWindowFrame(ctx) {
  // Heavy stone surround, then the dark iron sash.
  ctx.save();
  ctx.lineJoin = 'round';
  windowArch(ctx);
  ctx.strokeStyle = '#071a1f';
  ctx.lineWidth = 54;
  ctx.stroke();
  windowArch(ctx);
  ctx.strokeStyle = linear(ctx, 40, 60, 500, 420, [
    [0, '#1d444b'],
    [0.5, '#15363d'],
    [1, '#0b242a'],
  ]);
  ctx.lineWidth = 34;
  ctx.stroke();
  windowArch(ctx);
  ctx.strokeStyle = 'rgba(92,138,144,0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // Voussoir marks around the arch.
  ctx.save();
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (0.08 + (i / 12) * 0.84);
    const x = 270 + Math.cos(a) * 212;
    const y = 300 - Math.sin(a) * 212;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a - Math.PI / 2);
    ctx.fillStyle = 'rgba(3,11,14,0.5)';
    ctx.fillRect(-2, -14, 4, 28);
    ctx.fillStyle = 'rgba(78,120,126,0.22)';
    ctx.fillRect(-1, -12, 1.6, 24);
    ctx.restore();
  }
  ctx.restore();

  // Central mullion and transom in weathered iron.
  ctx.fillStyle = linear(ctx, 264, 0, 276, 0, [
    [0, '#0b1b1f'],
    [0.5, '#2c4448'],
    [1, '#0a181c'],
  ]);
  ctx.fillRect(264, 150, 12, 258);
  ctx.fillRect(86, 262, 368, 10);
  ctx.fillStyle = 'rgba(224,176,106,0.20)';
  ctx.fillRect(268, 154, 1.5, 250);
  // Little iron rosette where they cross.
  ellipse(ctx, 270, 267, 11, 11);
  ctx.fillStyle = '#122226';
  ctx.fill();
  ctx.strokeStyle = 'rgba(224,176,106,0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ellipse(ctx, 270, 267, 3.4, 3.4);
  ctx.fillStyle = '#c9964f';
  ctx.fill();

  // Stone sill.
  ctx.fillStyle = linear(ctx, 0, 406, 0, 432, [
    [0, '#22464c'],
    [0.5, '#163238'],
    [1, '#0a2025'],
  ]);
  rounded(ctx, 58, 404, 424, 26, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,166,170,0.25)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = 'rgba(2,8,10,0.5)';
  ctx.fillRect(60, 430, 420, 10);
}

// ---------------------------------------------------------------- lens

function paintLens(ctx, lit) {
  const cx = 820;
  const cy = 334;

  // Floor shadow and pedestal.
  ctx.fillStyle = radial(ctx, cx, 552, 20, 130, [
    [0, 'rgba(2,8,10,0.6)'],
    [1, 'rgba(2,8,10,0)'],
  ]);
  ctx.fillRect(cx - 150, 540, 300, 80);

  ellipse(ctx, cx, 546, 98, 20);
  ctx.fillStyle = linear(ctx, cx - 98, 0, cx + 98, 0, [
    [0, '#352515'],
    [0.4, '#8a6234'],
    [1, '#2a1c10'],
  ]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(224,176,106,0.3)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  rounded(ctx, cx - 66, 524, 132, 18, 5);
  ctx.fillStyle = linear(ctx, cx - 66, 0, cx + 66, 0, [
    [0, '#5a3d20'],
    [0.5, '#b98244'],
    [1, '#4a3018'],
  ]);
  ctx.fill();

  // Tapered brass column.
  ctx.beginPath();
  ctx.moveTo(cx - 30, 522);
  ctx.lineTo(cx - 22, 452);
  ctx.lineTo(cx + 22, 452);
  ctx.lineTo(cx + 30, 522);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, cx - 30, 0, cx + 30, 0, [
    [0, '#4a3018'],
    [0.28, '#c08a48'],
    [0.5, '#e0b06a'],
    [0.72, '#8f6232'],
    [1, '#35230f'],
  ]);
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    const y = 470 + i * 22;
    ctx.beginPath();
    ctx.moveTo(cx - 26 + i, y);
    ctx.lineTo(cx + 26 - i, y);
    ctx.strokeStyle = 'rgba(3,10,12,0.42)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 25 + i, y - 2);
    ctx.lineTo(cx + 25 - i, y - 2);
    ctx.strokeStyle = 'rgba(255,217,160,0.18)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  // Collar under the assembly.
  rounded(ctx, cx - 46, 430, 92, 22, 6);
  ctx.fillStyle = linear(ctx, cx - 46, 0, cx + 46, 0, [
    [0, '#523719'],
    [0.5, '#d3a05a'],
    [1, '#3e2914'],
  ]);
  ctx.fill();

  // The Fresnel drum: a tall glass cylinder in a brass frame, with the
  // bullseye lens at its heart.
  const top = 244;
  const bottom = 432;
  const drumR = 66;

  // Top cap and finial.
  rounded(ctx, cx - 64, 226, 128, 20, 7);
  ctx.fillStyle = linear(ctx, cx - 72, 0, cx + 72, 0, [
    [0, '#4a3018'],
    [0.5, '#d3a05a'],
    [1, '#3e2914'],
  ]);
  ctx.fill();
  rounded(ctx, cx - 48, 216, 96, 13, 5);
  ctx.fillStyle = '#8a6234';
  ctx.fill();
  ellipse(ctx, cx, 214, 9, 6);
  ctx.fillStyle = '#b98244';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx, 208);
  ctx.lineTo(cx - 3, 194);
  ctx.lineTo(cx + 3, 194);
  ctx.closePath();
  ctx.fillStyle = '#e0b06a';
  ctx.fill();

  // Glass drum body.
  ctx.beginPath();
  ctx.moveTo(cx - drumR, top);
  ctx.quadraticCurveTo(cx, top - 14, cx + drumR, top);
  ctx.lineTo(cx + drumR, bottom);
  ctx.quadraticCurveTo(cx, bottom + 18, cx - drumR, bottom);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, cx - drumR, 0, cx + drumR, 0, [
    [0, '#0b1f24'],
    [0.2, '#21464b'],
    [0.45, '#3d6b6c'],
    [0.7, '#17383d'],
    [1, '#08191d'],
  ]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(224,176,106,0.5)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.save();
  ctx.clip();
  // Glass depth, strongest on the upper left.
  ctx.fillStyle = radial(ctx, cx - 22, cy - 42, 10, 160, [
    [0, 'rgba(186,214,210,0.30)'],
    [1, 'rgba(10,30,34,0)'],
  ]);
  ctx.fillRect(cx - drumR, top, drumR * 2, bottom - top + 20);
  // A warm caustic from the lantern, caught deep in the prism.
  ctx.fillStyle = radial(ctx, cx + 16, cy + 18, 4, 96, [
    [0, 'rgba(255,226,170,0.12)'],
    [1, 'rgba(255,226,170,0)'],
  ]);
  ctx.fillRect(cx - drumR, top, drumR * 2, bottom - top + 20);

  // Fresnel prism bands cut across the drum.
  for (let i = 1; i <= 9; i++) {
    const y = top + i * 19;
    ctx.beginPath();
    ctx.moveTo(cx - drumR + 2, y);
    ctx.quadraticCurveTo(cx, y + 10, cx + drumR - 2, y);
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(224,176,106,0.5)' : 'rgba(196,226,222,0.20)';
    ctx.lineWidth = i % 3 === 0 ? 2.2 : 1.2;
    ctx.stroke();
  }
  // Faint vertical facets.
  for (let i = -3; i <= 3; i++) {
    const x = cx + i * 18;
    ctx.beginPath();
    ctx.moveTo(x, top + 4);
    ctx.quadraticCurveTo(x + i * 4, cy, x, bottom - 2);
    ctx.strokeStyle = 'rgba(210,236,230,0.10)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Bullseye: concentric prism rings around dark glass.
  const eyeR = 42;
  for (let i = 4; i >= 1; i--) {
    ellipse(ctx, cx, cy, (eyeR * i) / 4 + 2, (eyeR * i) / 4 + 2);
    ctx.strokeStyle = i === 4 ? 'rgba(224,176,106,0.6)' : 'rgba(170,210,206,0.26)';
    ctx.lineWidth = i === 4 ? 3 : 1.4;
    ctx.stroke();
  }
  ellipse(ctx, cx, cy, eyeR, eyeR);
  ctx.fillStyle = radial(ctx, cx - 14, cy - 16, 3, eyeR, [
    [0, lit ? '#fffdf2' : '#2f5254'],
    [0.5, lit ? '#ffe3a4' : '#17383c'],
    [1, lit ? '#e8a34a' : '#07161b'],
  ]);
  ctx.fill();

  // Specular sweeps on the glass.
  ctx.beginPath();
  ctx.ellipse(cx - 26, cy - 62, 22, 8, -0.6, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = 'rgba(240,250,244,0.4)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx + 18, cy + 66, 30, 9, 0.4, Math.PI * 0.1, Math.PI * 0.9);
  ctx.strokeStyle = 'rgba(240,250,244,0.14)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  // Brass side posts and bottom ring.
  for (const side of [-1, 1]) {
    rounded(ctx, cx + side * 72 - 7, top - 4, 14, bottom - top + 14, 5);
    ctx.fillStyle = linear(ctx, cx + side * 72 - 7, 0, cx + side * 72 + 7, 0, [
      [0, '#5d3d1f'],
      [0.5, '#e0b06a'],
      [1, '#4a3018'],
    ]);
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      ellipse(ctx, cx + side * 72, top + 18 + i * 40, 2.4, 2.4);
      ctx.fillStyle = 'rgba(40,24,10,0.75)';
      ctx.fill();
    }
  }
  rounded(ctx, cx - 72, bottom - 6, 144, 20, 6);
  ctx.fillStyle = linear(ctx, cx - 82, 0, cx + 82, 0, [
    [0, '#523719'],
    [0.5, '#d3a05a'],
    [1, '#3e2914'],
  ]);
  ctx.fill();

  if (lit) {
    // A white-hot heart and a warm bloom around the drum.
    ellipse(ctx, cx, cy, eyeR, eyeR);
    ctx.fillStyle = radial(ctx, cx, cy, 2, 58, [
      [0, 'rgba(255,253,242,0.92)'],
      [0.35, 'rgba(255,233,184,0.5)'],
      [1, 'rgba(255,207,122,0)'],
    ]);
    ctx.fill();
    ctx.fillStyle = radial(ctx, cx, cy, 26, 190, [
      [0, 'rgba(255,230,176,0.30)'],
      [0.45, 'rgba(255,207,122,0.14)'],
      [1, 'rgba(255,207,122,0)'],
    ]);
    ctx.fillRect(cx - 200, cy - 200, 400, 400);
  }
}

// ---------------------------------------------------------------- desk

function paintDesk(ctx, lit) {
  // Shadow.
  ctx.fillStyle = radial(ctx, 1110, 548, 20, 170, [
    [0, 'rgba(2,8,10,0.55)'],
    [1, 'rgba(2,8,10,0)'],
  ]);
  ctx.fillRect(940, 520, 340, 100);

  // Legs.
  for (const x of [1002, 1206]) {
    ctx.fillStyle = linear(ctx, x, 0, x + 20, 0, [
      [0, '#241509'],
      [0.45, '#5a3a22'],
      [1, '#180e06'],
    ]);
    ctx.fillRect(x, 468, 20, 86);
    ctx.fillStyle = 'rgba(2,8,10,0.5)';
    ctx.fillRect(x + 16, 468, 4, 86);
  }
  // Top slab with a worn edge.
  ctx.beginPath();
  ctx.moveTo(976, 430);
  ctx.lineTo(1254, 430);
  ctx.lineTo(1244, 466);
  ctx.lineTo(986, 466);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, 0, 430, 0, 466, [
    [0, '#7b4f2e'],
    [0.5, '#4c3019'],
    [1, '#2a1a0e'],
  ]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(224,176,106,0.25)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(980, 431);
  ctx.lineTo(1250, 431);
  ctx.stroke();
  // Front panel and drawer.
  ctx.fillStyle = linear(ctx, 986, 466, 986, 490, [
    [0, '#3c2614'],
    [1, '#1d1108'],
  ]);
  ctx.fillRect(986, 466, 258, 24);
  ctx.strokeStyle = 'rgba(224,176,106,0.16)';
  ctx.strokeRect(1030, 470, 170, 16);
  ellipse(ctx, 1115, 478, 4, 3);
  ctx.fillStyle = '#b98244';
  ctx.fill();

  // Open logbook on the desk.
  ctx.save();
  ctx.translate(1085, 446);
  ctx.rotate(-0.04);
  // Shadow.
  ctx.fillStyle = 'rgba(2,8,10,0.5)';
  rounded(ctx, -74, -30, 152, 58, 4);
  ctx.fill();
  // Leather cover.
  rounded(ctx, -78, -33, 158, 62, 4);
  ctx.fillStyle = linear(ctx, -78, -33, 80, 29, [
    [0, '#4a2f22'],
    [1, '#2b1a10'],
  ]);
  ctx.fill();
  // Two cream pages.
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 3, -26);
    ctx.lineTo(side * 66, -30);
    ctx.lineTo(side * 70, 24);
    ctx.lineTo(side * 3, 26);
    ctx.closePath();
    ctx.fillStyle = linear(ctx, 0, -26, 0, 26, [
      [0, '#f0e4c8'],
      [0.7, '#ddd0ae'],
      [1, '#bcae8b'],
    ]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,64,38,0.4)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
  // Ruled lines and M.'s hand.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-66, -22);
  ctx.lineTo(-4, -24);
  ctx.lineTo(-4, 22);
  ctx.lineTo(-66, 20);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 5; i++) {
    const y = -14 + i * 9;
    ctx.beginPath();
    ctx.moveTo(-58, y);
    ctx.lineTo(-12, y + 1);
    ctx.strokeStyle = 'rgba(120,92,58,0.28)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-56, -12);
  ctx.quadraticCurveTo(-44, -15, -36, -11);
  ctx.quadraticCurveTo(-30, -8, -22, -12);
  ctx.moveTo(-54, -3);
  ctx.quadraticCurveTo(-45, -6, -34, -3);
  ctx.moveTo(-52, 6);
  ctx.lineTo(-20, 7);
  ctx.strokeStyle = 'rgba(58,38,22,0.68)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
  // Right page: a fresh line and a date.
  ctx.beginPath();
  ctx.moveTo(16, -16);
  ctx.lineTo(52, -17);
  ctx.moveTo(16, -6);
  ctx.lineTo(60, -7);
  ctx.strokeStyle = 'rgba(58,38,22,0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();
  // Spine shadow.
  ctx.fillStyle = linear(ctx, -8, 0, 10, 0, [
    [0, 'rgba(40,24,12,0)'],
    [0.5, 'rgba(40,24,12,0.45)'],
    [1, 'rgba(40,24,12,0)'],
  ]);
  ctx.fillRect(-8, -28, 18, 56);
  // Pen.
  ctx.save();
  ctx.rotate(0.5);
  ctx.fillStyle = '#1b120b';
  ctx.fillRect(-46, 28, 34, 3);
  ctx.fillStyle = '#d8c9a4';
  ctx.fillRect(-16, 28, 8, 3);
  ctx.restore();
  ctx.restore();

  // The unlit oil lamp at the desk's far corner.
  ctx.save();
  ctx.translate(1216, 428);
  ellipse(ctx, 0, 16, 17, 6);
  ctx.fillStyle = '#8a6234';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-9, 14);
  ctx.lineTo(-6, -4);
  ctx.lineTo(6, -4);
  ctx.lineTo(9, 14);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, -9, 0, 9, 0, [
    [0, '#6d4a25'],
    [0.5, '#c9964f'],
    [1, '#4d3317'],
  ]);
  ctx.fill();
  // Glass chimney.
  ctx.beginPath();
  ctx.moveTo(-7, -4);
  ctx.lineTo(-5, -30);
  ctx.lineTo(5, -30);
  ctx.lineTo(7, -4);
  ctx.closePath();
  ctx.fillStyle = lit ? 'rgba(255,217,160,0.28)' : 'rgba(120,150,152,0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(210,228,224,0.25)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- chest

function paintChest(ctx, open) {
  ctx.save();
  ctx.translate(195, 480);
  // Shadow.
  ctx.fillStyle = radial(ctx, 0, 62, 10, 112, [
    [0, 'rgba(2,8,10,0.6)'],
    [1, 'rgba(2,8,10,0)'],
  ]);
  ctx.fillRect(-124, 12, 248, 94);

  const bodyW = 184;
  const bodyH = 64;
  const bodyTop = -8;

  // Standing lid, seen from in front: outer boards and a warm inner face.
  if (open) {
    ctx.beginPath();
    ctx.moveTo(-86, -114);
    ctx.lineTo(86, -114);
    ctx.lineTo(78, -24);
    ctx.lineTo(-78, -24);
    ctx.closePath();
    ctx.fillStyle = linear(ctx, -86, -114, 86, -24, [
      [0, '#1d1007'],
      [0.45, '#3a2414'],
      [1, '#120904'],
    ]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(8,4,2,0.7)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // Lid boards.
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 32, -112);
      ctx.lineTo(i * 32, -26);
      ctx.strokeStyle = 'rgba(8,4,2,0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // Warm underside of the lid, close to the opening.
    ctx.beginPath();
    ctx.moveTo(-80, -48);
    ctx.lineTo(80, -48);
    ctx.lineTo(78, -24);
    ctx.lineTo(-78, -24);
    ctx.closePath();
    ctx.fillStyle = linear(ctx, 0, -48, 0, -24, [
      [0, 'rgba(120,76,30,0.45)'],
      [1, 'rgba(255,207,122,0.30)'],
    ]);
    ctx.fill();
    // Brass lid strap hinges.
    for (const x of [-58, 0, 58]) {
      ctx.fillStyle = linear(ctx, x - 4, 0, x + 4, 0, [
        [0, '#6d4a25'],
        [0.4, '#d3a05a'],
        [1, '#4d3317'],
      ]);
      ctx.fillRect(x - 4, -114, 8, 90);
    }
    // The lid's top edge catches the lantern.
    ctx.beginPath();
    ctx.moveTo(-86, -114);
    ctx.lineTo(86, -114);
    ctx.lineTo(80, -104);
    ctx.lineTo(-80, -104);
    ctx.closePath();
    ctx.fillStyle = linear(ctx, -86, -114, 86, -104, [
      [0, '#5a3a22'],
      [0.5, '#7a5430'],
      [1, '#3a2414'],
    ]);
    ctx.fill();
    // Glint along the lid's rim.
    ctx.beginPath();
    ctx.moveTo(-84, -112);
    ctx.lineTo(84, -112);
    ctx.strokeStyle = 'rgba(255,217,160,0.4)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Body.
  rounded(ctx, -bodyW / 2, bodyTop, bodyW, bodyH, 5);
  ctx.fillStyle = linear(ctx, -bodyW / 2, 0, bodyW / 2, 0, [
    [0, '#3a2414'],
    [0.35, '#5a3a22'],
    [0.7, '#4a2f1a'],
    [1, '#2a180c'],
  ]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(8,4,2,0.7)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // Plank seams.
  for (const y of [bodyTop + 22, bodyTop + 44]) {
    ctx.beginPath();
    ctx.moveTo(-bodyW / 2 + 4, y);
    ctx.lineTo(bodyW / 2 - 4, y);
    ctx.strokeStyle = 'rgba(8,4,2,0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  // Brass straps.
  for (const x of [-54, 0, 54]) {
    ctx.fillStyle = linear(ctx, x - 5, 0, x + 5, 0, [
      [0, '#6d4a25'],
      [0.4, '#d3a05a'],
      [1, '#4d3317'],
    ]);
    ctx.fillRect(x - 5, bodyTop, 10, bodyH);
    ctx.fillStyle = 'rgba(255,217,160,0.3)';
    ctx.fillRect(x - 3, bodyTop, 1.4, bodyH);
  }

  // The open mouth of the chest, empty but still warm.
  if (open) {
    const rimRx = bodyW / 2 - 4;
    const rimRy = 18;
    // Inner walls, lit from above and warm at the back.
    ellipse(ctx, 0, bodyTop, rimRx, rimRy);
    ctx.fillStyle = linear(ctx, 0, bodyTop - rimRy, 0, bodyTop + rimRy, [
      [0, '#3a2412'],
      [0.45, '#241509'],
      [1, '#120a05'],
    ]);
    ctx.fill();

    ctx.save();
    ellipse(ctx, 0, bodyTop, rimRx, rimRy);
    ctx.clip();
    // A warm patch on the far wall, thrown down from the lantern.
    ctx.fillStyle = radial(ctx, -12, bodyTop - 14, 4, 82, [
      [0, 'rgba(255,207,122,0.5)'],
      [0.5, 'rgba(168,106,48,0.28)'],
      [1, 'rgba(20,12,6,0)'],
    ]);
    ctx.fillRect(-rimRx, bodyTop - rimRy, rimRx * 2, rimRy * 2);
    // The chest floor, sunk a hand's depth below the rim.
    ellipse(ctx, 0, bodyTop + 8, rimRx - 13, rimRy - 6);
    ctx.fillStyle = linear(ctx, 0, bodyTop - 2, 0, bodyTop + 16, [
      [0, '#241509'],
      [1, '#0d0704'],
    ]);
    ctx.fill();
    // Two hollows where the matchbox and the oil can lay.
    for (const [hx, hy, hr] of [[-34, bodyTop + 5, 15], [34, bodyTop + 6, 18]]) {
      ellipse(ctx, hx, hy, hr, hr * 0.42);
      ctx.fillStyle = 'rgba(4,2,1,0.45)';
      ctx.fill();
    }
    // A folded square of sailcloth left behind.
    ctx.beginPath();
    ctx.moveTo(-62, bodyTop + 6);
    ctx.quadraticCurveTo(-40, bodyTop - 4, -14, bodyTop + 4);
    ctx.quadraticCurveTo(-34, bodyTop + 12, -62, bodyTop + 6);
    ctx.fillStyle = 'rgba(206,192,158,0.22)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-58, bodyTop + 5.5);
    ctx.quadraticCurveTo(-38, bodyTop - 1, -20, bodyTop + 4);
    ctx.strokeStyle = 'rgba(236,222,186,0.16)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // The brass lip, brightest at the near edge.
    ellipse(ctx, 0, bodyTop, rimRx, rimRy);
    ctx.strokeStyle = 'rgba(224,176,106,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, bodyTop, rimRx, rimRy, 0, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = 'rgba(255,225,170,0.4)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  } else {
    // Shut lid.
    rounded(ctx, -bodyW / 2, bodyTop - 30, bodyW, 38, 8);
    ctx.fillStyle = linear(ctx, -bodyW / 2, -38, bodyW / 2, bodyTop, [
      [0, '#5a3a22'],
      [0.5, '#3a2414'],
      [1, '#24150b'],
    ]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(8,4,2,0.6)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Lock plate.
  rounded(ctx, -13, bodyTop + 24, 26, 24, 3);
  ctx.fillStyle = '#c9964f';
  ctx.fill();
  ctx.fillStyle = '#2a1a0e';
  ellipse(ctx, 0, bodyTop + 35, 3, 4);
  ctx.fill();
  ctx.fillRect(-1.5, bodyTop + 36, 3, 7);
  // Iron feet.
  ctx.fillStyle = '#140c06';
  ctx.fillRect(-bodyW / 2 + 8, bodyTop + bodyH - 2, 18, 10);
  ctx.fillRect(bodyW / 2 - 26, bodyTop + bodyH - 2, 18, 10);
  // A wet glint on the rim.
  ctx.beginPath();
  ctx.moveTo(-bodyW / 2 + 10, bodyTop + 2);
  ctx.lineTo(bodyW / 2 - 30, bodyTop + 2);
  ctx.strokeStyle = 'rgba(255,217,160,0.25)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- keeper

function paintKeeper(ctx, lit, t) {
  const rng = makeRng(4242);
  ctx.save();

  // Shadow on the floor.
  ctx.fillStyle = radial(ctx, 644, 540, 20, 100, [
    [0, 'rgba(2,8,10,0.55)'],
    [1, 'rgba(2,8,10,0)'],
  ]);
  ctx.fillRect(530, 496, 250, 76);

  // Legs under the coat, then boots planted on the wet boards.
  for (const lx of [614, 654]) {
    ctx.fillStyle = linear(ctx, lx, 0, lx + 24, 0, [
      [0, '#161009'],
      [0.5, '#2e2418'],
      [1, '#0f0a06'],
    ]);
    ctx.fillRect(lx, 466, 24, 54);
  }
  for (const bx of [600, 648]) {
    rounded(ctx, bx, 514, 34, 26, 7);
    ctx.fillStyle = linear(ctx, bx, 0, bx + 34, 0, [
      [0, '#0c0a07'],
      [0.5, '#33291d'],
      [1, '#0a0806'],
    ]);
    ctx.fill();
    rounded(ctx, bx - 5, 532, 46, 12, 5);
    ctx.fillStyle = '#080605';
    ctx.fill();
    ctx.fillStyle = 'rgba(180,150,100,0.16)';
    ctx.fillRect(bx + 6, 518, 12, 2);
  }

  // The raincoat: shoulders, tapered waist, split hem, back three-quarter.
  ctx.beginPath();
  ctx.moveTo(620, 300);
  ctx.bezierCurveTo(604, 308, 596, 334, 594, 372);
  ctx.bezierCurveTo(592, 412, 588, 456, 586, 492);
  ctx.quadraticCurveTo(644, 504, 702, 492);
  ctx.bezierCurveTo(700, 454, 694, 408, 690, 370);
  ctx.bezierCurveTo(686, 334, 678, 308, 662, 300);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, 570, 0, 714, 0, [
    [0, '#8a5f22'],
    [0.22, '#c08c32'],
    [0.52, COL.coat],
    [0.82, COL.coatHi],
    [1, '#a87528'],
  ]);
  ctx.fill();
  // Wet hem and the split up the back.
  ctx.fillStyle = linear(ctx, 0, 466, 0, 500, [
    [0, 'rgba(40,28,10,0)'],
    [1, 'rgba(28,20,8,0.55)'],
  ]);
  ctx.fillRect(584, 466, 120, 34);
  ctx.beginPath();
  ctx.moveTo(640, 470);
  ctx.lineTo(638, 496);
  ctx.lineTo(652, 496);
  ctx.lineTo(650, 470);
  ctx.strokeStyle = 'rgba(34,22,8,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Folds that follow the body.
  for (const [x0, x1, bend] of [[600, 604, -6], [624, 618, 4], [664, 678, 8], [684, 696, 12]]) {
    ctx.beginPath();
    ctx.moveTo(x0, 336);
    ctx.bezierCurveTo(x0 + bend, 382, x1 + bend, 440, x1, 488);
    ctx.strokeStyle = 'rgba(64,40,14,0.42)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x0 + 2, 338);
    ctx.bezierCurveTo(x0 + bend + 2, 384, x1 + bend + 2, 442, x1 + 2, 484);
    ctx.strokeStyle = 'rgba(240,196,108,0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // A short oilskin cape over the shoulders: the second layer of the silhouette.
  ctx.beginPath();
  ctx.moveTo(608, 304);
  ctx.bezierCurveTo(624, 296, 658, 296, 674, 304);
  ctx.bezierCurveTo(682, 322, 686, 342, 684, 356);
  ctx.quadraticCurveTo(644, 370, 604, 356);
  ctx.bezierCurveTo(600, 340, 602, 320, 608, 304);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, 598, 300, 692, 362, [
    [0, '#8a5f22'],
    [0.45, '#c08c32'],
    [0.8, '#e0b06a'],
    [1, '#a87528'],
  ]);
  ctx.fill();
  // The cape's hem and a wet catch-light along it.
  ctx.beginPath();
  ctx.moveTo(604, 356);
  ctx.quadraticCurveTo(644, 370, 684, 356);
  ctx.strokeStyle = 'rgba(54,34,12,0.5)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(606, 359);
  ctx.quadraticCurveTo(644, 373, 682, 359);
  ctx.strokeStyle = 'rgba(255,225,164,0.22)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Shoulder yoke: a rain cape's seam across the back.
  ctx.beginPath();
  ctx.moveTo(610, 322);
  ctx.bezierCurveTo(624, 332, 656, 332, 670, 318);
  ctx.strokeStyle = 'rgba(54,34,12,0.35)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(610, 325);
  ctx.bezierCurveTo(624, 335, 656, 335, 670, 321);
  ctx.strokeStyle = 'rgba(255,225,164,0.18)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Belt and brass buckle.
  rounded(ctx, 598, 400, 90, 11, 4);
  ctx.fillStyle = '#3d2815';
  ctx.fill();
  rounded(ctx, 630, 397, 26, 17, 3);
  ctx.strokeStyle = 'rgba(224,176,106,0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(224,176,106,0.25)';
  ctx.fillRect(640, 400, 7, 11);

  // Left arm hanging by the window side, outside the coat's line.
  ctx.beginPath();
  ctx.moveTo(612, 316);
  ctx.bezierCurveTo(600, 348, 594, 394, 592, 438);
  ctx.bezierCurveTo(592, 448, 602, 452, 606, 442);
  ctx.bezierCurveTo(612, 400, 618, 358, 628, 322);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, 586, 0, 628, 0, [
    [0, '#8a5f22'],
    [0.55, '#a87528'],
    [1, '#c99639'],
  ]);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(614, 322);
  ctx.bezierCurveTo(606, 360, 602, 404, 601, 438);
  ctx.strokeStyle = 'rgba(48,30,10,0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ellipse(ctx, 594, 449, 8, 9);
  ctx.fillStyle = '#5a3a24';
  ctx.fill();

  // Right arm reaching out to the lantern, bent at the elbow.
  ctx.beginPath();
  ctx.moveTo(666, 312);
  ctx.bezierCurveTo(682, 330, 698, 360, 704, 388);
  ctx.bezierCurveTo(708, 414, 714, 432, 720, 440);
  ctx.bezierCurveTo(724, 448, 733, 448, 736, 440);
  ctx.bezierCurveTo(730, 426, 724, 406, 719, 384);
  ctx.bezierCurveTo(712, 352, 694, 324, 680, 312);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, 656, 0, 738, 0, [
    [0, '#c08c32'],
    [0.55, COL.coatHi],
    [1, '#c9964f'],
  ]);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(680, 320);
  ctx.bezierCurveTo(694, 350, 710, 400, 722, 434);
  ctx.strokeStyle = 'rgba(48,30,10,0.38)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ellipse(ctx, 730, 443, 10, 9);
  ctx.fillStyle = '#5a3a24';
  ctx.fill();
  // Fingers around the bail.
  ctx.beginPath();
  ctx.moveTo(724, 439);
  ctx.quadraticCurveTo(730, 437, 732, 443);
  ctx.strokeStyle = 'rgba(90,56,38,0.7)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Hood: crown, rim, and a dark opening with one lit cheek.
  ctx.beginPath();
  ctx.moveTo(608, 288);
  ctx.bezierCurveTo(602, 258, 610, 232, 630, 224);
  ctx.bezierCurveTo(648, 218, 662, 228, 666, 246);
  ctx.bezierCurveTo(670, 264, 665, 284, 660, 298);
  ctx.bezierCurveTo(646, 306, 620, 300, 608, 288);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, 604, 220, 672, 306, [
    [0, '#7d5620'],
    [0.4, '#c08c32'],
    [1, '#8a5c22'],
  ]);
  ctx.fill();
  // The hood's opening, turned to the lens.
  ctx.beginPath();
  ctx.moveTo(642, 238);
  ctx.bezierCurveTo(656, 236, 665, 246, 667, 258);
  ctx.bezierCurveTo(668, 270, 666, 282, 661, 290);
  ctx.bezierCurveTo(654, 296, 644, 296, 638, 288);
  ctx.bezierCurveTo(634, 274, 635, 252, 642, 238);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, 636, 238, 668, 294, [
    [0, '#2b1c10'],
    [1, '#0f0905'],
  ]);
  ctx.fill();
  // A warm profile at the edge of the light: forehead, nose, lips, chin.
  ctx.beginPath();
  ctx.moveTo(650, 246);
  ctx.bezierCurveTo(658, 244, 662, 250, 663, 258);
  ctx.quadraticCurveTo(665, 263, 669, 268);
  ctx.quadraticCurveTo(665, 272, 663, 273);
  ctx.quadraticCurveTo(666, 277, 663, 280);
  ctx.quadraticCurveTo(664, 285, 660, 289);
  ctx.quadraticCurveTo(655, 293, 651, 292);
  ctx.bezierCurveTo(646, 288, 645, 276, 646, 264);
  ctx.closePath();
  ctx.fillStyle = linear(ctx, 646, 246, 669, 294, [
    [0, '#3a2517'],
    [0.42, '#b07a52'],
    [0.8, '#8a5c3c'],
    [1, '#5a3a26'],
  ]);
  ctx.fill();
  // Brow, eye shadow, nostril and the line of the mouth.
  ctx.beginPath();
  ctx.moveTo(651, 258);
  ctx.quadraticCurveTo(658, 256, 662, 259);
  ctx.moveTo(654, 263);
  ctx.lineTo(658, 264);
  ctx.moveTo(665, 271);
  ctx.lineTo(662, 272);
  ctx.moveTo(659, 279);
  ctx.lineTo(663, 279);
  ctx.strokeStyle = 'rgba(36,20,10,0.65)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // A day's stubble on the jaw.
  ctx.beginPath();
  ctx.moveTo(652, 283);
  ctx.quadraticCurveTo(658, 286, 660, 289);
  ctx.quadraticCurveTo(655, 292, 651, 291);
  ctx.closePath();
  ctx.fillStyle = 'rgba(34,22,14,0.4)';
  ctx.fill();
  // Hood shadow falling across the left of the face.
  ctx.beginPath();
  ctx.moveTo(644, 244);
  ctx.quadraticCurveTo(650, 266, 647, 292);
  ctx.lineTo(640, 292);
  ctx.lineTo(638, 252);
  ctx.closePath();
  ctx.fillStyle = 'rgba(20,12,6,0.55)';
  ctx.fill();
  // Hood rim highlight.
  ctx.beginPath();
  ctx.moveTo(608, 288);
  ctx.bezierCurveTo(602, 256, 612, 228, 632, 221);
  ctx.strokeStyle = 'rgba(240,196,108,0.55)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  // Collar.
  ctx.beginPath();
  ctx.moveTo(614, 296);
  ctx.lineTo(664, 296);
  ctx.lineTo(670, 312);
  ctx.lineTo(610, 312);
  ctx.closePath();
  ctx.fillStyle = '#a87528';
  ctx.fill();

  // Lantern: iron frame, warm glass, live flame, a pool of light.
  ctx.save();
  ctx.translate(730, 484);
  // The lantern's pool on the wet boards.
  ctx.fillStyle = radial(ctx, 0, 62, 4, 140, [
    [0, 'rgba(242,180,92,0.3)'],
    [1, 'rgba(242,180,92,0)'],
  ]);
  ctx.fillRect(-150, -20, 300, 170);
  ctx.fillStyle = radial(ctx, 0, 10, 4, 150, [
    [0, `rgba(255,217,160,${lit ? 0.5 : 0.44})`],
    [0.45, 'rgba(242,180,92,0.18)'],
    [1, 'rgba(242,180,92,0)'],
  ]);
  ctx.fillRect(-150, -120, 300, 270);
  // Bail handle up to the hand.
  ctx.beginPath();
  ctx.arc(0, -40, 12, Math.PI * 0.9, Math.PI * 2.1);
  ctx.strokeStyle = '#2a1c10';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  // Glass and frame.
  rounded(ctx, -14, -28, 28, 38, 3);
  ctx.fillStyle = 'rgba(255,207,122,0.55)';
  ctx.fill();
  ctx.strokeStyle = '#241608';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.fillStyle = '#1c1108';
  ctx.fillRect(-15, -30, 30, 4);
  ctx.fillRect(-15, 8, 30, 4);
  ctx.fillRect(-15, -28, 3, 38);
  ctx.fillRect(12, -28, 3, 38);
  const flick = 0.85 + Math.sin(t * 9.3) * 0.1 + Math.sin(t * 23.1) * 0.05;
  ellipse(ctx, 0, -4, 4.5 * flick, 8 * flick);
  ctx.fillStyle = '#fff3cf';
  ctx.fill();
  ellipse(ctx, 0, -1, 2.4, 5);
  ctx.fillStyle = '#ffd9a0';
  ctx.fill();
  // Top vent.
  ctx.beginPath();
  ctx.moveTo(-10, -32);
  ctx.lineTo(-6, -38);
  ctx.lineTo(6, -38);
  ctx.lineTo(10, -32);
  ctx.closePath();
  ctx.fillStyle = '#2a1c10';
  ctx.fill();
  ctx.restore();

  // The fist closed round the bail: three fingers over the iron hoop.
  ctx.save();
  ctx.translate(729, 433);
  ctx.fillStyle = linear(ctx, -9, -7, 9, 9, [
    [0, '#8a5c3c'],
    [0.5, '#b07a52'],
    [1, '#6b442e'],
  ]);
  rounded(ctx, -9, -6, 18, 13, 5);
  ctx.fill();
  for (const [fx, fy, fr] of [[-5, -3, 4.2], [0.5, -4, 4.4], [6, -3, 3.8]]) {
    ellipse(ctx, fx, fy, fr, fr * 0.78);
    ctx.fillStyle = linear(ctx, fx - 3, fy - 3, fx + 3, fy + 3, [
      [0, '#c08a5e'],
      [1, '#7a4f34'],
    ]);
    ctx.fill();
  }
  // Thumb tucked across the front of the grip.
  ellipse(ctx, -2, 4, 7, 3.4);
  ctx.fillStyle = '#a4714e';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-6, 7);
  ctx.quadraticCurveTo(0, 9, 5, 7);
  ctx.strokeStyle = 'rgba(48,28,16,0.5)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const x = range(rng, 594, 700);
    const y = range(rng, 316, 486);
    const len = range(rng, 8, 26);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.45, y - range(rng, 1, 4), x + len, y + range(rng, -2, 2));
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,235,180,0.10)' : 'rgba(64,42,14,0.12)';
    ctx.lineWidth = range(rng, 1.4, 3.6);
    ctx.stroke();
  }

  // A center-back seam and the split hem below it.
  ctx.beginPath();
  ctx.moveTo(640, 332);
  ctx.quadraticCurveTo(642, 410, 640, 470);
  ctx.strokeStyle = 'rgba(54,34,12,0.28)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(641, 333);
  ctx.quadraticCurveTo(643, 410, 641, 468);
  ctx.strokeStyle = 'rgba(255,225,164,0.12)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Warm rim on the coat's right edge, cool rim on the left.
  ctx.beginPath();
  ctx.moveTo(676, 318);
  ctx.bezierCurveTo(690, 362, 698, 428, 700, 490);
  ctx.strokeStyle = 'rgba(255,217,160,0.45)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(606, 320);
  ctx.bezierCurveTo(598, 360, 592, 420, 590, 488);
  ctx.strokeStyle = 'rgba(159,184,191,0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // When the lamp catches, the lens throws a warm wash across his nearer side
  // and the window keeps the far side cool.
  if (lit) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(604, 300);
    ctx.lineTo(678, 300);
    ctx.bezierCurveTo(694, 380, 700, 440, 700, 492);
    ctx.lineTo(588, 492);
    ctx.bezierCurveTo(590, 430, 596, 370, 604, 300);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = radial(ctx, 830, 330, 20, 250, [
      [0, 'rgba(255,238,186,0.36)'],
      [0.45, 'rgba(255,214,150,0.16)'],
      [1, 'rgba(255,214,150,0)'],
    ]);
    ctx.fillRect(560, 280, 200, 240);
    ctx.fillStyle = linear(ctx, 578, 0, 704, 0, [
      [0, 'rgba(8,24,30,0.24)'],
      [0.55, 'rgba(8,24,30,0)'],
    ]);
    ctx.fillRect(560, 280, 200, 240);
    ctx.restore();
  } else {
    // With the great lamp dark, the lantern in his hand is the only warm thing.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(604, 300);
    ctx.lineTo(678, 300);
    ctx.bezierCurveTo(694, 380, 700, 440, 700, 492);
    ctx.lineTo(588, 492);
    ctx.bezierCurveTo(590, 430, 596, 370, 604, 300);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = radial(ctx, 742, 472, 10, 175, [
      [0, 'rgba(255,206,132,0.2)'],
      [0.5, 'rgba(255,206,132,0.08)'],
      [1, 'rgba(255,206,132,0)'],
    ]);
    ctx.fillRect(560, 280, 200, 240);
    ctx.fillStyle = linear(ctx, 578, 0, 704, 0, [
      [0, 'rgba(8,24,30,0.18)'],
      [0.6, 'rgba(8,24,30,0)'],
    ]);
    ctx.fillRect(560, 280, 200, 240);
    ctx.restore();
  }

  // Rain beads on the shoulders and hood.
  for (let i = 0; i < 8; i++) {
    const x = range(rng, 606, 682);
    const y = range(rng, 306, 352);
    ellipse(ctx, x, y, 1.2, 2);
    ctx.fillStyle = 'rgba(224,240,236,0.22)';
    ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- weather

// Cool daylight falling off the window: two soft shafts across the boards.
export function paintWindowShafts(ctx, t) {
  const sway = Math.sin(t * 0.25) * 6;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const [x0, x1, a] of [[116, 300, 0.045], [184, 420, 0.032], [250, 560, 0.02]]) {
    ctx.beginPath();
    ctx.moveTo(x0, 210);
    ctx.lineTo(x1, 560);
    ctx.lineTo(x1 + 150, 560);
    ctx.lineTo(x0 + 60, 210);
    ctx.closePath();
    ctx.fillStyle = linear(ctx, x0, 210, x1, 560, [
      [0, `rgba(166,204,208,${a})`],
      [1, 'rgba(166,204,208,0)'],
    ]);
    ctx.save();
    ctx.translate(sway, 0);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// A soft-light grade to bind the cool glass and the warm lantern.
export function paintGrade(ctx) {
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = radial(ctx, 760, 430, 60, 520, [
    [0, 'rgba(255,190,110,0.22)'],
    [1, 'rgba(255,190,110,0)'],
  ]);
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = radial(ctx, 240, 240, 40, 520, [
    [0, 'rgba(120,180,190,0.3)'],
    [1, 'rgba(120,180,190,0)'],
  ]);
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

export function paintWindowWeather(ctx, t, seed) {
  const rng = makeRng(seed + 909);
  ctx.save();
  windowGlass(ctx);
  ctx.clip();
  ctx.lineCap = 'round';

  // Wind-driven rain, two sheets at different speeds.
  for (let i = 0; i < 34; i++) {
    const speed = range(rng, 120, 260);
    const x = range(rng, 60, 470) + ((t * speed) % 40);
    const y = ((range(rng, 0, 380) + t * speed) % 380) + 40;
    const len = range(rng, 10, 30);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.27, y + len);
    ctx.strokeStyle = `rgba(206,224,224,${range(rng, 0.08, 0.2)})`;
    ctx.lineWidth = range(rng, 0.7, 1.5);
    ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    const x = range(rng, 70, 460);
    const y = ((range(rng, 0, 380) + t * 70) % 380) + 40;
    const len = range(rng, 16, 34);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.3, y + len);
    ctx.strokeStyle = 'rgba(226,238,236,0.14)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  // Beads sliding down the glass.
  for (let i = 0; i < 9; i++) {
    const x = range(rng, 92, 448);
    const y = ((range(rng, 0, 330) + t * range(rng, 16, 42)) % 330) + 76;
    ellipse(ctx, x, y, 1.6, 3.2);
    ctx.fillStyle = 'rgba(226,240,236,0.22)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 0.4, y + 3);
    ctx.lineTo(x - 0.4, y + 12);
    ctx.strokeStyle = 'rgba(226,240,236,0.10)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- beam

export function paintBeam(ctx, t) {
  const flicker = 0.92 + Math.sin(t * 7.1) * 0.05 + Math.sin(t * 17.3) * 0.03;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // Wide cone through the window, toward the Mercy. Four nested wedges give
  // the beam a soft cross-section instead of a flat paper triangle.
  const layers = [
    [70, 546, 0.05],
    [122, 492, 0.07],
    [176, 438, 0.085],
    [228, 386, 0.11],
  ];
  for (const [y0, y1, a] of layers) {
    ctx.beginPath();
    ctx.moveTo(814, 332);
    ctx.lineTo(30, y0);
    ctx.lineTo(30, y1);
    ctx.closePath();
    ctx.fillStyle = linear(ctx, 814, 0, 30, 0, [
      [0, `rgba(255,240,200,${a * flicker})`],
      [0.5, `rgba(255,234,184,${a * 0.6 * flicker})`],
      [1, 'rgba(255,234,184,0)'],
    ]);
    ctx.fill();
  }

  // Light on the glass and the sea.
  ctx.fillStyle = radial(ctx, 270, 310, 20, 240, [
    [0, `rgba(255,230,176,${0.2 * flicker})`],
    [0.5, `rgba(255,217,160,${0.08 * flicker})`],
    [1, 'rgba(255,217,160,0)'],
  ]);
  ctx.fillRect(30, 50, 460, 400);

  // The stone arch takes the light.
  ctx.save();
  windowArch(ctx);
  ctx.strokeStyle = `rgba(255,230,176,${0.32 * flicker})`;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();

  // The Mercy's lamps answer.
  for (const [lx, ly, r] of [[362, 318, 2.4], [382, 306, 2.8], [402, 318, 2.4]]) {
    ctx.fillStyle = radial(ctx, lx, ly, 0, r * 7, [
      [0, 'rgba(255,207,122,0.55)'],
      [1, 'rgba(255,207,122,0)'],
    ]);
    ctx.fillRect(lx - 30, ly - 30, 60, 60);
  }

  // Bloom on the lens.
  ctx.fillStyle = radial(ctx, 820, 334, 20, 300, [
    [0, `rgba(255,245,214,${0.5 * flicker})`],
    [0.25, `rgba(255,226,170,${0.28 * flicker})`],
    [1, 'rgba(255,217,160,0)'],
  ]);
  ctx.fillRect(520, 34, 600, 620);

  // Dust glittering inside the beam.
  const rng = makeRng(88);
  for (let i = 0; i < 18; i++) {
    const p = rng();
    const x = 820 - (760 * p);
    const spread = 322 + (168 - 322) * p;
    const y = spread + range(rng, -26, 26) * (1 - p * 0.4);
    const a = 0.14 * (1 - p) * flicker;
    ellipse(ctx, x, y, range(rng, 1, 2.2), range(rng, 1, 2.2));
    ctx.fillStyle = `rgba(255,246,214,${a})`;
    ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- vignette

export function buildVignette() {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = radial(ctx, 660, 340, 250, 780, [
    [0, 'rgba(2,8,10,0)'],
    [0.55, 'rgba(2,8,10,0.16)'],
    [1, 'rgba(2,8,10,0.62)'],
  ]);
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = linear(ctx, 0, 0, 0, 90, [
    [0, 'rgba(2,8,10,0.5)'],
    [1, 'rgba(2,8,10,0)'],
  ]);
  ctx.fillRect(0, 0, W, 90);
  ctx.fillStyle = linear(ctx, 0, H - 120, 0, H, [
    [0, 'rgba(2,8,10,0)'],
    [1, 'rgba(2,8,10,0.6)'],
  ]);
  ctx.fillRect(0, H - 120, W, 120);

  // A whisper of canvas grain.
  const rng = makeRng(5150);
  for (let i = 0; i < 900; i++) {
    const x = range(rng, 0, W);
    const y = range(rng, 0, H);
    ctx.fillStyle = `rgba(${range(rng, 180, 255) | 0},${range(rng, 180, 240) | 0},${range(rng, 170, 230) | 0},${range(rng, 0.012, 0.03)})`;
    ctx.fillRect(x, y, 1, 1);
  }
  return c;
}

// ---------------------------------------------------------------- dust

export function paintDust(ctx, t, seed) {
  const rng = makeRng(seed + 31);
  for (let i = 0; i < 42; i++) {
    const baseX = range(rng, 60, 1220);
    const baseY = range(rng, 90, 640);
    const drift = range(rng, 8, 34);
    const speed = range(rng, 0.1, 0.4);
    const x = baseX + Math.sin(t * speed + i) * drift;
    const y = baseY - ((t * range(rng, 2, 8) + i * 13) % 46);
    const r = range(rng, 0.7, 1.9);
    ellipse(ctx, x, y, r, r);
    ctx.fillStyle = `rgba(255,225,176,${range(rng, 0.05, 0.16)})`;
    ctx.fill();
  }
}

// ---------------------------------------------------------------- compose

/**
 * The room without the keeper: wall, floor, window, lens, desk and chest.
 * Cached and rebuilt only when a state that changes the painting changes.
 */
export function buildRoom(state, seed) {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  const rng = makeRng(seed + 3);

  paintWall(ctx, seed);
  paintFloor(ctx, state.lit);
  paintSkyAndSea(ctx, rng);
  paintWindowFrame(ctx);
  paintDesk(ctx, state.lit);
  paintLens(ctx, state.lit);
  paintChest(ctx, state.chestOpen);
  return c;
}

export function paintKeeperInto(ctx, state, t) {
  paintKeeper(ctx, state.lit, t);
}

export const VIEW = { width: W, height: H };
export { COL };

