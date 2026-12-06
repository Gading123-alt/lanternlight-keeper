// Lanternlight — game state: one plain object, everything the game remembers.
// Scenes: cottage (Tomas, shelf, drawer, door) -> cliff (key, lighthouse door)
// -> lamp (the great lamp). The puzzle chain runs on flags, never on timers.
'use strict';

var Lantern = Lantern || {};

Lantern.newState = function () {
  return {
    scene: 'cottage',
    // Puzzle flags, in story order.
    talkedTomas: false,
    hasOil: false,
    hasKey: false,
    drawerOpen: false,
    hasFlint: false,
    oilPoured: false,
    lampLit: false,
    won: false,
    // Mira, the player character. She walks to a hotspot, then the action runs.
    mira: { x: 640, y: 560, targetX: 640, walking: false, facing: 1 },
    // Inventory: item ids in the order they were picked up.
    inventory: [],
    selected: null,
    // Dialogue box: { speaker, lines, index } or null.
    dialogue: null,
    // One-line narration shown above the inventory strip.
    message: 'The storm is coming. Light the great lamp before night falls.',
    messageUntil: 0,
    // Hovered hotspot, for the cursor label.
    hover: null,
    // Win screen animation clock (seconds since the lamp was lit).
    winTime: 0,
    // Title card shown until the first click.
    started: false,
  };
};

Lantern.state = Lantern.newState();

// A fixed list of items, so the strip and the tooltips always agree.
Lantern.ITEMS = {
  oil:   { name: 'Oil Can',    blurb: 'Heavy with lamp oil. Smells of the sea.' },
  key:   { name: 'Brass Key',  blurb: 'Warm brass. It fits Tomas’s drawer.' },
  flint: { name: 'Flint',      blurb: 'Grey stone, sharp as a promise.' },
};

// Put an item in the bag (once) and announce it.
Lantern.giveItem = function (id) {
  var s = Lantern.state;
  if (s.inventory.indexOf(id) === -1) s.inventory.push(id);
  Lantern.say(Lantern.ITEMS[id].name + ' — added to your satchel.');
};

// Take an item out of the bag (it was used up).
Lantern.takeItem = function (id) {
  var s = Lantern.state;
  var i = s.inventory.indexOf(id);
  if (i !== -1) s.inventory.splice(i, 1);
  if (s.selected === id) s.selected = null;
};

// Narration line, shown for a few seconds.
Lantern.say = function (text) {
  var s = Lantern.state;
  s.message = text;
  s.messageUntil = performance.now() + 5200;
};

// Move Mira to a scene (used by doors and stairs).
Lantern.goToScene = function (scene, x) {
  var s = Lantern.state;
  s.scene = scene;
  s.mira.x = x;
  s.mira.targetX = x;
  s.mira.walking = false;
  s.dialogue = null;
  s.hover = null;
};

// Deterministic shot presets: the same query always paints the same frame.
// Used by the maker's screenshot script; every preset is reachable by play.
Lantern.applyShot = function (shot) {
  var s = Lantern.state;
  s.started = true;
  s.dialogue = null;
  if (shot === 'cover') {
    // Cottage: Tomas, shelf and door visible, oil + key already carried.
    s.scene = 'cottage';
    s.talkedTomas = true;
    s.hasOil = true; s.hasKey = true;
    s.inventory = ['oil', 'key'];
    s.mira.x = 560; s.mira.targetX = 560;
    Lantern.openDialogue('Tomas', [
      'The lamp is dark, Mira. The storm will be here by nightfall.',
      'Oil is on the shelf. The key hangs by the lighthouse door.',
    ]);
  } else if (shot === 'cliff') {
    s.scene = 'cliff';
    s.hasOil = true; s.hasKey = false;
    s.inventory = ['oil'];
    s.mira.x = 430; s.mira.targetX = 430;
    Lantern.say('There — the brass key, hanging by the lighthouse door.');
  } else if (shot === 'lamp') {
    s.scene = 'lamp';
    s.hasOil = true; s.hasFlint = true; s.drawerOpen = true; s.talkedTomas = true;
    s.inventory = ['oil', 'flint'];
    s.mira.x = 470; s.mira.targetX = 470;
    Lantern.say('The great lamp waits. Pour the oil, then strike the flint.');
  } else if (shot === 'win') {
    s.scene = 'lamp';
    s.lampLit = true; s.won = true; s.oilPoured = true;
    s.inventory = [];
    s.mira.x = 620; s.mira.targetX = 620;
    s.winTime = 3.5;
    Lantern.say('THE LIGHT IS LIT!');
  }
};
