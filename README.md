[make.fun bounty](https://make.fun/bounty/best-open-world-game-20261224-0000)

# Aurora Vale — Open World Adventure

An original open-world mini-RPG in **one single HTML file** (`index.html`, ~31 KB).
No build step, no assets, no network: open it in any desktop browser and play, fully offline.

## The quest

The Aurora Portal has gone dark. Explore a 3400×2500 open world of **five biomes** —
Sunmeadow, Whisperwood, Mirror Lake, Ember Dunes and Frostpeak — recover the
**8 Star Shards** guarded by monsters, level up, and return to the Aurora Shrine
at the centre of the world to reopen the portal.

## How to play

| Input | Action |
|---|---|
| WASD / Arrow keys | Move |
| Shift | Sprint (drains stamina) |
| Space / J / Mouse click | Sword attack (aim with mouse) |
| E | Open treasure chest |
| H | Drink potion (+45 HP) |
| P | Pause |
| M | Mute |
| R | Restart after victory / defeat |

Follow the cyan light beams and the edge-of-screen arrows to find shards, or check
the live minimap (top-right): cyan dots are shards, the white dot is the shrine.

## Game systems

- **Open world**: 5 hand-placed biomes with distinct palettes and decor
  (pines, blossom trees, cacti, ice crystals, bones, flowers), a lake that slows
  you down, paths, and ~900 procedurally scattered decorations.
- **Combat**: 4 enemy types with different AI stats — Slimes, fast Dire Wolves,
  tanky Shard Golems guarding shards, and Frost Wraiths. Enemies wander, aggro
  within range, chase, and attack on cooldown. Sword swings use an arc hit-test
  with knockback, damage numbers, particles and screen shake.
- **Progression**: XP and levels (damage and max HP grow), gold, potions,
  10 treasure chests, quest tracker toasts.
- **Day/night cycle**: 4-minute cycle; at night the world darkens and animated
  aurora bands sweep the sky — the game's signature visual.
- **Presentation**: animated title screen with aurora + starfield, HUD
  (HP / stamina / XP bars, shard counter, biome name, timer), minimap with
  viewport rectangle, off-screen objective arrows, vignette, and a tiny
  WebAudio synth for sound effects (no audio files).

## Technical outline (for source review)

- Pure HTML5 Canvas 2D + vanilla JavaScript, one `<script>` block, zero dependencies.
- **Seeded RNG** (LCG) generates decor/chests/spawns, so the world is identical
  every run — fair for judging and screenshot-stable.
- Depth-sorted rendering: decor, enemies and player are drawn in Y order for a
  2.5D feel; camera lerps smoothly and clamps to world bounds.
- Fixed entity model: `player`, `enemies[]` (type table `ENEMY_TYPES`),
  `shards[]`, `chests[]`, `particles[]`, `floaters[]`; state machine
  `title → play ⇄ pause → win / dead`.
- All art is procedural vector drawing (gradients, ellipses, polygons) — no images.
- `window.__game` exposes state for automated smoke tests (start, attack,
  shard collection, win condition verified headlessly in Node).

## Screenshots

- `screenshot-1-title.png` — title screen
- `screenshot-2-gameplay.png` — exploring Whisperwood, shard in sight, golem guardian
- `screenshot-3-night-aurora.png` — night scene, aurora bands over the shrine (see `SCREENSHOTS.md`)

Original game created for the make.fun "Make the best open world game" bounty.

![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/qin031113/aurora-vale/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/qin031113/aurora-vale/reward.svg)

Bounty: https://make.fun/bounty/best-open-world-game-20261224-0000
