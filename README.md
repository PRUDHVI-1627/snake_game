# 🐍 Snake Game

A classic Snake game built with HTML, CSS and vanilla JavaScript.

**Play it here:** https://snakegame-eight-pi.vercel.app/

![Snake Game start screen](screenshot.png)

## Features

- Three modes: Beginner, Mid and Advanced
- Snake speeds up as it eats
- Score, high score and game timer
- High score and last selected mode saved in the browser
- Start screen and game over popup
- Keyboard and on-screen touch controls
- Restart button

## Controls

| Action     | Keyboard    | Touch |
|------------|-------------|-------|
| Move up    | ↑ or W      | ▲     |
| Move down  | ↓ or S      | ▼     |
| Move left  | ← or A      | ◀     |
| Move right | → or D      | ▶     |

## How to Play

1. Choose a mode and click **Start**.
2. Eat the red blocks to grow and score points.
3. Don't hit the walls or your own body.

## Modes

| Mode     | Starting delay per move | Fastest delay |
|----------|-------------------------|---------------|
| Beginner | 400 ms                  | 250 ms        |
| Mid      | 300 ms                  | 150 ms        |
| Advanced | 200 ms                  | 80 ms         |

## Run Locally

```bash
git clone https://github.com/YOUR-USERNAME/snake-game.git
```

Then open `index.html` in your browser.

## Project Structure

```
├── index.html   # Page layout
├── style.css    # Styling
├── script.js    # Game logic
└── README.md
```