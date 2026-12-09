# Cube Strike

A CS-style cube shooter that runs entirely in the browser (Three.js, no build step).

## Project structure
```
index.html      page markup (menus, HUD containers)
css/style.css   all styles
js/game.js      all game code (maps, bots, weapons, shop, menus, audio)
```
Three.js (r128) is loaded from cdnjs in `index.html`, so an internet connection is required.

## Features
- Three maps (Dust small, Desert large, Dust II corridors), Team fight (7 rounds) and Deadly fight modes
- Terrorists vs Special Forces, side selection and side change
- Start with pistol + knife; 15-second buy shop (AK-47, sniper, ammo, medkits, frag/flash/smoke grenades)
- Minimap, Tab scoreboard, spectator mode (first person, third person, free camera)
- Loot: dead players and bots drop their weapons, grenades and medkits around the body; walk over them to pick up. Ammo stays on the body and is collected automatically if you own the matching weapon. Bots loot, heal and throw grenades too
- Spectator side option: watch the match without playing
- Bots with names, teams, crouching, weapon switching and pathfinding
- Settings (volume, auto aim, friendly fire, bot weapons, name, bot counts)
- Procedural music and sound effects (no audio files)

## Controls
`WASD` move · `Mouse` look · `LMB` shoot / throw · `RMB` aim · `Space` jump · `Shift` crouch · `1-4` weapons · `5-7` grenades · `H` medkit · `B` shop · `R` reload · `Tab` scoreboard · `Esc` pause

## Run locally
Serve the folder (the browser needs HTTP for some features):
```
python3 -m http.server
```
then open http://localhost:8000

## Deploy
Any static host works: GitHub Pages, Cloudflare Pages, Netlify or Vercel. Publish the repository root.
