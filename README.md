# Dar Ravina — personal site

**Live site: https://dar-111001.github.io/dar-cv/**

An animated, single-page CV. Plain HTML, CSS and JavaScript with no build step.

## Edit the content

All text lives in `content.js`. Replace every `TODO`, then:

- put your photo in `assets/` and set `photo: "assets/your-photo.jpg"`
- put your CV PDF in `assets/` and set `cvFile: "assets/your-cv.pdf"`
- set `contact.email` so the contact form and email link work

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Deploy

`.github/workflows/pages.yml` publishes the site to GitHub Pages on every push to `main`.
One-time setup: in the repo go to **Settings → Pages** and set **Source** to **GitHub Actions**.
