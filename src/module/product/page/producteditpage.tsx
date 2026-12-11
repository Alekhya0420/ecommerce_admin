"use client";
import { useProduct } from "@/api/hooks/product/hooks";
import { ProductForm } from "../components/productform";
import { PageHeading } from "@/components/page-heading";
import { QueryState } from "@/components/query-state";
export default function ProductEditPage({ id }: { id: string }) {
  const query = useProduct(id);
  return (
    <>
      <PageHeading
        title="Edit product"
        description="Keep your catalog accurate and up to date."
      />
      {query.data ? (
        <ProductForm key={query.data._id} record={query.data} />
      ) : (
        <QueryState
          pending={query.isPending}
          error={query.error}
          retry={() => query.refetch()}
        />
      )}
    </>
  );
}
