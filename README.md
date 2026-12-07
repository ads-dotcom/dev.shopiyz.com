# Shopiyz Developer Docs

Developer documentation for Shopiyz.

Live site: https://dev.shopiyz.com/

## Publication

Cloudflare Artifacts `shopiyz/dev.shopiyz.com` is the production source. A push to `main` triggers the Shopiyz Cloudflare CI pipeline for the `dev-shopiyz-docs` Worker. The Worker serves the `public/` assets at [dev.shopiyz.com](https://dev.shopiyz.com/).

## Files

- `index.html` renders the Admin/Storefront welcome page.
- `admin.html` renders the Admin API documentation page at `/admin`.
- `storefront.html` renders the versioned Storefront API documentation page.
- `theme.html` links the store theme administration, Admin theme endpoints and the store-scoped Studio OpenAPI at `/theme`.
- `openapi/index.html` lists the published OpenAPI contracts and Postman collection.
- `openapi/shopiyz-api.yaml` is generated from the live Admin API registry and is the AI/integration source of truth.
- `openapi/shopiyz-storefront-api.yaml` is generated from the Storefront API registry.
- `CNAME` binds GitHub Pages to `dev.shopiyz.com`.

## Storefront documentation sync

Generate the HTML and typed OpenAPI files from the current Development `main` checkout:

```sh
SHOPIYZ_APP_REPO=/absolute/path/to/shopiyz-development node scripts/sync-storefront-api-docs.mjs
SHOPIYZ_APP_REPO=/absolute/path/to/shopiyz-development node scripts/validate-storefront-api-docs.mjs
```

The generated Storefront page uses the canonical `/storefront` route. `/` is the API choice page, `/admin` is the Admin API reference, `/theme` covers theme management and Studio, and `/openapi` presents the contracts.

Storefront OpenAPI is the exact output of the application’s `buildStorefrontOpenApi` builder, including reviewed schemas, authorization policies and all registered methods. JSON-formatted `.yaml` downloads are valid YAML 1.2. Generate the application specification before syncing, then validate portal parity against the same application checkout. Each deployed store also serves its own contract at `/api/storefront/v1/openapi.json`.

Admin documentation also uses the reviewed application schemas. Run `SHOPIYZ_APP_REPO=/absolute/path/to/shopiyz-development node scripts/sync-admin-api-docs.mjs`, then the matching `validate-admin-api-docs.mjs` command with the same environment. Generation and schema parity validation require python3 with PyYAML, as used by the application API generators.
