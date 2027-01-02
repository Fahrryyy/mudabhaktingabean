import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const isProtected = request.nextUrl.pathname.startsWith("/admin") && request.nextUrl.pathname !== "/admin/login" || request.nextUrl.pathname.startsWith("/api/admin");
  if (isProtected && !user) {
    if (request.nextUrl.pathname.startsWith("/api/")) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return response;
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
