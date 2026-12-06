// Lanternlight — the world: scenes, hotspots and the puzzle chain.
// A hotspot is { id, x, y, w, h, label, look, use(itemId), onClick }.
// Clicking walks Mira to the hotspot first; the action runs when she arrives.
'use strict';

var Lantern = Lantern || {};

// --- dialogue content: Tomas remembers what Mira has done. ------------------

Lantern.tomasLines = function () {
  var s = Lantern.state;
  if (s.lampLit) return ['Tomas', ['You did it, Keeper. The light is lit — the ships will find us.']];
  if (s.hasFlint) return ['Tomas', ['Strike the flint on the lamp once the oil is in. Light it, Mira.']];
  if (s.drawerOpen) return ['Tomas', ['Take the flint, girl. The lamp waits.']];
  if (s.hasKey) return ['Tomas', ['Use the key on my drawer. The flint is inside.']];
  if (s.talkedTomas) return ['Tomas', ['The key hangs by the lighthouse door, child. The oil is on the shelf.']];
  return ['Tomas', [
    'Mira... the lamp is dark, and the storm will be here by nightfall.',
    'The flint is locked in my drawer. The key hangs by the lighthouse door, and the oil is on the shelf.',
    'Go, girl. Gull Rock is counting on you.',
  ]];
};

// --- scenes ------------------------------------------------------------------

Lantern.scenes = {
  cottage: {
    title: 'The Keeper’s Cottage — Gull Rock',
    miraY: 560,
    hotspots: [
      {
        id: 'tomas', x: 280, y: 430, w: 110, h: 140, label: 'Talk to Tomas',
        look: 'Old Tomas, keeper of this rock for forty years. His hands shake now.',
        onClick: function () {
          var s = Lantern.state;
          var pair = Lantern.tomasLines();
          Lantern.openDialogue(pair[0], pair[1]);
          s.talkedTomas = true;
        },
      },
      {
        id: 'shelf', x: 480, y: 130, w: 220, h: 100, label: 'Take the Oil Can',
        look: 'A shelf of lamp oil, rags and wicks. The can is heavy and full.',
        onClick: function () {
          var s = Lantern.state;
          if (s.hasOil) { Lantern.say('The shelf holds only rags and wicks now.'); return; }
          s.hasOil = true;
          Lantern.giveItem('oil');
        },
      },
      {
        id: 'drawer', x: 700, y: 460, w: 130, h: 100, label: 'Open the Drawer',
        look: 'Tomas’s drawer. A small brass lock guards it.',
        use: function (itemId) {
          var s = Lantern.state;
          if (itemId !== 'key') { Lantern.say('That will not open the drawer.'); return false; }
          if (s.drawerOpen) { Lantern.say('The drawer is already open.'); return true; }
          s.drawerOpen = true;
          Lantern.say('The key turns. Inside: a grey flint, sharp as a promise.');
          return true;
        },
        onClick: function () {
          var s = Lantern.state;
          if (!s.drawerOpen) { Lantern.say('Locked. The key hangs by the lighthouse door.'); return; }
          if (s.hasFlint) { Lantern.say('The drawer is empty now.'); return; }
          s.hasFlint = true;
          Lantern.giveItem('flint');
        },
      },
      {
        id: 'door', x: 1100, y: 180, w: 130, h: 380, label: 'Go to the Cliff',
        look: 'The door to the cliff. Wind rattles the latch.',
        onClick: function () {
          Lantern.say('Out into the wind. The lighthouse waits.');
          Lantern.goToScene('cliff', 200);
        },
      },
    ],
  },

  cliff: {
    title: 'The Cliff — Gull Rock',
    miraY: 560,
    hotspots: [
      {
        id: 'key', x: 905, y: 440, w: 80, h: 80, label: 'Take the Brass Key',
        look: 'The brass key, warm from the lamp-room heat, hanging by the door.',
        onClick: function () {
          var s = Lantern.state;
          if (s.hasKey) { Lantern.say('The hook is empty. You carry the key.'); return; }
          s.hasKey = true;
          Lantern.giveItem('key');
        },
      },
      {
        id: 'lighthouse', x: 980, y: 380, w: 100, h: 180, label: 'Enter the Lamp Room',
        look: 'The lighthouse door. Inside, the great lamp stands dark.',
        onClick: function () {
          Lantern.say('Up the winding stair, to the great lamp.');
          Lantern.goToScene('lamp', 620);
        },
      },
      {
        id: 'path', x: 60, y: 560, w: 220, h: 160, label: 'Back to the Cottage',
        look: 'The path winds back to the cottage, where Tomas waits by the fire.',
        onClick: function () {
          Lantern.goToScene('cottage', 1080);
        },
      },
      {
        id: 'sea', x: 300, y: 400, w: 520, h: 120, label: 'Look at the Sea',
        look: 'Two ships wait in the dark water. Without the light, they cannot find the rock.',
        onClick: function () {
          Lantern.say('Two ships wait in the dark. They need the light.');
        },
      },
    ],
  },

  lamp: {
    title: 'The Lamp Room',
    miraY: 560,
    hotspots: [
      {
        id: 'lamp', x: 540, y: 320, w: 200, h: 240, label: 'The Great Lamp',
        look: 'The great lamp: brass, glass, and a dry wick. It has not burned in weeks.',
        use: function (itemId) {
          var s = Lantern.state;
          if (s.lampLit) { Lantern.say('The lamp already burns bright.'); return true; }
          if (itemId === 'oil') {
            if (s.oilPoured) { Lantern.say('The lamp is already full of oil.'); return true; }
            s.oilPoured = true;
            Lantern.takeItem('oil');
            Lantern.say('You pour the oil in. The wick drinks it up.');
            return true;
          }
          if (itemId === 'flint') {
            if (!s.oilPoured) { Lantern.say('The wick is dry. Pour the oil first.'); return false; }
            Lantern.takeItem('flint');
            Lantern.lightLamp();
            return true;
          }
          Lantern.say('That will not help the lamp.');
          return false;
        },
        onClick: function () {
          var s = Lantern.state;
          if (s.lampLit) { Lantern.say('The light sweeps the sea. The ships are safe.'); return; }
          if (!s.oilPoured) Lantern.say('The lamp is dry. It needs oil first.');
          else Lantern.say('The oil is in. Strike the flint on the wick.');
        },
      },
      {
        id: 'window', x: 180, y: 90, w: 170, h: 160, label: 'Look Through the Window',
        look: 'Through the glass: black water, white horses, and the ships waiting.',
        onClick: function () {
          Lantern.say('The storm is almost here. Light the lamp, Mira.');
        },
      },
      {
        id: 'stairs', x: 60, y: 470, w: 170, h: 130, label: 'Go Down to the Cliff',
        look: 'The winding stair, down to the cliff and the cottage.',
        onClick: function () {
          Lantern.goToScene('cliff', 1020);
        },
      },
    ],
  },
};

// The moment the lamp catches: the win.
Lantern.lightLamp = function () {
  var s = Lantern.state;
  s.oilPoured = true;
  s.lampLit = true;
  s.won = true;
  s.winTime = 0;
  s.dialogue = null;
  Lantern.say('THE LIGHT IS LIT!');
};

// Hotspot under a point, topmost first (later hotspots win ties).
Lantern.hotspotAt = function (x, y) {
  var list = Lantern.scenes[Lantern.state.scene].hotspots;
  for (var i = list.length - 1; i >= 0; i--) {
    var h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
};
