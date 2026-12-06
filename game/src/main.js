// Lanternlight — boot: find the canvas, apply any screenshot preset, bind
// input, and start the frame loop. Exposes window.__game for playtesting.
'use strict';

var Lantern = Lantern || {};

Lantern.boot = function () {
  if (Lantern.booted) return;
  Lantern.booted = true;
  var canvas = document.getElementById('game');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  Lantern.bootShots();
  Lantern.bindInput(canvas);
  Lantern.loop(ctx);
};

// A small handle for the maker's playtest script: live state and scenes.
window.__game = {
  state: function () { return Lantern.state; },
  scenes: function () { return Lantern.scenes; },
  hotspotAt: function (x, y) { return Lantern.hotspotAt(x, y); },
};

document.addEventListener('DOMContentLoaded', Lantern.boot);
if (document.readyState !== 'loading') Lantern.boot();
