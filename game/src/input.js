// Lanternlight — input: mouse hover (the cursor says what answers back),
// clicks (walk to the hotspot, then act), and keyboard (Space advances
// dialogue, Esc puts an object down, L looks at what is under the cursor).
'use strict';

var Lantern = Lantern || {};

// The action Mira is walking toward: { hotspot, itemId } or null.
Lantern.pending = null;

Lantern.canvasPos = function (evt) {
  var rect = Lantern.canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - rect.left) * (1280 / rect.width),
    y: (evt.clientY - rect.top) * (720 / rect.height),
  };
};

// What the cursor should say at a point: a hotspot label, an item name, or ''.
Lantern.cursorLabel = function (x, y) {
  var s = Lantern.state;
  if (s.dialogue) return 'Continue';
  var slot = Lantern.slotAt(x, y);
  if (slot !== -1) {
    var id = s.inventory[slot];
    return s.selected === id ? 'Put down ' + Lantern.ITEMS[id].name : 'Hold ' + Lantern.ITEMS[id].name;
  }
  var h = Lantern.hotspotAt(x, y);
  if (!h) return '';
  if (s.selected && h.use) return 'Use ' + Lantern.ITEMS[s.selected].name + ' on ' + h.label.replace(/^(Take|Open|Talk to|Go to|Enter|Look at|Back to) /, '');
  return h.label;
};

// Send Mira walking to a hotspot; the action runs when she arrives.
Lantern.walkTo = function (hotspot, itemId) {
  var s = Lantern.state;
  var cx = hotspot.x + hotspot.w / 2;
  s.mira.targetX = Math.max(60, Math.min(1220, cx));
  s.mira.facing = s.mira.targetX >= s.mira.x ? 1 : -1;
  Lantern.pending = { hotspot: hotspot, itemId: itemId || null };
};

// Run the pending action (Mira has arrived).
Lantern.runPending = function () {
  var p = Lantern.pending;
  Lantern.pending = null;
  if (!p) return;
  var s = Lantern.state;
  if (p.itemId && p.hotspot.use) {
    if (p.hotspot.use(p.itemId)) s.selected = null;
    return;
  }
  if (p.hotspot.onClick) p.hotspot.onClick();
};

// One click on the canvas.
Lantern.onClick = function (evt) {
  var s = Lantern.state;
  if (!s.started) { s.started = true; return; }
  if (s.won) return;
  var pos = Lantern.canvasPos(evt);
  if (s.dialogue) { Lantern.advanceDialogue(); return; }
  var slot = Lantern.slotAt(pos.x, pos.y);
  if (slot !== -1) {
    var id = s.inventory[slot];
    s.selected = (s.selected === id) ? null : id;
    Lantern.say(s.selected ? Lantern.ITEMS[id].blurb : Lantern.ITEMS[id].name + ' — put down.');
    return;
  }
  var h = Lantern.hotspotAt(pos.x, pos.y);
  if (h) {
    Lantern.walkTo(h, s.selected);
    return;
  }
  // Clicked empty ground: Mira strolls there, nothing more.
  s.mira.targetX = Math.max(60, Math.min(1220, pos.x));
  s.mira.facing = s.mira.targetX >= s.mira.x ? 1 : -1;
  Lantern.pending = null;
};

Lantern.onMove = function (evt) {
  var pos = Lantern.canvasPos(evt);
  var s = Lantern.state;
  s.hover = { x: pos.x, y: pos.y, label: Lantern.cursorLabel(pos.x, pos.y) };
  Lantern.canvas.style.cursor = s.hover.label ? 'pointer' : 'default';
};

Lantern.onKey = function (evt) {
  var s = Lantern.state;
  if (evt.key === ' ' || evt.key === 'Enter') {
    if (s.dialogue) { Lantern.advanceDialogue(); evt.preventDefault(); }
  } else if (evt.key === 'Escape') {
    s.selected = null;
  } else if (evt.key === 'l' || evt.key === 'L') {
    var h = s.hover && Lantern.hotspotAt(s.hover.x, s.hover.y);
    if (h && h.look) Lantern.say(h.look);
  }
};

// Wire the canvas and keyboard up. Called once from main.js.
Lantern.bindInput = function (canvas) {
  Lantern.canvas = canvas;
  canvas.addEventListener('click', Lantern.onClick);
  canvas.addEventListener('mousemove', Lantern.onMove);
  canvas.addEventListener('mouseleave', function () { Lantern.state.hover = null; });
  window.addEventListener('keydown', Lantern.onKey);
};
