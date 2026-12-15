# Outersec

A browser-based 3D multiplayer survival prototype. The world is generated from a fixed seed so every client gets the same island and resource locations.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm start
```

Open http://localhost:3000. Use a current desktop browser with WebGL enabled.

## Deploy on Render

1. Create a **Web Service** connected to this repository.
2. Choose **Node** as the runtime.
3. Set the build command to `npm install`.
4. Set the start command to `npm start`.
5. Deploy. Render supplies `PORT` automatically. The optional `CLIENT_ORIGIN` environment variable can restrict Socket.IO CORS to your web app origin; leave it unset when the game is served by this same service.

The server also exposes `/health` for a simple health check.

## Controls

- **WASD** move · **Space** jump · **Mouse** look
- **E** gather a nearby bush, stone, or fallen log
- **Left mouse button** use the nearby resource / attack
- **H** open crafting · **1–3** select hotbar slot
- **Hold M** open the world map

Gather sticks and stones, craft a stone axe in the H menu, then use it to chop trees. Felled trees tip over and drop a log; logs convert to inventory after a short time. Players, movement, and harvested resources are synchronized by the server.

## Current prototype scope

The server keeps live player positions and a shared harvested-resource list in memory. Restarting or redeploying the service resets this state. Crafting and inventories are client-side in this first playable build.