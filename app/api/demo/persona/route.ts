import { NextRequest, NextResponse } from "next/server";
import { DEMO_MODE, getSession } from "@/lib/session";
import { DEMO_COOKIE, DEMO_SESSION_SECONDS, signDemoToken } from "@/lib/demo-token";
import { DemoRole, personaClaims, sandboxExists } from "@/lib/demo-sandbox";

const ROLES: DemoRole[] = ["student", "teacher", "admin"];

// Switch which seeded person the visitor is viewing their sandbox as.
export async function POST(req: NextRequest) {
  if (!DEMO_MODE) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const session = await getSession(req, new NextResponse());
  const orgId = session?.user?.org_id;
  if (!orgId || !(await sandboxExists(orgId))) {
    return NextResponse.redirect(new URL("/", req.url), 303);
  }

  const role = String((await req.formData()).get("role")) as DemoRole;
  if (!ROLES.includes(role)) return NextResponse.json({ error: "Unknown role" }, { status: 400 });

  const destination = role === "student" ? "/app" : role === "teacher" ? "/app/moderate" : "/app/management";
  const res = NextResponse.redirect(new URL(destination, req.url), 303);
  res.cookies.set(DEMO_COOKIE, await signDemoToken(await personaClaims(orgId, null, role)), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DEMO_SESSION_SECONDS,
  });
  return res;
}
