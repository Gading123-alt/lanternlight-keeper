// Lanternlight — dialogue: a box at the bottom of the scene, one line at a
// time. Click (or Space) to advance. Tomas's lines live in world.js, so the
// NPC's memory and the words he speaks stay in the same place.
'use strict';

var Lantern = Lantern || {};

// Open a dialogue: speaker name + lines. The first line shows at once.
Lantern.openDialogue = function (speaker, lines) {
  Lantern.state.dialogue = { speaker: speaker, lines: lines.slice(), index: 0 };
};

// Advance one line; returns true while dialogue is still open.
Lantern.advanceDialogue = function () {
  var d = Lantern.state.dialogue;
  if (!d) return false;
  d.index++;
  if (d.index >= d.lines.length) {
    Lantern.state.dialogue = null;
    return false;
  }
  return true;
};

// The dialogue box rect (shared by input and render so clicks land on it).
Lantern.dialogueBox = function () {
  return { x: 190, y: 36, w: 900, h: 120 };
};

// Paint the dialogue box: speaker tab, the line, and a "click to continue" hint.
Lantern.paintDialogue = function (ctx) {
  var d = Lantern.state.dialogue;
  if (!d) return;
  var box = Lantern.dialogueBox();
  ctx.save();
  ctx.fillStyle = 'rgba(10,12,24,0.88)';
  Lantern.Art.roundRect(ctx, box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  Lantern.Art.roundRect(ctx, box.x, box.y, box.w, box.h, 12);
  ctx.stroke();
  // Speaker tab.
  ctx.fillStyle = '#c9a227';
  Lantern.Art.roundRect(ctx, box.x + 18, box.y - 16, 150, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#17100a';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(d.speaker.toUpperCase(), box.x + 93, box.y - 1);
  // The line, wrapped to the box.
  ctx.fillStyle = '#f2ead8';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.textAlign = 'left';
  var words = d.lines[d.index].split(' ');
  var lines = [''];
  for (var i = 0; i < words.length; i++) {
    var test = lines[lines.length - 1] + (lines[lines.length - 1] ? ' ' : '') + words[i];
    if (ctx.measureText(test).width > box.w - 60 && lines[lines.length - 1]) lines.push(words[i]);
    else lines[lines.length - 1] = test;
  }
  for (var j = 0; j < lines.length; j++) {
    ctx.fillText(lines[j], box.x + 30, box.y + 38 + j * 28);
  }
  // Continue hint.
  ctx.fillStyle = '#c9a227';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(d.index + 1 < d.lines.length ? 'click to continue ▸' : 'click to close ✕', box.x + box.w - 20, box.y + box.h - 16);
  ctx.restore();
};
