import { withMiddlewareAuthRequired } from "@auth0/nextjs-auth0/edge";
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { DEMO_COOKIE, verifyDemoToken } from "@/lib/demo-token";

const DEMO_MODE = process.env.DEMO_MODE === "true";
const auth0Middleware = DEMO_MODE ? null : withMiddlewareAuthRequired();

export default async function middleware(req: NextRequest, event: NextFetchEvent) {
  if (!DEMO_MODE) return auth0Middleware!(req, event);

  // Demo mode: a valid signed sandbox cookie is the only way in.
  const claims = await verifyDemoToken(req.cookies.get(DEMO_COOKIE)?.value);
  if (claims) return NextResponse.next();
  if (req.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "not_authenticated" }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/", req.url));
}

export const config = {
  matcher: ["/app/:path*", "/api/profile/:userid*"],
};
