import { handleAuth } from "@auth0/nextjs-auth0";
import { NextResponse } from "next/server";
import { DEMO_MODE, getSession } from "@/lib/session";
import { DEMO_COOKIE } from "@/lib/demo-token";

const auth0Handler = DEMO_MODE ? null : handleAuth();

// In demo mode there is no Auth0: /me serves the sandbox persona to useUser(),
// /logout leaves the sandbox, and login/callback just go back to the landing page.
async function demoAuth(req, context) {
  const { auth0: route } = await context.params;

  if (route === "me") {
    const session = await getSession(req, new NextResponse());
    if (!session?.user) return new NextResponse(null, { status: 204 });
    return NextResponse.json(session.user);
  }

  const response = NextResponse.redirect(new URL("/", req.url));
  if (route === "logout") response.cookies.delete(DEMO_COOKIE);
  return response;
}

export const GET = (req, context) =>
  DEMO_MODE ? demoAuth(req, context) : auth0Handler(req, context);
