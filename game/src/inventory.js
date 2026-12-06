// Lanternlight — the inventory strip: a satchel bar along the bottom of the
// screen. Click an object to pick it up in hand (selected), click it again to
// put it down. Using a selected object on a hotspot is how puzzles are solved.
'use strict';

var Lantern = Lantern || {};

// Strip geometry, shared by input and render.
Lantern.stripBox = function () {
  return { x: 0, y: 648, w: 1280, h: 72 };
};

Lantern.slotBox = function (i) {
  return { x: 470 + i * 74, y: 656, w: 62, h: 56 };
};

// Which slot (index) is under a point, or -1.
Lantern.slotAt = function (x, y) {
  var s = Lantern.state;
  for (var i = 0; i < s.inventory.length; i++) {
    var b = Lantern.slotBox(i);
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return i;
  }
  return -1;
};

// Draw one item's little picture inside a slot.
Lantern.paintItemIcon = function (ctx, id, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (id === 'oil') {
    ctx.fillStyle = '#7a6a4a';
    ctx.fillRect(-14, -12, 28, 30);
    ctx.fillStyle = '#5c4c30';
    ctx.fillRect(-4, -20, 8, 10);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(-10, -2, 20, 4);
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(-14, 18, 28, 3);
  } else if (id === 'key') {
    ctx.strokeStyle = '#e8c84a';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(-6, -8, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, -2); ctx.lineTo(14, 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(9, 7); ctx.lineTo(14, 2); ctx.moveTo(13, 11); ctx.lineTo(18, 6); ctx.stroke();
  } else if (id === 'flint') {
    ctx.fillStyle = '#9a9aa2';
    ctx.beginPath();
    ctx.moveTo(-14, 12); ctx.lineTo(-4, -16); ctx.lineTo(12, -8); ctx.lineTo(16, 10); ctx.lineTo(2, 16);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9c9cf';
    ctx.beginPath();
    ctx.moveTo(-4, -16); ctx.lineTo(4, -12); ctx.lineTo(-2, 2); ctx.lineTo(-10, -4);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
};

// Paint the whole strip: label, slots, selected highlight, item names.
Lantern.paintStrip = function (ctx) {
  var s = Lantern.state;
  var box = Lantern.stripBox();
  ctx.save();
  ctx.fillStyle = 'rgba(12,10,18,0.92)';
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(box.x, box.y, box.w, 2);
  ctx.fillStyle = '#d8c9a0';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('SATCHEL', 24, box.y + 36);
  ctx.fillStyle = '#8a7f66';
  ctx.font = '14px Georgia, serif';
  ctx.fillText(s.selected ? 'Holding: ' + Lantern.ITEMS[s.selected].name + ' — click a hotspot to use it' : 'Click an object to hold it, then click where to use it.', 150, box.y + 36);
  for (var i = 0; i < s.inventory.length; i++) {
    var b = Lantern.slotBox(i);
    var id = s.inventory[i];
    ctx.fillStyle = s.selected === id ? '#3a2f1a' : '#1d1826';
    Lantern.Art.roundRect(ctx, b.x, b.y, b.w, b.h, 8);
    ctx.fill();
    ctx.strokeStyle = s.selected === id ? '#ffd23c' : '#5c5140';
    ctx.lineWidth = s.selected === id ? 3 : 1.5;
    Lantern.Art.roundRect(ctx, b.x, b.y, b.w, b.h, 8);
    ctx.stroke();
    Lantern.paintItemIcon(ctx, id, b.x + b.w / 2, b.y + b.h / 2);
  }
  // Scene title, right side.
  ctx.fillStyle = '#8a7f66';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(Lantern.scenes[s.scene].title, 1256, box.y + 36);
  ctx.restore();
};
