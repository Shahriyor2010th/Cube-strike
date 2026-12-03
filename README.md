# Cube Strike

A CS-style cube shooter that runs entirely in the browser (Three.js, single `index.html`, no build step).

## Features
- Two maps (Dust-style small, Desert-style large), Team fight and Deadly fight modes
- AK-47, pistol, knife and sniper; bots with names, teams, crouching and weapon switching
- Medkits, Tab scoreboard, settings (volume, auto aim, friendly fire, bot weapons, name)
- Procedural music and sound effects (no audio files)

## Controls
`WASD` move · `Mouse` look · `LMB` shoot · `RMB` aim · `Space` jump · `Shift` crouch · `1-4` weapons · `R` reload · `Tab` scoreboard · `Esc` pause

## Run locally
Open `index.html` in a modern browser (or serve the folder: `python3 -m http.server`).
Three.js is loaded from cdnjs, so an internet connection is required.

## Deploy
Any static host works: GitHub Pages, Cloudflare Pages, Netlify or Vercel. Publish the repository root.
