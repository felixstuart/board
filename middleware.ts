import { auth0 } from "./lib/auth0";

export default function middleware(request: NextRequest) {
  return auth0.middleware(request);
}

import { NextRequest, NextResponse } from "next/server";

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
