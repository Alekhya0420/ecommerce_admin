import CategoryEditPage from "@/module/category/page/categoryeditpage";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CategoryEditPage id={id} />;
}
