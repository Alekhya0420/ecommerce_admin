"use client";
import Link from "next/link";
import { ArrowUpRight, Tags, Package, ShieldCheck } from "lucide-react";
import { useCategoryList } from "@/api/hooks/category/hooks";
import { useProductList } from "@/api/hooks/product/hooks";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/query-state";
import { routes } from "@/navigation/route";
const params = { page: 1, limit: 5, search: "", status: "" };
export default function DashboardPage() {
  const categories = useCategoryList(params);
  const products = useProductList(params);
  return (
    <>
      <PageHeading
        title="Store overview"
        description="Your catalog at a glance. Let’s keep things moving."
      />
      <div className="mb-8 grid gap-5 sm:grid-cols-2">
        {[
          {
            title: "Total categories",
            query: categories,
            icon: Tags,
            path: routes.category.list,
          },
          {
            title: "Total products",
            query: products,
            icon: Package,
            path: routes.product.list,
          },
        ].map(({ title, query, icon: Icon, path }) => (
          <Link
            href={path}
            key={title}
            className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">{title}</p>
              <Icon className="size-5 text-primary" />
            </div>
            <p className="mt-4 text-4xl font-semibold tracking-tight">
              {query.isPending
                ? "…"
                : query.isError
                  ? "—"
                  : query.data.totalData}
            </p>
            <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
              View catalog <ArrowUpRight className="size-3" />
            </p>
          </Link>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border bg-card p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recently added products</h2>
            <Button variant="ghost" asChild>
              <Link href={routes.product.list}>
                View all <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
          {products.isPending || products.isError ? (
            <QueryState
              pending={products.isPending}
              error={products.error}
              retry={() => products.refetch()}
            />
          ) : products.data.data.length ? (
            <div className="divide-y">
              {products.data.data.map((product) => (
                <Link
                  key={product._id}
                  href={routes.product.edit(product._id)}
                  className="flex items-center gap-4 py-4"
                >
                  <div className="rounded-lg bg-muted p-3">
                    <Package className="size-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {product.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {product.sku}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {product.status}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-muted-foreground">
              Your catalog starts here. Add your first product.
            </p>
          )}
        </section>
        <section className="rounded-xl border bg-card p-6">
          <ShieldCheck className="mb-5 size-8 text-primary" />
          <h2 className="text-lg font-semibold">Ready to grow</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Keep categories organized and product details current. Your catalog
            is the foundation of a great shopping experience.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Button asChild>
              <Link href={routes.product.add}>Add a product</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={routes.category.add}>Create a category</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
