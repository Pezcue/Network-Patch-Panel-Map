# Network Patch Panel Map

Interactive patch panel and switch map built with Vue 3 and Vue Flow.

- Panels and switches render as nodes
- Each port is a Vue Flow handle
- Cables render as edges built from a link map
- Click a port to highlight its connected port(s)
- Click an edge to focus and animate that cable

## Dev

- Install: `npm install`
- Start: `npm run dev` (or `npm run dev:lan` to expose on LAN)
- Build: `npm run build` then `npm run preview` (or `preview:lan`)

## Data

Links use literal handle IDs for endpoints (e.g., `A1`, `S4p2`, `EdgeEth0`).
The app maps these strings to nodes and handle IDs one-to-one, so naming must be
consistent with the defined panel/switch/extra device port sets.

## Structure

- `src/App.vue` – data, node/edge generation, highlighting, layout
- `src/components/PanelNode.vue` – custom node rendering a grid of ports with
  left/right handles per port
- `src/main.js` – app entry

## Styling

- Active ports: border `#1C5D7D`, background `#E6EEF5`
- Empty ports: grey, dashed border
- Selected cable: thicker line, brighter color, subtle glow, animated

## LAN Access

- `npm run dev:lan` to bind `0.0.0.0` (see `vite.config.js`)
- If HMR doesn’t connect from another device, set your LAN IP in
  `server.hmr.host` and restart

## GitHub

To publish this repository:

```bash
# from project root
git init -b main
git add .
git commit -m "Initial commit: Vue Flow patch panel map"

git remote add origin https://github.com/Pezcue/Network-Patch-Panel-Map.git
# push (you may be prompted to authenticate)
git push -u origin main
```
