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
src/game/models/        baked 3D models: soldier, ak47, p320, awm
```

The engine drives the HUD imperatively (by element id), as in the original, so `App`
holds no React state and renders once. `three` is pinned to `0.128.0`, the same
version the original page loaded from the CDN.

## Credits (CC BY 4.0)

- "U.S. Soldier" by samkoque
- "Minecraft AK-47" and "(Minecraft) Sig P320" by jape-_- (Jasu Pellonpaa)
- "Minecraft - AWM" by FinnishMan
