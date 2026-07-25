# 🏔️ NorthPeak Digital

A responsive one-page agency website built for the **Digital Heroes Training Task**.

> **Live URL:** `https://rubyansh.github.io/northpeak-digital/`
>
> **Built for [Digital Heroes Training Task](https://digitalheroesco.com)**
> **Made by Rubyansh Chadha**

---

## Tech Stack

- **Framework:** Next.js 15 (static export — `output: "export"`)
- **Styling:** Tailwind CSS v4 with a custom mountain-peak theme
- **Language:** TypeScript
- **Deployment:** GitHub Pages (via `gh-pages`)

## Sections

| Section | Description |
|---|---|
| **Hero** | Full-viewport intro with headline, CTA, and social proof stats |
| **Services** | 6-card responsive grid (Strategy, UX Design, Development, SEO & Growth, Data Analytics, Content Marketing) |
| **Results** | 3 client testimonials with measurable impact metrics |
| **Pricing** | 3 tiers (Starter, Professional, Enterprise) with feature comparison |
| **Contact** | Form with full client-side validation (name, email, message) |

## Responsive Breakpoints

- **360px** — Single-column, stacked layout, compact typography
- **768px** — 2-column grids, wider readable type
- **1440px+** — Full 3-column grids, generous whitespace

## Getting Started

```bash
# Install dependencies
pnpm install

# Development server
pnpm dev

# Production build (static export to out/)
pnpm build
```

## Deploying to GitHub Pages

### Prerequisites
- A GitHub account and repository named `northpeak-digital`
- GitHub Pages enabled on the repo

### Option 1: Using deploy script
```bash
pnpm deploy
```
This builds the site and publishes the `out/` directory to the `gh-pages` branch with a `.nojekyll` file.

### Option 2: Manual
1. Build: `pnpm build`
2. Add `.nojekyll` to the `out/` directory
3. Push `out/` contents to a `gh-pages` branch
4. Configure GitHub Pages to serve from the `gh-pages` branch

### Option 3: GitHub Actions
Enable the provided GitHub Actions workflow to build and deploy automatically on every push to `main`.

## Lighthouse Scores

> **Target:** 90+ on both Performance and Accessibility

See [LIGHTHOUSE.md](./LIGHTHOUSE.md) for screenshots and detailed reports.

## Optimization Changelog

See [CHANGELOG.md](./CHANGELOG.md) for the full optimization log covering every change and its impact.

## Credits

Built for [Digital Heroes Training Task](https://digitalheroesco.com)  
Made by **Rubyansh Chadha**
