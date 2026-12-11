import { redirect } from "next/navigation";
import { routes } from "@/navigation/route";
export default function Page() {
  redirect(routes.dashboard);
}
