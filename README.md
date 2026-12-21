# Mix-Strike (React + TypeScript)

The Mix-Strike browser shooter, wrapped in a Vite + React + TypeScript project.

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview    # serve the production build
```
`dist/` is a static site: GitHub Pages, Netlify, Cloudflare Pages and Vercel all work (`base` is `./`).

## Structure
```
index.html                      Vite entry (body keeps the "paused" class the engine toggles)
src/main.tsx                    mounts <App/>
src/App.tsx                     renders HUD + menus, then starts the engine once
src/components/Hud.tsx          in-game overlay elements (filled by the engine)
src/components/Menu.tsx         menu container
src/components/Cards.tsx        map / mode / side option cards
src/components/RangeField.tsx   slider setting row
src/screens/*.tsx               main, multiplayer, start, settings, shop, pause, end screens
src/data/menuData.ts            typed menu content (maps, modes, sides, bot weapons, key help, credits)
src/engine/gameEngine.js        the game itself (3D scene, bots, weapons, shop, audio) - bundled build
src/engine/loadEngine.ts        starts the engine exactly once after React has rendered
src/styles/game.css             all styles
```

## Notes
- The menu/HUD markup is rendered by React but must keep its element ids, classes and `data-*` attributes: the engine finds them by id. The components are memoized and static on purpose.
- `src/engine/gameEngine.js` is the compiled game logic (Three.js bundled in) taken from the original single-file HTML version. It is not readable TypeScript source. To port it to TypeScript, the original un-bundled source is needed.

## License

Copyright (c) 2026 Shahriyor. All rights reserved. The code is published for viewing only; copying, modifying, redistributing or hosting it is not allowed without written permission. See [LICENSE](LICENSE). Third-party models below keep their own licenses.

## Credits
Weapon models: "Minecraft AK-47" and "(Minecraft) Sig P320" by jape-_-, "Minecraft - AWM" by FinnishMan, "Shotgun winchester" by Mikmi, "FREE | Uzi Pro - Minecraft" by LZ Blocks, "(Minecraft) Sniper Rifle" by jape-_-, "Minecraft Diamond Armor" by TNT3412 (iron and leather are recolors), "ICE SPIKES Minecraft" (map) by DURVESH123, "Among Us - Map \"The Skeld\"" by Pablopcb, "U.S. Soldier" by samkoque (terrorist look is a recolored adaptation). All CC BY 4.0.
Minigun model: "Bad Ass Hot Glue Gun" by Kastle (https://sketchfab.com/kastle), CC BY-NC-SA 4.0 (non-commercial, share-alike).

The original GLB files are in `contents/`; they are baked into `src/engine/gameEngine.js` (weapon slots 6 = Sniper Rifle, 7 = Minigun).
