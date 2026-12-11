# Folder structure

```text
Admin_Ecommerce/
├── AGENTS.md                    # Persisted caveman communication preference
├── doc/                         # Documentation outside src
│   ├── tech-stack.md
│   ├── folder-structure.md
│   └── auth-and-api.md
├── tests/                       # Playwright tests and isolated backend fixture
├── src/
│   ├── api/
│   │   ├── axiosinstance/axiosinstance.ts
│   │   ├── endpoint/index.ts
│   │   └── hooks/
│   │       ├── auth/{hooks,schema,key}.ts
│   │       ├── category/{hooks,schema,key}.ts
│   │       └── product/{hooks,schema,key}.ts
│   ├── authcontext/authcontext.ts
│   ├── commonhook/
│   │   ├── tableloading.ts
│   │   └── usetablefilter.ts
│   ├── module/
│   │   ├── auth/{components,page,zod}/
│   │   ├── category/
│   │   │   ├── components/categoryform.tsx
│   │   │   ├── page/{categoryaddpage,categoryeditpage,categorylistpage}.tsx
│   │   │   └── zod/category.schema.ts
│   │   ├── product/
│   │   │   ├── components/productform.tsx
│   │   │   ├── page/{productaddpage,producteditpage,productlistpage}.tsx
│   │   │   └── zod/product.schema.ts
│   │   └── dashboard/page/dashboardpage.tsx
│   ├── app/
│   │   ├── api/backend/[...path]/route.ts
│   │   ├── main/
│   │   │   ├── auth/login/page.tsx
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx
│   │   │       ├── categories/{page.tsx,add/page.tsx,[id]/edit/page.tsx}
│   │   │       └── products/{page.tsx,add/page.tsx,[id]/edit/page.tsx}
│   │   ├── layout.tsx
│   │   ├── providers.tsx
│   │   └── globals.css
│   ├── navigation/route.ts
│   ├── components/              # Shared shell, table, form fields, dialogs
│   │   └── ui/                  # shadcn/ui components
│   └── lib/utils.ts
└── components.json
```

Page routes only compose module pages. Business requests belong in module hooks. `schema.ts` holds TypeScript interfaces; `zod/` holds runtime form schemas. Endpoint paths and navigation paths stay separate. Shared infrastructure belongs outside business modules.
