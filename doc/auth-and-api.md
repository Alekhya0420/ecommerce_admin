# Authentication and API contract

Only administrators can enter the panel. The server gateway verifies the current backend profile and its role before forwarding any catalog request. Backend category management already requires admin; product create/edit/delete already requires admin. Public users can still read products through the backend, as required by the storefront. There is no staff API in the current backend, so no staff screens are included.

The backend profile response now includes the database role. The gateway uses that trusted response rather than decoding unverified JWT claims. It accepts only auth, category and product endpoints; no arbitrary upstream URLs are accepted.

Access and refresh tokens are stored in HttpOnly, SameSite=Lax cookies. They are never returned to browser JavaScript or stored in localStorage. The gateway is same-origin, so browser CORS configuration is not required. Production uses Secure cookies. State-changing requests check the Origin header when present.

The sole Axios instance retries each 401 at most once. Concurrent failures share one refresh request. Refresh rotates both cookies through the backend. Refresh failure or repeated 401 clears the UI session and cached private data. Requests do not refresh login failures. Logout invalidates backend tokens and clears cookies only after successful invalidation.

Refresh coalescing applies within one browser tab. Refresh tokens rotate once on the backend; simultaneous refreshes across different tabs can force reauthentication. Cross-tab refresh coordination is not implemented.

## Initial modules

- Categories: list, name search, status filter, pagination, create, edit, status change, single and bulk deletion.
- Products: list, name/SKU/brand search, status filter, pagination, create, edit, status change, single and bulk deletion.
- Backend create endpoints always create active records; status selection appears only during editing.
- Product fields follow the existing API: name, SKU, brand, description, cost price, selling price and unit. There is no category relationship or image field in this product API.
- Category names normalize to lowercase and SKU values to uppercase on the backend.
- Prices display in INR; change currency formatting when a store currency is introduced.

## Backend integration changes

1. `showProfile` returns `role` with id, name and email.
2. Product update now correctly returns 404 when the product does not exist; the old `!productExists === null` condition never matched.

## Verification boundaries

Playwright runs against an isolated backend fixture to verify UI and gateway integration, access restrictions, token rotation and failure behavior. Backend tests verify its existing authorization and controller logic. A live MongoDB-backed end-to-end run requires a running backend and an existing administrator account.
