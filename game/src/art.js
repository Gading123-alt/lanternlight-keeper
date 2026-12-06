// Lanternlight — all art is painted in code: dusk gradients, a stone cottage,
// a cliff under storm cloud, the lamp room, and two characters who read by
// silhouette (Mira's red cloak, Tomas's grey beard and stooped back).
'use strict';

var Lantern = Lantern || {};
var Art = Lantern.Art = {};

// ---- tiny helpers -----------------------------------------------------------

Art.vgrad = function (ctx, x, y, w, h, stops) {
  var g = ctx.createLinearGradient(x, y, x, y + h);
  for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
};

Art.roundRect = function (ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

Art.glow = function (ctx, x, y, radius, color, alpha) {
  var g = ctx.createRadialGradient(x, y, 4, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};

Art.stars = function (ctx, seed) {
  // Fixed star field: the same sky every run (no Math.random at paint time).
  var pts = [];
  var s = seed;
  for (var i = 0; i < 46; i++) {
    s = (s * 16807) % 2147483647;
    pts.push([40 + (s % 1200), 20 + ((s >> 7) % 240)]);
  }
  ctx.fillStyle = '#dfe8ff';
  for (var j = 0; j < pts.length; j++) {
    ctx.globalAlpha = 0.35 + (j % 3) * 0.2;
    ctx.fillRect(pts[j][0], pts[j][1], 2, 2);
  }
  ctx.globalAlpha = 1;
};

// ---- characters -------------------------------------------------------------

Art.drawMira = function (ctx, x, y, facing, walking, t) {
  // Mira: young keeper, red hooded cloak, satchel, small lantern in hand.
  var bob = walking ? Math.sin(t * 14) * 3 : Math.sin(t * 2) * 1.2;
  ctx.save();
  ctx.translate(x, y + bob * 0.4);
  ctx.scale(facing, 1);
  // Cloak.
  ctx.fillStyle = '#b3272e';
  ctx.beginPath();
  ctx.moveTo(0, -72);
  ctx.quadraticCurveTo(20, -58, 24, -18);
  ctx.quadraticCurveTo(26, 2, 18, 2);
  ctx.lineTo(-18, 2);
  ctx.quadraticCurveTo(-26, 2, -24, -18);
  ctx.quadraticCurveTo(-20, -58, 0, -72);
  ctx.fill();
  // Hood + face.
  ctx.fillStyle = '#8f1d24';
  ctx.beginPath();
  ctx.arc(0, -72, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(4, -70, 11, 0, Math.PI * 2);
  ctx.fill();
  // Hair tuft and eye.
  ctx.fillStyle = '#3a2417';
  ctx.beginPath();
  ctx.arc(2, -80, 7, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1410';
  ctx.beginPath();
  ctx.arc(9, -71, 1.8, 0, Math.PI * 2);
  ctx.fill();
  // Satchel strap.
  ctx.strokeStyle = '#5c3a1e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-14, -52);
  ctx.lineTo(12, -30);
  ctx.stroke();
  // Hand lantern, warm and lit.
  ctx.fillStyle = '#2b2b33';
  ctx.fillRect(20, -34, 12, 16);
  Art.glow(ctx, 26, -26, 34, 'rgba(255,190,90,0.85)', 0.85);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(23, -31, 6, 10);
  // Boots.
  ctx.fillStyle = '#2e2018';
  ctx.fillRect(-14, 0, 11, 7);
  ctx.fillRect(3, 0, 11, 7);
  ctx.restore();
};

Art.drawTomas = function (ctx, x, y, t) {
  // Tomas: the old keeper, seated by the fire, grey beard, woollen shawl.
  var breathe = Math.sin(t * 1.4) * 1.5;
  ctx.save();
  ctx.translate(x, y);
  // Chair.
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(-34, -52, 10, 54);
  ctx.fillRect(-34, -56, 68, 10);
  // Body, stooped under a shawl.
  ctx.fillStyle = '#5d6b7a';
  ctx.beginPath();
  ctx.moveTo(0, -64);
  ctx.quadraticCurveTo(26, -56, 28, -16);
  ctx.lineTo(28, 2);
  ctx.lineTo(-26, 2);
  ctx.quadraticCurveTo(-30, -34, -16, -58);
  ctx.closePath();
  ctx.fill();
  // Head and beard.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(2, -72 + breathe * 0.3, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfd3d8';
  ctx.beginPath();
  ctx.moveTo(-10, -66);
  ctx.quadraticCurveTo(2, -44, 14, -66);
  ctx.quadraticCurveTo(12, -52, 2, -52);
  ctx.quadraticCurveTo(-8, -52, -10, -66);
  ctx.fill();
  // Cap and eye.
  ctx.fillStyle = '#3d4a3a';
  ctx.beginPath();
  ctx.arc(2, -80, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1410';
  ctx.beginPath();
  ctx.arc(7, -73, 1.8, 0, Math.PI * 2);
  ctx.fill();
  // Walking stick leaning on the chair.
  ctx.strokeStyle = '#6b4a26';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(38, -58);
  ctx.lineTo(30, 2);
  ctx.stroke();
  ctx.restore();
};

// ---- scenes -----------------------------------------------------------------

Art.paintCottage = function (ctx, s, t) {
  Art.vgrad(ctx, 0, 0, 1280, 720, [[0, '#2a2118'], [0.6, '#3a2a1c'], [1, '#1d150e']]);
  // Stone wall + wooden beams.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 0, 1280, 26);
  ctx.fillStyle = '#3a2c1e';
  for (var bx = 0; bx < 1280; bx += 160) ctx.fillRect(bx, 26, 12, 560);
  // Window: the storm sea outside.
  ctx.fillStyle = '#101826';
  ctx.fillRect(880, 90, 260, 190);
  Art.vgrad(ctx, 888, 98, 244, 174, [[0, '#31435e'], [0.7, '#1b2c44'], [1, '#0e1a2c']]);
  ctx.fillStyle = '#5d7ea6';
  ctx.beginPath();
  ctx.moveTo(888, 220); ctx.lineTo(1000, 200); ctx.lineTo(1132, 222); ctx.lineTo(1132, 272); ctx.lineTo(888, 272);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#241a12'; ctx.lineWidth = 10;
  ctx.strokeRect(880, 90, 260, 190);
  ctx.beginPath(); ctx.moveTo(1010, 90); ctx.lineTo(1010, 280); ctx.moveTo(880, 185); ctx.lineTo(1140, 185); ctx.stroke();
  // Fireplace with a low fire.
  ctx.fillStyle = '#4c3a2c';
  ctx.fillRect(120, 300, 220, 260);
  ctx.fillStyle = '#17100a';
  ctx.fillRect(160, 380, 140, 180);
  var fl = 1 + Math.sin(t * 6) * 0.12;
  Art.glow(ctx, 230, 470, 120 * fl, 'rgba(255,140,50,0.9)', 0.8);
  ctx.fillStyle = '#ff9a3c';
  ctx.beginPath();
  ctx.moveTo(230, 520);
  ctx.quadraticCurveTo(200, 470, 230, 420 * fl);
  ctx.quadraticCurveTo(260, 470, 230, 520);
  ctx.fill();
  ctx.fillStyle = '#ffd23c';
  ctx.beginPath();
  ctx.moveTo(230, 520);
  ctx.quadraticCurveTo(214, 486, 230, 452);
  ctx.quadraticCurveTo(246, 486, 230, 520);
  ctx.fill();
  // Shelf with the oil can.
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(480, 210, 220, 14);
  if (!s.hasOil) {
    ctx.fillStyle = '#7a6a4a';
    ctx.fillRect(560, 160, 46, 50);
    ctx.fillStyle = '#5c4c30';
    ctx.fillRect(578, 146, 10, 16);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(566, 176, 34, 6);
  }
  // Drawer (Tomas's), locked until the key opens it.
  ctx.fillStyle = '#5c3a1e';
  ctx.fillRect(700, 470, 130, 90);
  ctx.strokeStyle = '#3a2412'; ctx.lineWidth = 3;
  ctx.strokeRect(700, 470, 130, 90);
  ctx.beginPath(); ctx.moveTo(700, 515); ctx.lineTo(830, 515); ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(765, 492, 7, 0, Math.PI * 2); ctx.fill();
  if (s.drawerOpen) {
    ctx.fillStyle = '#2c1e12';
    ctx.fillRect(712, 522, 106, 30);
    if (!s.hasFlint) {
      ctx.fillStyle = '#8d8d94';
      ctx.beginPath();
      ctx.moveTo(742, 552); ctx.lineTo(762, 534); ctx.lineTo(782, 552); ctx.lineTo(762, 556);
      ctx.closePath(); ctx.fill();
    }
  }
  // Door to the cliff.
  ctx.fillStyle = '#3d2a18';
  ctx.fillRect(1100, 180, 130, 380);
  ctx.strokeStyle = '#241a12'; ctx.lineWidth = 6;
  ctx.strokeRect(1100, 180, 130, 380);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(1212, 370, 6, 0, Math.PI * 2); ctx.fill();
  // Rug + floorboards.
  ctx.fillStyle = '#6e2f28';
  Art.roundRect(ctx, 480, 600, 320, 34, 12); ctx.fill();
  ctx.fillStyle = '#2c2015';
  for (var fy = 586; fy < 720; fy += 22) ctx.fillRect(0, fy, 1280, 2);
  // Tomas sits by the fire.
  Art.drawTomas(ctx, 330, 560, t);
};

Art.paintCliff = function (ctx, s, t) {
  Art.vgrad(ctx, 0, 0, 1280, 720, [[0, '#1c2a44'], [0.55, '#33465f'], [1, '#0d1524']]);
  Art.stars(ctx, 1234567);
  // Storm clouds, slow and heavy.
  ctx.fillStyle = 'rgba(16,22,38,0.85)';
  for (var i = 0; i < 4; i++) {
    var cx = ((i * 340 + t * 6) % 1500) - 120;
    ctx.beginPath();
    ctx.ellipse(cx, 70 + i * 22, 190, 34, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Sea, with white horses.
  Art.vgrad(ctx, 0, 380, 1280, 180, [[0, '#28425e'], [1, '#12233a']]);
  ctx.strokeStyle = 'rgba(220,235,255,0.5)';
  ctx.lineWidth = 3;
  for (var w = 0; w < 5; w++) {
    var wy = 400 + w * 34;
    ctx.beginPath();
    for (var wx = 0; wx <= 1280; wx += 40) {
      var yy = wy + Math.sin(wx * 0.02 + t * 1.5 + w) * 6;
      if (wx === 0) ctx.moveTo(wx, yy); else ctx.lineTo(wx, yy);
    }
    ctx.stroke();
  }
  // Two ships waiting for the light.
  Art.drawShip(ctx, 300, 430, t);
  Art.drawShip(ctx, 760, 460, t + 2);
  // The cliff top and the lighthouse tower (the focal point).
  ctx.fillStyle = '#3a3f45';
  ctx.beginPath();
  ctx.moveTo(0, 720); ctx.lineTo(0, 560); ctx.lineTo(1280, 560); ctx.lineTo(1280, 720);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2c3138';
  ctx.fillRect(0, 560, 1280, 10);
  // Lighthouse: striped tower rising off the top of the frame.
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.moveTo(920, 560); ctx.lineTo(950, 180); ctx.lineTo(1090, 180); ctx.lineTo(1120, 560);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b3272e';
  ctx.beginPath();
  ctx.moveTo(936, 380); ctx.lineTo(1104, 380); ctx.lineTo(1112, 470); ctx.lineTo(928, 470);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c222c';
  ctx.fillRect(940, 130, 160, 52);
  ctx.fillStyle = s.lampLit ? '#ffe9a8' : '#3a4552';
  ctx.fillRect(952, 138, 136, 36);
  if (s.lampLit) Art.glow(ctx, 1020, 156, 150, 'rgba(255,220,120,0.9)', 0.9);
  ctx.fillStyle = '#1c222c';
  ctx.beginPath();
  ctx.moveTo(930, 130); ctx.lineTo(1020, 92); ctx.lineTo(1110, 130);
  ctx.closePath(); ctx.fill();
  // Lighthouse door + the brass key hanging beside it.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(990, 440, 70, 120);
  ctx.strokeStyle = '#120c06'; ctx.lineWidth = 4;
  ctx.strokeRect(990, 440, 70, 120);
  if (!s.hasKey) {
    // A proper brass key: round bow on top, shaft, two teeth to the right.
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(940, 462, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(940, 471); ctx.lineTo(940, 502); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(940, 488); ctx.lineTo(952, 488); ctx.moveTo(940, 497); ctx.lineTo(950, 497); ctx.stroke();
    Art.glow(ctx, 940, 482, 30, 'rgba(255,210,90,0.8)', 0.7);
  }
  // Path back to the cottage.
  ctx.fillStyle = '#4a3b28';
  ctx.beginPath();
  ctx.moveTo(60, 720); ctx.lineTo(180, 560); ctx.lineTo(300, 560); ctx.lineTo(240, 720);
  ctx.closePath(); ctx.fill();
  // Grass tufts.
  ctx.strokeStyle = '#4a5a3a'; ctx.lineWidth = 3;
  for (var g = 0; g < 8; g++) {
    var gx = 60 + g * 150;
    ctx.beginPath(); ctx.moveTo(gx, 566); ctx.lineTo(gx - 6, 546); ctx.moveTo(gx, 566); ctx.lineTo(gx + 6, 544); ctx.stroke();
  }
};

Art.drawShip = function (ctx, x, y, t) {
  var bob = Math.sin(t * 1.2 + x) * 3;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.fillStyle = '#1a2432';
  ctx.beginPath();
  ctx.moveTo(-46, 0); ctx.lineTo(46, 0); ctx.lineTo(34, 18); ctx.lineTo(-34, 18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#1a2432'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -44); ctx.stroke();
  ctx.fillStyle = '#d8d2c2';
  ctx.beginPath();
  ctx.moveTo(0, -44); ctx.lineTo(0, -6); ctx.lineTo(30, -6);
  ctx.closePath(); ctx.fill();
  ctx.restore();
};

Art.paintLampRoom = function (ctx, s, t) {
  Art.vgrad(ctx, 0, 0, 1280, 720, [[0, '#141a2c'], [0.6, '#232c44'], [1, '#0e1322']]);
  // Round windows onto the storm sea.
  for (var wi = 0; wi < 3; wi++) {
    var wx = 180 + wi * 460;
    ctx.fillStyle = '#0c1220';
    ctx.beginPath(); ctx.arc(wx, 170, 86, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(wx, 170, 78, 0, Math.PI * 2); ctx.clip();
    Art.vgrad(ctx, wx - 78, 92, 156, 156, [[0, '#3a4f6e'], [1, '#16233a']]);
    ctx.fillStyle = '#28425e';
    ctx.fillRect(wx - 78, 210, 156, 40);
    ctx.strokeStyle = '#0c1220'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(wx, 170, 78, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx - 78, 170); ctx.lineTo(wx + 78, 170); ctx.moveTo(wx, 92); ctx.lineTo(wx, 248); ctx.stroke();
    ctx.restore();
  }
  // The great lamp: brass, glass, and (when lit) a beam that sweeps the sea.
  var lx = 640;
  ctx.fillStyle = '#3a3f45';
  ctx.fillRect(lx - 150, 560, 300, 26);
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(lx - 90, 470, 180, 90);
  ctx.fillStyle = '#6b4f1c';
  ctx.fillRect(lx - 110, 450, 220, 22);
  ctx.fillStyle = s.oilPoured ? 'rgba(120,90,30,0.9)' : 'rgba(150,170,190,0.28)';
  ctx.fillRect(lx - 78, 340, 156, 118);
  ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 8;
  ctx.strokeRect(lx - 78, 340, 156, 118);
  ctx.beginPath(); ctx.moveTo(lx - 78, 340); ctx.lineTo(lx + 78, 458); ctx.moveTo(lx + 78, 340); ctx.lineTo(lx - 78, 458); ctx.stroke();
  // Wick.
  ctx.fillStyle = '#1c1410';
  ctx.fillRect(lx - 6, 424, 12, 34);
  if (s.lampLit) {
    var sweep = Math.sin(t * 0.5) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(lx, 400);
    ctx.lineTo(lx + 640, 300 + sweep * 160);
    ctx.lineTo(lx + 640, 430 + sweep * 160);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    Art.glow(ctx, lx, 400, 220, 'rgba(255,220,120,0.95)', 0.95);
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.moveTo(lx, 424);
    ctx.quadraticCurveTo(lx - 18, 380, lx, 352);
    ctx.quadraticCurveTo(lx + 18, 380, lx, 424);
    ctx.fill();
  } else {
    Art.glow(ctx, lx, 400, 60, 'rgba(120,140,180,0.5)', 0.4);
  }
  // Stairs down, bottom left.
  ctx.fillStyle = '#2c2620';
  for (var st = 0; st < 5; st++) ctx.fillRect(60 + st * 34, 560 - st * 22, 150 - st * 34, 18);
  // Oil stains and tools on the floor: the room has been kept, not polished.
  ctx.fillStyle = 'rgba(20,16,10,0.6)';
  ctx.beginPath(); ctx.ellipse(980, 600, 90, 16, 0, 0, Math.PI * 2); ctx.fill();
};

// ---- vignette ---------------------------------------------------------------

Art.vignette = function (ctx) {
  var g = ctx.createRadialGradient(640, 360, 300, 640, 360, 760);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
};
