# Cube Strike (React + TypeScript)

A CS-style cube shooter, ported from a single HTML file to a Vite + React + TSX project.
Layout, graphics, gameplay and all 3D models are unchanged.

## Run

```bash
npm install
npm run dev        # development server
npm run build      # production build -> dist/
npm run preview    # serve the production build
npm run typecheck  # optional: tsc --noEmit
```

## Structure

```
index.html              page shell (title, favicon, <body class="paused">)
src/main.tsx            React entry point
src/App.tsx             HUD, menus and overlays as JSX; loads the engine once the DOM exists
src/styles/game.css     all original CSS, untouched
src/game/engine.ts      the game (Three.js scene, bots, weapons, shop, audio, input, loop)
src/game/models/        baked 3D models: soldier, ak47, p320, awm, shotgun
```

The engine drives the HUD imperatively (by element id), as in the original, so `App`
holds no React state and renders once. `three` is pinned to `0.128.0`, the same
version the original page loaded from the CDN.

## Credits (CC BY 4.0)

- "U.S. Soldier" by samkoque
- "Minecraft AK-47" and "(Minecraft) Sig P320" by jape-_- (Jasu Pellonpaa)
- "Minecraft - AWM" by FinnishMan
- "Shotgun winchester" by Mikmi (https://sketchfab.com/dmanacin)

## Controls

`1` main weapon (AK-47, shotgun or sniper), `2` pistol, `3` knife, `5 6 7` grenades, `H` medkit,
`B` shop, `R` reload, `Q` last used weapon, `G` drop the main weapon in hand, mouse wheel to switch. The full guide is in Settings.

Only one main weapon can be carried: buying another one drops the old one (with its loaded ammo)
on the ground. 
## Shotgun

Pump action, 8 shells per magazine (24 in reserve at most), 8 pellets per shot with distance falloff,
headshot bonus per pellet, pump animation, own sound, reload, shop entry ($2200, shells $150),
bot use (settings checkbox), and drop/pick-up like the other weapons.
