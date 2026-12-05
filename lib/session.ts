// One place to ask "who is signed in?". With DEMO_MODE=true the session comes
// from a signed demo cookie and Auth0 is never touched; otherwise every call
// goes straight to the Auth0 SDK, exactly as before.

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";
import {
  getSession as auth0GetSession,
  withPageAuthRequired,
} from "@auth0/nextjs-auth0";
import { DEMO_COOKIE, verifyDemoToken } from "@/lib/demo-token";

export const DEMO_MODE = process.env.DEMO_MODE === "true";

export type SessionUser = {
  sub: string;
  // org_id, name, email, ... typed loosely, like the Auth0 SDK's Claims
  [claim: string]: any;
};
export type AppSession = { user: SessionUser };

async function getDemoSession(token: string | undefined): Promise<AppSession | null> {
  const claims = await verifyDemoToken(token);
  if (!claims) return null;
  const { exp: _exp, ...user } = claims;
  return { user };
}

/** Same call shapes as the Auth0 SDK: `getSession()` or `getSession(req, res)`. */
export async function getSession(
  req?: NextRequest,
  res?: NextResponse
): Promise<AppSession | null | undefined> {
  if (DEMO_MODE) {
    const token = req
      ? req.cookies.get(DEMO_COOKIE)?.value
      : (await cookies()).get(DEMO_COOKIE)?.value;
    return getDemoSession(token);
  }
  return (req && res ? auth0GetSession(req, res) : auth0GetSession()) as Promise<
    AppSession | null | undefined
  >;
}

/** Page guard: sends signed-out visitors to the demo landing page or Auth0 login. */
export function withPageAuth<P>(
  page: (props: P) => Promise<React.ReactNode>,
  options?: { returnTo?: string }
) {
  if (!DEMO_MODE) {
    return withPageAuthRequired(page as any, options) as unknown as (props: P) => Promise<React.ReactNode>;
  }
  return async (props: P) => {
    const session = await getSession();
    if (!session?.user) redirect("/");
    return page(props);
  };
}

/** API guard: 401 for signed-out callers, in both modes. */
export function withApiAuth<C>(
  handler: (req: NextRequest, context: C) => Promise<Response>
) {
  return async (req: NextRequest, context: C) => {
    const session = await getSession(req, new NextResponse());
    if (!session?.user) {
      return NextResponse.json({ error: "not_authenticated" }, { status: 401 });
    }
    return handler(req, context);
  };
}
