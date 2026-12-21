# 🏁 MARS RACERS — Open World Foundation v0.2

A serious-style 3D driving prototype built with Three.js and Vite. This is an early playable foundation, not a finished AAA game.

## Included
- 3D connected city-road grid and surrounding landscape
- Procedural buildings, trees, distant hills and industrial edge
- Original generic sports coupe placeholder
- Third-person chase camera
- Keyboard controls and Android touchscreen controls
- Speed and gear HUD, reset control
- Responsive browser layout

## Run locally
1. Install Node.js (or use a compatible online development environment).
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite.

## Build for web
- Run `npm install`
- Run `npm run build`
- Deploy the `dist` folder as a static site. For Render: build command `npm install && npm run build`; publish directory `dist`.

## Android
This version is browser-first. Android packaging with Capacitor is the next integration step:
`npm install @capacitor/core @capacitor/cli`
`npx cap init "MARS RACERS" "com.piustech.marsracers"`
`npm run build`
`npx cap add android`
`npx cap sync android`
Then open the generated Android project in Android Studio and build an APK.

## Controls
- W / Up: accelerate
- S / Down / Space: brake/reverse
- A / Left: steer left
- D / Right: steer right
- Touchscreen: on-screen steering, brake and gas

## Development roadmap
1. Vehicle physics, collision and traffic
2. Terrain expansion, countryside, highways and ports
3. Character controller and on-foot movement
4. Garage, vehicle selection and upgrades
5. Story missions, original characters and gang factions
6. Police AI, pursuit system and wanted levels
7. Audio, weather, day/night and performance optimization
8. Android packaging and testing on real devices

## Branding
PIUS TECH
