# Outersec — The Open Meadow

A quiet first person walking sandbox. The world is already open when the page loads; there is no title screen or menu. Click the scene to capture the mouse and look around.

## Play locally

Requires Node.js 20 or newer.

\`\`\`sh
npm start
\`\`\`

Open http://localhost:3000 in a desktop browser with WebGL enabled. Three.js is loaded from jsDelivr when the page opens. The sky uses the included 2:1 equirectangular panorama at `public/assets/open-meadow-sky.jpg`; its clouds and sun are part of the image. Terrain uses rolling hills with blended meadow, forest, dry-grass, and rock biomes. Custom GLBs are instanced after automatic size normalization; circles around trees, ferns, and stones block the player.

## Controls

| Input | Action |
| --- | --- |
| W | Move forward |
| A | Move backward |
| S | Move left |
| D | Move right |
| Space | Jump |
| Hold Ctrl | Crouch |
| Hold Shift | Run |
| Mouse | Look around |
| Esc | Release the mouse |

Walking adds a soft head bob. Running eases the camera field of view wider; crouching lowers the viewpoint.

## Deploy on Render

Create a Node web service connected to this repository. Set the build command to \`npm install\` and the start command to \`npm start\`. Render supplies the port. The \`/health\` route returns a small health response.
