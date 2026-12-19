# Gurpreet Kaur — Portfolio

A responsive, single-page personal portfolio for software development, QA / software testing, product management and technical support / IT opportunities. Built with React, JavaScript, Material UI, CSS and Redux Toolkit. It is a static front-end site: there is no backend, database, paid API or server requirement.

## Run locally

1. Install Node.js (LTS) from https://nodejs.org/.
2. Open this folder in VS Code or a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed in the terminal.
5. Run `npm run build` to create the production site in `dist/`.

## Free hosting with GitHub Pages

This project uses Vite. To publish it free:

1. Create a free GitHub account at https://github.com/ if you do not already have one.
2. Create a **public** repository named `gurpreet-portfolio`.
3. Upload the contents of this project folder to that repository (not the ZIP file itself).
4. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
5. Add the workflow below as `.github/workflows/deploy.yml`, commit it, and wait for the Pages deployment to finish.
6. Your site will be available at `https://YOUR-GITHUB-USERNAME.github.io/gurpreet-portfolio/`.

### GitHub Pages workflow

```yaml
name: Deploy portfolio to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
        env:
          VITE_BASE_PATH: /gurpreet-portfolio/
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Before deploying, update `vite.config.js` (included) to use the repository base path. If you rename the repository, change the base path to match.

## Personalise before publishing

- If you want a résumé download link, add a public-safe PDF to `public/` and add a download button. Remove personal details such as date of birth from any résumé you publish publicly.
- Review the email and phone number in `src/main.jsx` before making the repository public.
- Add links to real projects when you have public demos or repositories. The current page intentionally does not invent project work or testimonials. Product management and technical support are presented as career directions and developing areas, not as claims of prior job titles or specialist experience.

## Notes

- Redux Toolkit manages the small navigation/UI state; Material UI supplies accessible components and icons.
- The site is static and can be hosted on GitHub Pages at no cost. GitHub Pages does not require a paid domain; the default `github.io` address is free.
