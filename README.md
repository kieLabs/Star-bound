# STARBOUND — GamerKie Edition
**Survive 40 worlds. Arm up. Fight through the breach.**

Starbound is an original browser-based 2.5D side-scrolling monster-survival game built with HTML5 Canvas, CSS and vanilla JavaScript.

## Campaign
- Exactly 40 campaign stages, each with a distinct named environment, palette, background treatment and enemy combination.
- Long scrolling stages with platforms, gaps, spikes, acid pools, crates and timed electric hazards.
- Enemies include zombies, armored turtles, giant spiders, fang-toothed monster fish, brutes, crawlers, wraiths, beetles and mutants.
- Hero weapon with projectile firing, ammunition, reload, enemy health and hit feedback.
- Collectible shards, health, enemy-clear extraction gates and campaign completion after level 40.
- Deterministic level generation: each level number always produces the same stage.

## Controls
- Desktop: A/D or Left/Right to move, Space/W/Up to jump, J/K to fire, R to reload.
- Mobile: use the on-screen directional, jump, fire and reload controls. Landscape orientation is requested when the campaign starts; some mobile browsers only allow orientation lock in fullscreen or an installed web app.
- Fullscreen and Exit controls are in the top-right corner.

## Run locally
Open `index.html` in a modern browser, or serve the folder with any static HTTP server.

## GitHub Pages
1. Create a repository and upload the contents of this folder to its root (`index.html`, `css/`, `js/`, `tests/`, etc.).
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
4. Open the published Pages URL after deployment completes.

## Blogger embed
Use an iframe in a Blogger post's HTML view. Replace the URL with your published GitHub Pages URL:

```html
<div style="width:100%;max-width:1200px;margin:auto;">
  <iframe src="https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/" title="Starbound GamerKie" allow="fullscreen; gamepad" style="width:100%;height:720px;border:0;display:block;" allowfullscreen></iframe>
</div>
```

## Tests
Run `npm test` (or `node tests/level-core.test.js`) to verify the 40 unique campaign themes, enemy combinations, long stages and deterministic generation.
