"use client";
import { errorMessage } from "@/api/axiosinstance/axiosinstance";
import { Button } from "@/components/ui/button";
export function QueryState({
  pending,
  error,
  retry,
}: {
  pending: boolean;
  error?: unknown;
  retry?: () => unknown;
}) {
  return (
    <div
      role={error ? "alert" : "status"}
      className="rounded-xl border bg-card p-12 text-center text-muted-foreground"
    >
      {pending ? (
        "Loading…"
      ) : error ? (
        <>
          <p>{errorMessage(error)}</p>
          {retry && (
            <Button variant="outline" className="mt-4" onClick={() => retry()}>
              Try again
            </Button>
          )}
        </>
      ) : (
        "No records found."
      )}
    </div>
  );
}
