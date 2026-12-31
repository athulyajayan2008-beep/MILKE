# MILKE — Beauty, in its purest form.

A luxury minimalist beauty and skincare e-commerce storefront built with React, Vite, Tailwind CSS, Lucide React, and React Router. All cart, wishlist, and interactive flows run purely in the browser using `localStorage` with no backend or live payment processing required.

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Production Build

```bash
npm run build
```

Production assets are emitted to `dist/`. You can preview the built bundle locally with:

```bash
npm run preview
```

## Replacing Sample Products

All demonstration products, categories, testimonials, and pricing (in INR `₹`) live in `src/data/products.ts`. Swap entries or imported product photography there to update the entire storefront.

## GitHub Pages Deployment

This project is pre-configured for GitHub Pages using:
- Relative asset base path (`base: './'`) in `vite.config.ts`
- `HashRouter` in `src/App.tsx` for SPA route compatibility on static hosts
- Automated workflow at `.github/workflows/deploy.yml`

To deploy:
1. Push this repository to GitHub with `main` as your default branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` (or a manual **workflow_dispatch**) builds and publishes `dist/` automatically.

## Note

Product descriptions, ratings, customer testimonials, contact details, and checkout summaries are illustrative demonstration content. No real orders or payments are processed.
