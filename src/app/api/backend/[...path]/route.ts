import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
const allowed =
  /^(auth\/(login|logout|profile|refresh-token)|categories(?:\/(?:[a-f0-9]{24}|bulk))?|products(?:\/(?:[a-f0-9]{24}|bulk))?)$/;
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxy(request, context);
}
export const POST = GET;
export const PATCH = GET;
export const DELETE = GET;
async function proxy(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const origin = request.headers.get("origin");
  if (request.method !== "GET" && origin && origin !== request.nextUrl.origin)
    return NextResponse.json(
      { message: "Origin not allowed" },
      { status: 403 },
    );
  const path = (await context.params).path.join("/");
  if (!allowed.test(path))
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  const jar = await cookies();
  const clear = () => {
    jar.delete("admin_access");
    jar.delete("admin_refresh");
  };
  const base = (
    process.env.BACKEND_API_URL ?? "http://localhost:3000/api"
  ).replace(/\/$/, "");
  const send = async (
    target: string,
    method: string,
    token?: string,
    body?: string,
  ) =>
    fetch(`${base}/${target}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
  try {
    const login = path === "auth/login";
    const refresh = path === "auth/refresh-token";
    if (
      (login || refresh || path === "auth/logout") &&
      request.method !== "POST"
    )
      return NextResponse.json(
        { message: "Method not allowed" },
        { status: 405 },
      );
    if (path === "auth/profile" && request.method !== "GET")
      return NextResponse.json(
        { message: "Method not allowed" },
        { status: 405 },
      );
    if (login || refresh) {
      const upstream = await send(
        path,
        "POST",
        undefined,
        login
          ? await request.text()
          : JSON.stringify({ refreshToken: jar.get("admin_refresh")?.value }),
      );
      const data = await upstream.json();
      if (!upstream.ok) {
        clear();
        return NextResponse.json(data, { status: upstream.status });
      }
      const pair = login ? data.data : data;
      const profileResponse = await send(
        "auth/profile",
        "GET",
        pair.accessToken,
      );
      const profile = await profileResponse.json();
      if (!profileResponse.ok || profile.data?.role !== "admin") {
        clear();
        return NextResponse.json(
          { message: "Administrator access required" },
          { status: 403 },
        );
      }
      const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax" as const,
        path: "/",
      };
      jar.set("admin_access", pair.accessToken, {
        ...options,
        maxAge: 15 * 60,
      });
      jar.set("admin_refresh", pair.refreshToken, {
        ...options,
        maxAge: 7 * 86400,
      });
      return NextResponse.json({
        message: login ? "Signed in" : "Session refreshed",
        data: profile.data,
      });
    }
    const token = jar.get("admin_access")?.value;
    if (!token)
      return NextResponse.json(
        { message: "Authentication required" },
        { status: 401 },
      );
    const profileResponse = await send("auth/profile", "GET", token);
    const profile = await profileResponse.json();
    if (!profileResponse.ok)
      return NextResponse.json(profile, { status: profileResponse.status });
    if (profile.data?.role !== "admin") {
      clear();
      return NextResponse.json(
        { message: "Administrator access required" },
        { status: 403 },
      );
    }
    if (path === "auth/profile") return NextResponse.json(profile);
    const upstream = await send(
      path + request.nextUrl.search,
      request.method,
      token,
      ["GET", "HEAD"].includes(request.method)
        ? undefined
        : await request.text(),
    );
    const data = await upstream.json();
    if (path === "auth/logout" && upstream.ok) clear();
    return NextResponse.json(data, {
      status: upstream.status,
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { message: "Backend unavailable. Please try again." },
      { status: 502 },
    );
  }
}
