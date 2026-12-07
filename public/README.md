# Shopiyz Developer Docs

Developer documentation for Shopiyz.

Live site: https://dev.shopiyz.com/

## Publication

Cloudflare Artifacts `shopiyz/dev.shopiyz.com` is the production source. A push to `main` triggers the Shopiyz Cloudflare CI pipeline for the `dev-shopiyz-docs` Worker. The Worker serves the `public/` assets at [dev.shopiyz.com](https://dev.shopiyz.com/).

## Files

- `index.html` renders the Admin/Storefront welcome page.
- `admin.html` renders the Admin API documentation page at `/admin`.
- `storefront.html` renders the versioned Storefront API documentation page.
- `theme.html` links the store theme administration, Admin theme endpoints and the live Studio OpenAPI at `/theme`.
- `openapi/index.html` lists the published OpenAPI contracts and Postman collection.
- `openapi/shopiyz-api.yaml` is generated from the live Admin API registry and is the AI/integration source of truth.
- `CNAME` binds GitHub Pages to `dev.shopiyz.com`.
