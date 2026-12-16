# Whatbytes Store

A responsive product discovery storefront built for the Whatbytes Frontend Assignment. Browse a small curated collection, filter and search the catalog, open product details, and manage a locally persisted shopping bag.

## Live Demo

https://whatbytes-assignment-opal.vercel.app/

## GitHub Repository

https://github.com/nikhilsharm23/mini-ecommerce-next.js

## Features

- Responsive product catalog with a featured Smartphone card
- Category, maximum price, and text search filters synchronized to URL query parameters
- Dynamic product detail pages with quantity selector and sample reviews
- Zustand shopping bag persisted in local storage, with quantity controls and order summary
- Empty result and empty cart states
- Tailwind CSS, TypeScript, lucide-react icons, and Next.js App Router

## Tech stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS v4
- Zustand with persist middleware
- lucide-react

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build, run `npm run build`. To serve it locally, run `npm start` after the build.

## Folder structure

```text
app/                  Routes, global layout, and global styles
  cart/               Shopping bag page
  product/[id]/       Product detail route
components/           Catalog, filters, cards, header, footer, cart UI
data/products.ts      Typed mock product catalog
lib/filter-url.ts     URL query serialization helpers
store/cart.ts         Persisted Zustand cart store
```

## Deploy to Vercel

### Vercel CLI

```bash
npm install -g vercel
vercel
vercel --prod
```

### Import from GitHub

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Next.js build settings and select **Deploy**.

The product photos are loaded from Unsplash image URLs. No environment variables are required.