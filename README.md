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

## Multiplayer
`server/` is a small Node.js WebSocket server: it keeps the rooms and passes messages on. The host's browser runs the match (bots, damage, rounds); if the host leaves, another player takes over.
```
cd server
npm install
npm start          # ws://localhost:8787, used by "npm run dev"
npm test
```
Render: New → Blueprint → choose this repository (`render.yaml` has all settings). If the address is not `mix-strike-server.onrender.com`, change it in `.env.production` and build again.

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
src/net/session.ts              connection to the room server
src/i18n/                       English and Russian texts (ru.ts: English text -> Russian text), used by the menus and the engine
src/engine/loadEngine.ts        starts the engine exactly once after React has rendered
src/styles/game.css             all styles (colors are the variables at the top)
src/assets/                     main menu picture of the characters, font of the word "Mix"
```

## Notes
- The menu/HUD markup is rendered by React but must keep its element ids, classes and `data-*` attributes: the engine finds them by id. The components are memoized and static on purpose.
- `src/engine/gameEngine.js` is the compiled game logic (Three.js bundled in) taken from the original single-file HTML version. It is not readable TypeScript source. To port it to TypeScript, the original un-bundled source is needed.

## License

Copyright (c) 2026 Shahriyor. All rights reserved. The code is published for viewing only; copying, modifying, redistributing or hosting it is not allowed without written permission. See [LICENSE](LICENSE). Third-party models below keep their own licenses.

## Credits
Weapon models: "Minecraft AK-47" and "(Minecraft) Sig P320" by jape-_-, "Minecraft - AWM" by FinnishMan, "Shotgun winchester" by Mikmi, "FREE | Uzi Pro - Minecraft" by LZ Blocks, "(Minecraft) Sniper Rifle" by jape-_-, "Minecraft Diamond Armor" by TNT3412 (iron and leather are recolors), "ICE SPIKES Minecraft" (map) by DURVESH123, "Among Us - Map \"The Skeld\"" by Pablopcb, "LOWPOLY | FPS | TDM | GAME | MAP by ResoForge" (map "TDM Arena") by Space_One, "CoverFire Firing Industry lowpoly" (map "Industry", simplified) by 00amza, "The Hallwyl Museum 1st Floor Combined" (map "Hallwyl Museum", simplified, gaps closed) by Thomas Flynn (https://sketchfab.com/3d-models/the-hallwyl-museum-1st-floor-combined-f74eefe9f1cd4a2795a689451e723ee9), "Bomb" (simplified) by ibuuuoo, "Taiwan" (map) by patrix (CC BY-SA 4.0), "minecraft katana" by DURVESH123, "KelTec RFB" by Pos_2333, "[Minecraft] Desert Eagle" by PENcraft, "Escape The Backrooms Hazmat" by taggedk (simplified; red version is a recolor), "among us" (crewmate) by fnaf fan, "U.S. Soldier" by samkoque (terrorist look is a recolored adaptation). All CC BY 4.0.
Map "Level 0": "(PSX) - Backroom" by Kasugay (https://sketchfab.com/Kasugay), Sketchfab Standard license (not Creative Commons), so the original GLB is not included in `contents/`.
Minigun model: "Bad Ass Hot Glue Gun" by Kastle (https://sketchfab.com/kastle), CC BY-NC-SA 4.0 (non-commercial, share-alike).
"Minecraft - AN-94" and "Minecraft - HL2 Colt Python" by hatt_ (https://sketchfab.com/hatt_), CC BY-NC 4.0 (non-commercial).

Font of the word "Mix": Caveat by The Caveat Project Authors, SIL Open Font License 1.1.

The original GLB files are in `contents/`; they are baked into `src/engine/gameEngine.js` (weapon slots 2 = Katana, 6 = Sniper Rifle, 7 = Minigun, 8 = AN-94, 9 = KelTec RFB, 10 = Colt Python, 11 = Desert Eagle).
