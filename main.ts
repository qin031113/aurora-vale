/**
 * Aurora Vale — Open World Adventure
 * make.fun "Make the best open world game" entry point.
 *
 * The playable game is a zero-dependency, single-file HTML5 Canvas game
 * at game/index.html (also mirrored at ./index.html for direct opening).
 * This TypeScript entry describes the game metadata and, when run in a
 * browser host that provides a DOM, mounts the game page.
 */

export const game = {
  title: "Aurora Vale — Open World Adventure",
  genre: "open-world mini-RPG",
  entry: "game/index.html",
  world: { width: 3400, height: 2500 },
  biomes: ["Sunmeadow", "Whisperwood", "Mirror Lake", "Ember Dunes", "Frostpeak"],
  objective: "Recover the 8 Star Shards and return to the Aurora Shrine to reopen the portal.",
  controls: {
    move: "WASD / Arrow keys",
    sprint: "Shift",
    attack: "Space / J / Mouse click",
    interact: "E",
    potion: "H",
    pause: "P",
    mute: "M",
    restart: "R",
  },
} as const;

export type GameMeta = typeof game;

/** Mount the game into a host page (browser only; no-op elsewhere). */
export function mount(container?: HTMLElement): void {
  if (typeof document === "undefined") return;
  const frame = document.createElement("iframe");
  frame.src = game.entry;
  frame.title = game.title;
  frame.style.cssText = "border:0;width:100%;height:100%;min-height:720px";
  (container ?? document.body).appendChild(frame);
}

export default game;
