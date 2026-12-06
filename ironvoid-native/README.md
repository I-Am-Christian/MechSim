# IRONVOID — native Godot prototype

This directory is independent of the existing Three.js/Electron game. Open project.godot in Godot 4.4 or a compatible later Godot 4 version, then press F6 on combat_arena.tscn or F5 to run the main mission.

## Controls
WASD move, mouse aim, Shift sprint, Space jump jets, left click Pulse cannon, right click Beam lance, V camera, Escape release mouse, click recapture, R restart.

## First milestone
Native CharacterBody3D movement and collisions, third-person/first-person camera, hitscan combat, heat and ammunition, basic hostile AI, primitive mech models, mission HUD, three hostile patrol units and extraction victory. The catalog is a data-only snapshot of legacy definitions; only two weapon archetypes are exercised in this prototype. The remainder of the campaign, research, markets, manufacturing, advanced AI, custom models, sound and Steam integration are not yet ported.

## Windows
Install matching Godot export templates using Editor > Manage Export Templates. Create build/ and use Project > Export > Windows Desktop. Or from this folder, after importing:
```
godot --headless --path . --editor --import
godot --headless --path . --script res://tests/smoke.gd
godot --headless --path . --export-release "Windows Desktop" build/IRONVOID.exe
```
Use the actual Godot executable path on Windows. The JSON catalog is explicitly included in exports. The build is not yet Steam-ready.

## Migration sequence
1. Playtest and stabilize native movement, weapon feel and collisions.
2. Port weapon archetypes, modular chassis, allied lance, dropships, pathfinding and terrain.
3. Port campaign simulation as independent deterministic data/services; test against legacy results.
4. Build hangar, galaxy, economy, factory and research screens; version native saves separately.
5. Replace placeholder models, add audio, optimize, integrate Steamworks, package demo and test.
