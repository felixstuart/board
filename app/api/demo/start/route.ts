import { NextRequest, NextResponse } from "next/server";
import { DEMO_MODE, getSession } from "@/lib/session";
import { DEMO_COOKIE, DEMO_SESSION_SECONDS, signDemoToken } from "@/lib/demo-token";
import {
  createSandbox,
  deleteExpiredSandboxes,
  sandboxCapacityAvailable,
  sandboxExists,
} from "@/lib/demo-sandbox";

// POST only, so link prefetchers and crawlers can't create sandboxes.
export async function POST(req: NextRequest) {
  if (!DEMO_MODE) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const toApp = NextResponse.redirect(new URL("/app", req.url), 303);

  // Returning visitor whose sandbox still exists: just go back in.
  const existing = await getSession(req, new NextResponse());
  if (existing?.user?.org_id && (await sandboxExists(existing.user.org_id))) return toApp;

  // Housekeeping happens here instead of a cron job.
  await deleteExpiredSandboxes();
  if (!(await sandboxCapacityAvailable())) {
    return NextResponse.json(
      { error: "The demo is busy right now. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const claims = await createSandbox();
  toApp.cookies.set(DEMO_COOKIE, await signDemoToken(claims), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DEMO_SESSION_SECONDS,
  });
  return toApp;
}
