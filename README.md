# Leonida Coast

A browser-playable 3D open-world island prototype built with Three.js. It is designed as a first playable version that can be expanded in stages.

## Run locally
Because the game uses JavaScript modules, open it through a local web server (not by double-clicking `index.html`).

### Quick option
- Install VS Code and the Live Server extension, open this folder, then choose **Go Live**.
- Or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload the contents of this folder (keep `index.html`, `game.js`, and `style.css` at the repository root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open the published Pages URL.

## Controls
### PC
- `W A S D` — walk / move
- `Shift` — run
- `Space` — jump
- Mouse drag — rotate camera
- `E` — enter / exit the yellow pickup
- `F` — open / close phone
- In a vehicle: `W` accelerate, `S` brake/reverse, `A` / `D` steer

### Android
- Left virtual joystick — movement
- Drag the right side of the screen — camera
- `↑` — jump
- `E` — enter / exit vehicle
- Phone button — phone
- Vehicle buttons — steer, brake, gas

## Included in this first playable version
- Procedurally generated coastal island with downtown blocks, residential buildings, roads, beach, palms, park, gas stop and diner.
- Third-person player movement, running and jumping.
- Yellow classic pickup and other parked vehicles; enter/exit and drive controls.
- Ambient pedestrians.
- In-game phone with map, messages, bank, vehicles, camera and settings screens.
- Cash, starter objective, and local save data.

## Notes / next development stages
This is a playable foundation, not a finished AAA-scale game. The environment and vehicles are procedural placeholder geometry; high-detail authored models, full character animation rigs, collision physics, enterable interiors, robust traffic AI, mission chains, vehicle ownership and multiplayer would be later stages. Three.js is loaded from jsDelivr, so an internet connection is required when the game starts.
