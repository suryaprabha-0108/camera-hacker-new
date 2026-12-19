# CAMERA HACKER

CAMERA HACKER is a futuristic browser-based stealth and hacking game. Move through five security environments, avoid cameras and laser grids, complete camera hacking sequences, and survive each mission before the timer expires.

## Features

- Five progressively unlocked levels
- WASD and arrow-key movement
- Camera detection and timed escape mechanics
- Level 1 camera hacking sequence
- Moving blockers, multiple cameras, and laser security
- Lives, timers, scores, and level completion records
- Pause, game-over, retry, victory, and replay screens
- Settings for music, sound effects, volume, and fullscreen
- LocalStorage progress and settings persistence
- Responsive desktop and mobile layouts
- Web Audio sound effects and ambient music

## Controls

| Key | Action |
| --- | --- |
| W / Arrow Up | Move up |
| A / Arrow Left | Move left |
| S / Arrow Down | Move down |
| D / Arrow Right | Move right |
| E | Hack a nearby camera |
| Escape | Pause or resume gameplay |

## Technologies

- HTML5
- CSS3
- JavaScript
- Web Audio API
- Browser LocalStorage
- Native HTML dialog elements

## Run with VS Code Live Server

1. Open the `camera hacker new` folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Open `index.htm`.
4. Click **Go Live** in the VS Code status bar, or right-click `index.htm` and select **Open with Live Server**.
5. Use the Live Server address shown in the browser, usually `http://127.0.0.1:5500/index.htm`.

## Run directly

Open `index.htm` in a modern browser. Live Server is recommended because it provides a reliable local HTTP environment.

## Gameplay

Complete each level to unlock the next one. Every level begins with three lives and a mission timer. Detection, laser collisions, and camera captures remove lives. Hacking near a camera requires standing within range and pressing `E`.
