# IRONVOID Engine — Windows runtime 0.1.0

The desktop runtime packages the current campaign without changing GitHub Pages. Electron provides the standalone shell; the existing Three.js combat engine remains the game engine. This is not a native C++ rewrite.

## Run or build on Windows
Install Git and Node.js 24 LTS. Open PowerShell:
```powershell
git clone https://github.com/I-Am-Christian/MechSim.git
cd MechSim
npm install
npm run desktop
npm run dist:win
```
The release directory contains the x64 installer and portable executable. Both are unsigned development builds; Windows may warn about an unknown publisher. Do not bypass warnings for untrusted downloads.

## GitHub Actions
Open Actions > Windows desktop build > Run workflow. After a successful build, download the IRONVOID-Windows-x64 artifact ZIP. The workflow does not publish public releases or sign executables.

## Saves, assets, and offline use
The desktop game uses a stable local ironvoid://game origin and Electron's user data folder; browser saves are separate. The menu opens the data folder. Core Three.js and local assets are bundled; external optional physics, AI, graphics and texture integrations can still use internet access, with existing fallbacks. No external game page is loaded.

## Next milestones
1. Validate startup and a complete campaign mission on Windows.
2. Vendor and test optional integrations for complete offline feature parity.
3. Add a save export/import format shared with the browser.
4. Split the combat runtime into rendering, world, simulation, input and AI modules with tests.
5. Build a mission/asset editor and signed releases.
