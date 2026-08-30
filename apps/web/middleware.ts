import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET || "gptcommand-ultra-secure-jwt-secret-token-key-2026";
const key = new TextEncoder().encode(JWT_SECRET);
const AUTH_COOKIE_NAME = "gptcommand_admin_token";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect all /admin routes except /admin/login
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      // Verify JWT token validity
      const { payload } = await jwtVerify(token, key, {
        algorithms: ["HS256"],
      });

      if (!payload || !payload.userId) {
        throw new Error("Invalid session token payload");
      }
    } catch (err) {
      // If token expired or invalid, redirect to login and clear cookie
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete(AUTH_COOKIE_NAME);
      return response;
    }
  }

  // If already logged in and visits /admin/login, redirect to /admin dashboard
  if (pathname === "/admin/login") {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    if (token) {
      try {
        await jwtVerify(token, key, { algorithms: ["HS256"] });
        return NextResponse.redirect(new URL("/admin", request.url));
      } catch (err) {
        // Continue to login if token is invalid
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
