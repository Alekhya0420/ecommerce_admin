import { ProductForm } from "../components/productform";
import { PageHeading } from "@/components/page-heading";
export default function ProductAddPage() {
  return (
    <>
      <PageHeading
        title="Add product"
        description="Create a new catalog entry."
      />
      <ProductForm />
    </>
  );
}
