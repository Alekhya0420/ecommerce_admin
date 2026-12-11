import { CategoryForm } from "../components/categoryform";
import { PageHeading } from "@/components/page-heading";
export default function CategoryAddPage() {
  return (
    <>
      <PageHeading
        title="Add category"
        description="Create a new catalog entry."
      />
      <CategoryForm />
    </>
  );
}
