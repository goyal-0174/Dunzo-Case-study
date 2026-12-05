# Dunzo - Case study

An interactive five-chapter case study exploring Dunzo's rise, challenges, and a proposed revival strategy.

## Run locally

```sh
npm ci
npm run dev
```

## Build for GitHub Pages

```sh
npm run build
```

The GitHub Actions workflow in `.github/workflows/deploy.yml` publishes the generated `dist` folder. The Vite base path is configured for the `Dunzo-Case-study` repository name.
