"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLogin } from "@/api/hooks/auth/hooks";
import { authKeys } from "@/api/hooks/auth/key";
import { errorMessage } from "@/api/axiosinstance/axiosinstance";
import { loginSchema, type LoginValues } from "../zod/auth.schema";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { routes } from "@/navigation/route";
export function LoginForm() {
  const [error, setError] = useState("");
  const login = useLogin();
  const router = useRouter();
  const client = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });
  async function submit(values: LoginValues) {
    setError("");
    try {
      const result = await login.mutateAsync(values);
      client.removeQueries({
        predicate: (query) => query.queryKey[0] !== "auth",
      });
      client.setQueryData(authKeys.profile, result.data);
      router.replace(routes.dashboard);
    } catch (error) {
      setError(errorMessage(error));
    }
  }
  return (
    <form className="space-y-5" onSubmit={handleSubmit(submit)} noValidate>
      <Field label="Email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="username"
          placeholder="admin@example.com"
          {...register("email")}
        />
      </Field>
      <Field label="Password" error={errors.password?.message}>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
        />
      </Field>
      {error && (
        <p
          className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive"
          role="alert"
        >
          {error}
        </p>
      )}
      <Button className="w-full" type="submit" disabled={login.isPending}>
        {login.isPending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
