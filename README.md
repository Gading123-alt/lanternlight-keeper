# Lanternlight — The Keeper's Last Night

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Gading123-alt/lanternlight-keeper/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Gading123-alt/lanternlight-keeper/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A point-and-click adventure for the make.fun **Best Point-and-Click Game** bounty.

## The story

Mira, a young lighthouse keeper on Gull Rock, must light the great lamp
before the storm hits and the ships need its light. Old keeper Tomas tells
her the lamp is dark, the flint is locked in his drawer, and the brass key
hangs by the lighthouse door. Talk, search, unlock, pour, strike — and keep
the light burning.

## How to play

- **Click a hotspot** — Mira walks there, then acts. Hovering a hotspot
  shows what it does; the cursor answers back.
- **Click an object in your satchel**, then click a hotspot to use it there.
- **Click a dialogue box** (or press Space) to keep talking. Tomas remembers
  what you have already done.
- **L** looks at what is under the cursor. **Esc** puts an object down.

The puzzle chain: talk to Tomas → take the oil can → take the brass key by
the lighthouse door → unlock the drawer → take the flint → pour oil on the
great lamp → strike the flint → **THE LIGHT IS LIT!**

## Run it

```sh
node serve.ts        # serves game/ at http://localhost:8080
```

All art is painted in code (canvas, no external assets, no network).
The source is split by job under `game/src/`: `state`, `art`, `world`,
`dialogue`, `inventory`, `input`, `render`, `shots`, `main`.

## License

MIT — see [LICENSE](LICENSE).
