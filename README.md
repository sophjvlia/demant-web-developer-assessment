# Demant Audio catalogue

- **Run:** `npm install`, `npm test`, then `npm run dev`.
- **Caching:** Catalogue data is static, defined in local TypeScript seeds and bundled with the app, so it does not need revalidation. Listing and detail routes render on demand to account for locale, category, page, and product URL parameters; the underlying product data remains unchanged between deployments.
- **UX improvements:**
  - Rebranded the catalogue consistently as Demant Audio.
  - Removed the listing tagline, enlarged its heading, and shortened the supporting copy for clearer hierarchy.
  - Removed filter hover movement and circular card arrows for a calmer, cleaner catalogue.
  - Moved the desktop “Back to results” link above the product name and switched its arrow to Heroicons.
  - Removed the image badge and footer tagline; the summary area appears on demand, and its button disables after success.
  - Stacked product imagery above descriptions on mobile, added Heroicons pagination arrows, and darkened generated summary text for readability.
  - These changes reduce visual clutter, keep navigation close to the product title, and make summary output clearer and intentional.
- **Screenshots:** replace the paths below with captures of the requested routes and viewport sizes.
  - Listing `/en-MY/products` at 360px: ![Product listing at 360px](./screenshots/products-list-360.png)
  - Listing `/en-MY/products` at 1280px: ![Product listing at 1280px](./screenshots/products-list-1280.png)
  - Detail `/en-MY/products/[slug]` at 360px: ![Product detail at 360px](./screenshots/product-detail-360.png)
  - Detail `/en-MY/products/[slug]` at 1280px: ![Product detail at 1280px](./screenshots/product-detail-1280.png)

- **Lighthouse mobile:** fill in measured before/after values and describe the relevant change.

  | Metric | Before | After | Change made |
  | --- | --- | --- | --- |
  | LCP | `2.5 s` | `2.5 s` | `-` |
  | CLS | `0.00` | `0.00]` | `-` |
  | TBT | `730 ms` | `290 ms` | `Added fetchPriority=high attribute to Image component & remove unused JS` |
