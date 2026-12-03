# 🌹 Rose Garden

A little romantic digital garden with a CSS-built rose, two lilies, drifting petals, glowing fireflies, and an editable recipient name.

## Personalize it

1. Open the page.
2. Enter a name in the box at the top.
3. Press **Let it bloom**.
4. Press **Copy your garden link** to share a personalized URL.

The name is kept in the page URL as `?name=...`. No account, database, or server is needed.

## Run locally

Open `index.html` in a modern browser. There are no build tools or JavaScript packages to install. Google Fonts are loaded from Google Fonts; if offline, the page falls back to system serif and sans-serif fonts.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Pushes to `main` will run the included Pages workflow.
4. The site will be available at `https://prbcodex.github.io/Rose/` after the workflow succeeds.

## Customize the design

- `style.css` controls colors, flower styling, layout, and animation.
- `script.js` creates the petals, fireflies, and name personalization.
- `index.html` contains the page copy and layout.

The flower artwork is drawn with CSS shapes. No third-party image assets are required.