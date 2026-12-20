# rafaelromwno.github.io

Personal portfolio of Rafael Romano: https://rafaelromwno.github.io

Vite, React 19, TypeScript, Tailwind 4, motion and cmdk. Content lives in
`portfolio/src/content/data.ts` and UI strings in `portfolio/src/i18n/dictionary.ts`.

```bash
cd portfolio
npm ci
npm run dev    # local preview
npm test       # unit tests
npm run build  # production build
```

Every push to `main` runs type-check, lint, tests and build in GitHub Actions and deploys to GitHub Pages.
