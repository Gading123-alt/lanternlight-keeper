// Lanternlight — render: one frame paints the scene, Mira, the dialogue box,
// the inventory strip, the narration line and the cursor label. The win screen
// is a full overlay once the lamp is lit. Nothing here waits on the player:
// walking is fast and actions answer the moment Mira arrives.
'use strict';

var Lantern = Lantern || {};

Lantern.WALK_SPEED = 620; // px per second: a short stroll, never a wait.

// Advance Mira toward her target; run the pending action on arrival.
Lantern.stepWalk = function (dt) {
  var s = Lantern.state;
  var m = s.mira;
  var dx = m.targetX - m.x;
  if (Math.abs(dx) < 4) {
    m.x = m.targetX;
    m.walking = false;
    // Run the pending action even when Mira was already standing there.
    if (Lantern.pending) Lantern.runPending();
    return;
  }
  m.walking = true;
  var step = Lantern.WALK_SPEED * dt;
  m.x += Math.abs(dx) <= step ? dx : Math.sign(dx) * step;
  m.facing = dx > 0 ? 1 : -1;
};

Lantern.paintScene = function (ctx, s, t) {
  if (s.scene === 'cottage') Lantern.Art.paintCottage(ctx, s, t);
  else if (s.scene === 'cliff') Lantern.Art.paintCliff(ctx, s, t);
  else Lantern.Art.paintLampRoom(ctx, s, t);
  Lantern.Art.vignette(ctx);
};

Lantern.paintMessage = function (ctx) {
  var s = Lantern.state;
  if (s.dialogue) return;
  if (performance.now() > s.messageUntil && s.started) return;
  ctx.save();
  ctx.font = 'italic 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  var w = Math.min(900, ctx.measureText(s.message).width + 48);
  ctx.fillStyle = 'rgba(10,12,24,0.82)';
  Lantern.Art.roundRect(ctx, 640 - w / 2, 606, w, 34, 10);
  ctx.fill();
  ctx.fillStyle = '#f2ead8';
  ctx.fillText(s.message, 640, 624);
  ctx.restore();
};

Lantern.paintHoverLabel = function (ctx) {
  var s = Lantern.state;
  if (!s.hover || !s.hover.label || s.dialogue || s.won) return;
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  var w = ctx.measureText(s.hover.label).width + 24;
  var x = Math.max(8, Math.min(1280 - w - 8, s.hover.x - w / 2));
  var y = Math.max(8, s.hover.y - 42);
  ctx.fillStyle = 'rgba(10,12,24,0.9)';
  Lantern.Art.roundRect(ctx, x, y, w, 28, 8);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 1.5;
  Lantern.Art.roundRect(ctx, x, y, w, 28, 8);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(s.hover.label, x + w / 2, y + 15);
  ctx.restore();
};

Lantern.paintTitleCard = function (ctx) {
  var s = Lantern.state;
  if (s.started) return;
  ctx.save();
  ctx.fillStyle = 'rgba(6,8,18,0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('G U L L   R O C K', 640, 218);
  ctx.fillStyle = '#f2ead8';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('LANTERNLIGHT', 640, 290);
  ctx.fillStyle = '#d8c9a0';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('The Keeper’s Last Night', 640, 336);
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = '#e8e0cc';
  ctx.fillText('The lamp is dark. The storm is coming. Light it before night falls.', 640, 396);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— click anywhere to begin —', 640, 452);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#8a7f66';
  ctx.fillText('Click a hotspot to walk there · Click an object, then a hotspot, to use it · L looks · Esc puts an object down', 640, 500);
  ctx.restore();
};

Lantern.paintWin = function (ctx, s, t) {
  // The light sweeps the sea; the ships turn for home. Gold over the storm.
  ctx.save();
  var a = Math.min(1, s.winTime / 1.2);
  ctx.fillStyle = 'rgba(8,10,20,' + (0.55 * a) + ')';
  ctx.fillRect(0, 0, 1280, 720);
  var pulse = 0.75 + Math.sin(t * 2) * 0.25;
  Lantern.Art.glow(ctx, 640, 300, 260 * pulse, 'rgba(255,220,120,0.95)', 0.9 * a);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 72px Georgia, serif';
  ctx.fillText('THE LIGHT IS LIT!', 640, 300);
  ctx.fillStyle = '#f2ead8';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('The beam sweeps the sea. The ships turn for home.', 640, 352);
  ctx.fillText('Mira, Keeper of Gull Rock, kept her promise.', 640, 392);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— THE END · thank you for playing —', 640, 460);
  ctx.restore();
};

// One frame.
Lantern.frame = function (ctx, t, dt) {
  var s = Lantern.state;
  if (s.won) s.winTime += dt;
  Lantern.stepWalk(dt);
  Lantern.paintScene(ctx, s, t);
  if (!s.won) {
    var scene = Lantern.scenes[s.scene];
    Lantern.Art.drawMira(ctx, s.mira.x, scene.miraY, s.mira.facing, s.mira.walking, t);
    Lantern.paintDialogue(ctx);
    Lantern.paintMessage(ctx);
    Lantern.paintHoverLabel(ctx);
  }
  Lantern.paintStrip(ctx);
  if (s.won) Lantern.paintWin(ctx, s, t);
  Lantern.paintTitleCard(ctx);
};

// The loop, driven by requestAnimationFrame.
Lantern.loop = function (ctx) {
  var last = performance.now();
  var tick = function (now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    Lantern.frame(ctx, now / 1000, dt);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
