import { ShoppingBag, ShieldCheck } from "lucide-react";
import { LoginForm } from "../components/loginform";
export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-slate-950 p-14 text-white lg:flex">
        <div className="flex items-center gap-3 text-xl font-semibold">
          <ShoppingBag />
          Commerce<span className="text-slate-400">/ admin</span>
        </div>
        <div>
          <p className="mb-5 text-sm font-medium uppercase tracking-[.2em] text-emerald-400">
            Your catalog, in control
          </p>
          <h1 className="max-w-lg text-5xl font-semibold leading-tight tracking-tight">
            A clear view.
            <br />A better business.
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-slate-400">
            One workspace to organize categories, manage products, and keep your
            store moving.
          </p>
        </div>
        <p className="text-sm text-slate-500">
          Built for your daily operations.
        </p>
      </section>
      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShieldCheck />
          </div>
          <h2 className="text-3xl font-semibold tracking-tight">
            Welcome back
          </h2>
          <p className="mb-8 mt-3 text-sm text-muted-foreground">
            Sign in with your administrator account.
          </p>
          <LoginForm />
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Administrator access only. Contact your administrator for access.
          </p>
        </div>
      </section>
    </main>
  );
}
