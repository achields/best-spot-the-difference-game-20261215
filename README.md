# Twinlight Atelier — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/achields/best-spot-the-difference-game-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/achields/best-spot-the-difference-game-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An entry for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

**Two pictures. One is lying.** Twinlight Atelier hangs six hand-drawn scenes
in brass frames — a lighthouse cove, a corner bakery, a picnic orchard, a
lantern night market, an astronomer's library and a coral reef. Each scene's
twin quietly disagrees with the original in 5–8 places. Click every
difference, on either panel, before the clock runs out.

## How to play

- **Mouse:** click a difference in the ORIGINAL or the TWIN panel — both count.
  Found differences get a green ring and check on both pictures, and the
  big **STILL TO FIND** counter ticks down.
- **Keyboard:** arrow keys move the magnifier ring, `Enter`/`Space` marks,
  `Tab` switches panels, `H` hint, `P` pause, `R` restart, `M` sound.
- **Wrong guesses** cost 5 seconds and 50 points. **Hints** (3 per scene)
  ring one hidden difference for 150 points.
- **Scoring:** 200 points per find plus a streak bonus, and 10 points per
  second left when a scene is cleared. Earn up to ★★★ per scene.
- Six scenes, 41 differences, rising counts and shrinking clocks. All art is
  drawn in code on canvas; all sound is synthesized with WebAudio. No network,
  no external assets.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Or serve `game/` with any static file server and open `game/index.html` in
desktop Chrome — it plays fully offline.

## Layout

- `game/index.html` + `game/style.css` — the gallery wall and HUD
- `game/src/main.js` — hunt logic, markers, hints, scoring, campaign flow
- `game/src/levels.js` — campaign order, tips, scoring rules
- `game/src/scene-*.js` — one file per painted scene (harbor, bakery, garden,
  market, observatory, reef), each with its difference list
- `game/src/art.js` — shared canvas painting primitives
- `game/src/audio.js` — WebAudio chimes, thuds and ambience
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game in a browser

## License

MIT — see [LICENSE](LICENSE).
