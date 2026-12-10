# Wrapped & Recap – Rive demos

Live: **https://kumessi1997.github.io/spotifywrappedremake/**

Interactive year-in-review stories (Spotify Wrapped / YouTube Recap style) built with [Rive](https://rive.app). Every text, number, colour, image and video is data-bound, so one animation file becomes a personal story for each user.

| Group | Demo | Path |
|---|---|---|
| Wrapped 2025 | ⚽ Football Wrapped 2025 · 📈 Trader Wrapped · 💸 Loser Wrapped | `wrapped-2025/` |
| Wrapped 2026 | ⚽ Top 5 Football · 📉 Stocks · 📍 Listening Place · ⏳ Time Machine | `wrapped-2026/`, `player.html?d=timemachine` |
| Recap | ▶ Video Recap (22 scenes) | `player.html?d=recap` |

`index.html` is the hub: a sidebar on the left, the selected demo on the right. Every demo also works on its own (`index.html#place`, `#recap`, …).

Run locally (a server is required, `file://` will not load `.riv` files):
```bash
python3 -m http.server 8770   # then open http://127.0.0.1:8770/
```
The Listening Place tilt sensor only works over https (GitHub Pages is fine).

Concept demos, not affiliated with Spotify or YouTube. Club logos, company logos and sample images belong to their owners and are used for illustration only. Stock figures are made up.
