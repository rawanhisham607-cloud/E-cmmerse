# FreshCart

A responsive Next.js 15 storefront using TypeScript, Tailwind CSS, Exo 2, Lucide, Redux Toolkit, Swiper and the Route E-commerce public catalog.

## Run locally

1. Install Node.js 22 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` if needed.
4. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

Use `npm run build` for a production build, `npm start` to serve it, and `npm run lint` for linting.

## Configuration

| Variable | Purpose |
| --- | --- |
| `API_BASE_URL` | Route public API base URL |
| `SITE_URL` | Public origin used in canonical URLs and the sitemap |

The catalog is fetched on the server with a ten-minute revalidation interval. Public catalog snapshots and image assets are included as a fallback when the API is unavailable. The hero photograph is from [Unsplash](https://images.unsplash.com/photo-1542838132-92c53300491e). Catalog images and data come from the [Route API](https://ecommerce.routemisr.com/).

## Architecture

Pages, catalog cards, navigation links, metadata, structured data, sitemap and footer render on the server. Feature components live in `src/app/_components`. The typed Route API service lives in `src/api/services` and catalog types in `src/api/types`.

Redux Toolkit slices manage shopping state through a per-provider store. Guest selections are restored from browser cookies. Swiper provides the home carousel, and Suspense displays skeletons while catalog sections load. The quick-view dialog is loaded on demand. The shared button uses shadcn-style variants.

Contact messages and newsletter subscriptions are validated on the server and saved to `.data` as newline-delimited JSON. This local file storage requires a writable, persistent server filesystem. A deployed service should use an appropriate persistent data store and a retention policy.

## Scope and limitations

The account screens are visual previews. Sign-in, registration, password reset, account synchronization, payment and order history are not connected to the Route API. Checkout includes a local shipping-details review and order summary. It does not place orders or collect payment. App store badges are illustrative. No Lighthouse scores have been measured.
