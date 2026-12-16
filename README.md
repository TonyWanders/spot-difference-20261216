# Lantern Row: Spot the Shifts

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/TonyWanders/spot-difference-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/TonyWanders/spot-difference-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot the difference game entered in the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Two near identical pictures sit side by side. Click every spot that shifted.
Found shifts get a glowing numbered ring in both pictures, a counter and pips
track how many remain, and the clock keeps the hunt honest.

## Scenes

1. **Lantern Row** - a festival street at night, 7 shifts.
2. **Tidepool Harbour** - first light over the boats, 9 shifts.
3. **Observatory Garden** - dusk among the telescopes, 11 shifts.

## How it plays

- Mouse: click a difference in either picture.
- Keyboard: arrows or WASD move the ring, Enter guesses, H spends a hint,
  P pauses, M mutes, R restarts, 1 to 3 switch scenes.
- Three paces: Calm (more time, no penalty), Classic, and Blitz (less time,
  double score).
- Combo streaks raise the score, wrong guesses cost seconds, and three
  lantern hints glow on one hidden spot each.
- All art is drawn in code on canvas and all sound is synthesized with
  WebAudio. No network, no assets, no build step.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or serve the `game/` folder with any static
file server. `main.ts` at the root hands the game and screenshots in.
