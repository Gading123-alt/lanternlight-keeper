// Lanternlight — screenshot presets: ?shot=cover|cliff|lamp|win paints one
// fixed state for the maker's screenshots. The same states are all reachable
// by playing; nothing here is a cheat, only a starting point for the camera.
'use strict';

var Lantern = Lantern || {};

Lantern.readShot = function () {
  var m = /[?&]shot=([a-z]+)/.exec(window.location.search || '');
  return m ? m[1] : null;
};

Lantern.bootShots = function () {
  var shot = Lantern.readShot();
  if (shot) Lantern.applyShot(shot);
};
