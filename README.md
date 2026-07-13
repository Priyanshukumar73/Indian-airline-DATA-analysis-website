# Indian Airlines — Data Analysis Portfolio

A modern, responsive portfolio website presenting the Exploratory Data Analysis (EDA) performed in `Airline.ipynb` on the **Indian Airlines** flight-pricing dataset (300,153 rows x 12 columns).

Every KPI, table, chart, finding, and conclusion on this site is extracted directly from the notebook's own outputs and markdown cells — nothing has been invented.

## Tech Stack

- **React 19** + **Vite** — app shell and build tooling
- **Tailwind CSS** — styling, aviation-themed design tokens (navy / sky blue / gold)
- **Framer Motion** — scroll-reveal and micro-interactions
- **Recharts** — Flights-by-airline, min-price, and average-price bar charts (rebuilt from the notebook's exact aggregated numbers)
- **Lucide React** — icon set
- Two notebook figures (the booking-time line plot and the time-of-day boxplot grid) are embedded as the original exported chart images, since the underlying per-row/per-quartile values aren't available as discrete notebook output — this preserves their data with full fidelity.

## Project Structure

```
/src
  /components      Section + UI components (Navbar, Hero, KeyFindings, ...)
    /charts        Individual chart components (Recharts + custom heatmaps)
  /data            notebookData.js -- all content extracted from the notebook
  /hooks           useCountUp -- animated KPI counters
  /assets          Original notebook chart images
```

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> /dist
npm run preview   # preview the production build locally
```

## Deployment

The Vite config uses relative asset paths (`base: './'`), so the production build in `/dist` works out of the box on:

- **GitHub Pages** — push `/dist` to a `gh-pages` branch (e.g. via the `gh-pages` npm package), or use the official GitHub Pages Actions workflow with `npm run build` as the build step.
- **Vercel** — import the repo; `vercel.json` is already configured (`npm run build`, output `dist`).
- **Netlify** — import the repo; `netlify.toml` is already configured (`npm run build`, publish `dist`).

## Data Source

`Indian Airlines.csv`, as loaded and analyzed in `Airline.ipynb`. See the notebook for the full analysis code.
