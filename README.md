# Country Explorer

**Live demo:** https://asmamaw-aggg.github.io/country-explorer/
A responsive web app for browsing countries. Search by name, filter by region, and save favorites that persist between visits.

![Country Explorer screenshot](screenshot.png)

## Features

- Browse about 250 countries as cards in a responsive grid
- Search by country name
- Filter by region
- Show favorites only
- Favorites saved in the browser with `localStorage`
- Loading, error, and empty states

## Built with

- HTML5 (semantic markup, accessible form controls)
- CSS3 (Grid, Flexbox, mobile-first layout)
- Vanilla JavaScript (ES6+, `fetch`, `async/await`, DOM manipulation)

## Run locally

```bash
git clone https://github.com/asmamaw-aggg/country-explorer.git
cd country-explorer
```

Open `index.html` in your browser, or use the Live Server extension in VS Code.

## Data source

Country data comes from the open [mledoze/countries](https://github.com/mledoze/countries) dataset.

## Project structure

```
index.html   page structure
style.css    styles and responsive layout
script.js    data fetching, filtering, favorites
```