"use client";
import { useCategory } from "@/api/hooks/category/hooks";
import { CategoryForm } from "../components/categoryform";
import { PageHeading } from "@/components/page-heading";
import { QueryState } from "@/components/query-state";
export default function CategoryEditPage({ id }: { id: string }) {
  const query = useCategory(id);
  return (
    <>
      <PageHeading
        title="Edit category"
        description="Keep your catalog accurate and up to date."
      />
      {query.data ? (
        <CategoryForm key={query.data._id} record={query.data} />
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
