# Technology stack

| Technology                        | Purpose                                          |
| --------------------------------- | ------------------------------------------------ |
| Next.js 16 App Router             | Routing, rendering, same-origin API gateway      |
| React 19 + TypeScript strict mode | UI and typed contracts                           |
| Tailwind CSS 4                    | Styling and theme tokens                         |
| shadcn/ui + Radix UI              | Accessible UI primitives owned in source         |
| Axios                             | One API instance and shared 401 refresh handling |
| TanStack React Query              | Queries, mutations, cache invalidation           |
| TanStack React Table              | Catalog tables and row selection                 |
| React Hook Form + Zod             | Forms and validation                             |
| Tiptap                            | Installed for future rich text features          |
| Recharts                          | Installed for future reporting charts            |
| Playwright                        | Browser and gateway integration checks           |
| ESLint + Prettier                 | Code quality and formatting                      |
| Yarn Classic                      | Dependency management and locked installs        |

Next.js is the selected framework. It provides its own build pipeline; Vite is not used. The backend accepts plain text descriptions, so initial forms use a textarea. Dashboard uses real catalog totals, with no fabricated chart data. Exact installed versions are recorded in yarn.lock.

Official setup references: https://nextjs.org/docs/app/getting-started/installation and https://ui.shadcn.com/docs/tailwind-v4.
