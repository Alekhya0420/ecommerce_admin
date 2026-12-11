"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Tags,
  Package,
  ShoppingBag,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/authcontext/authcontext";
import { errorMessage } from "@/api/axiosinstance/axiosinstance";
import { Button } from "@/components/ui/button";
import { routes } from "@/navigation/route";
import { cn } from "@/lib/utils";
const items = [
  { label: "Overview", path: routes.dashboard, icon: LayoutDashboard },
  { label: "Categories", path: routes.category.list, icon: Tags },
  { label: "Products", path: routes.product.list, icon: Package },
];
export function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (!loading && !user) router.replace(routes.login);
  }, [loading, user, router]);
  if (loading || !user)
    return (
      <div
        role="status"
        className="grid min-h-screen place-items-center text-muted-foreground"
      >
        Checking administrator access…
      </div>
    );
  async function signOut() {
    setLeaving(true);
    try {
      await logout();
      router.replace(routes.login);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLeaving(false);
    }
  }
  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b bg-card px-5 lg:left-64 lg:px-8">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
          <span className="text-sm text-muted-foreground">
            Workspace <span className="mx-2">/</span>{" "}
            <span className="font-medium text-foreground">Administration</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm sm:block">{user.name}</span>
          <span className="grid size-9 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {user.name.charAt(0).toUpperCase()}
          </span>
        </div>
      </header>
      {open && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r bg-card transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <Link
          href={routes.dashboard}
          className="flex h-16 items-center gap-3 border-b px-6 font-semibold"
        >
          <span className="rounded-lg bg-primary p-2 text-primary-foreground">
            <ShoppingBag className="size-5" />
          </span>
          Commerce<span className="text-xs text-muted-foreground">ADMIN</span>
        </Link>
        <p className="px-6 pb-3 pt-8 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Manage store
        </p>
        <nav aria-label="Main navigation" className="space-y-1 px-3">
          {items.map(({ label, path, icon: Icon }) => {
            const active =
              path === routes.dashboard
                ? pathname === path
                : pathname.startsWith(path);
            return (
              <Link
                key={path}
                href={path}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto border-t p-4">
          <p className="mb-3 truncate px-2 text-xs text-muted-foreground">
            {user.email}
          </p>
          <Button
            variant="ghost"
            className="w-full justify-start"
            disabled={leaving}
            onClick={signOut}
          >
            <LogOut className="size-4" />
            {leaving ? "Signing out…" : "Sign out"}
          </Button>
        </div>
      </aside>
      <main className="px-5 pb-10 pt-24 lg:ml-64 lg:px-8">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
}
