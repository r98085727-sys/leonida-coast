# Leonida Coast — visual update

This is an updated version of the playable browser game.

## What's improved
- Reworked the player into a more rounded character with layered clothing, hair, and facial details.
- Updated pedestrian models with rounded shapes and simple face details.
- Adjusted the third-person camera to give the player more room in the view.
- Kept the existing mobile joystick, swipe camera, phone, pickup, and driving controls.

## Publish the update on GitHub
1. Download and extract this ZIP.
2. Open your `leonida-coast` repository.
3. Replace the existing `index.html`, `style.css`, and `game.js` with the files from this folder.
4. Make sure all three files are directly in the repository's main/root folder, not inside another nested folder.
5. Commit the changes to the `main` branch.
6. Wait for the GitHub Actions deployment to turn green, then refresh your game page.

## Controls
- Android: left joystick to move, swipe the right side to rotate the camera, E to enter/exit the yellow pickup, arrow button to jump, phone button to open the phone.
- PC: WASD to move, Shift to run, Space to jump, mouse drag to look, E to enter/exit, F for phone.
- While driving: use the on-screen vehicle controls or W/A/S/D.

## Notes
This remains a procedural 3D prototype, not a finished AAA game. Detailed custom 3D assets, advanced collision physics, enterable buildings, and full traffic AI are not included yet. An internet connection is needed because Three.js is loaded from jsDelivr.
