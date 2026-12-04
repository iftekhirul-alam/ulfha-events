import { NextResponse } from "next/server";
import { auth } from "./app/lib/auth";

export async function proxy(request) {
  const isPrefetch = Boolean(
    request.headers.get("next-router-prefetch") ||
      request.headers.get("x-middleware-prefetch") ||
      request.headers.get("purpose") === "prefetch"
  );

  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session?.user) {
    if (isPrefetch) {
      return new NextResponse(null, {
        status: 204,
        headers: { "Cache-Control": "no-store" },
      });
    }
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: [
    "/protected",
    "/protected/:path*",
    "/events/create",
    "/events/manage",
    "/events/joined",
    "/profile",
  ],
};
