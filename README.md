# Commerce Admin

Next.js admin application. Initial business modules: Categories and Products. Authentication and dashboard are shared foundations.

## Run

Requires Node.js 20.9+ and Yarn 1.22.

```sh
yarn install
cp .env.example .env.local
yarn dev
```

Open http://localhost:3001. Start Backend_Ecommerce separately on port 3000 with MongoDB configured. Sign in with an existing account whose database role is `admin`. Public registration creates users and cannot grant admin privileges. This application does not create a default administrator.

`BACKEND_API_URL` is server-only and defaults to `http://localhost:3000/api`. Set it to the backend's complete API base URL. Production must use HTTPS because authentication cookies are Secure.

## Checks

```sh
yarn typecheck
yarn lint
yarn format:check
yarn build
yarn test:e2e
```

Playwright uses installed Google Chrome on Linux by default. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to another Chromium executable, or run `yarn playwright install chromium` and set `PLAYWRIGHT_USE_BUNDLED_BROWSER=1`. Tests start an isolated mock backend (4400) and admin app (3101); no real database or account is used.

See doc/tech-stack.md, doc/folder-structure.md and doc/auth-and-api.md. Caveman communication preference is persisted in AGENTS.md.
# ecommerce_admin
