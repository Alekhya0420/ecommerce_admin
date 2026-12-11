"use client";
import { Button } from "@/components/ui/button";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="grid min-h-screen place-content-center gap-5 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
