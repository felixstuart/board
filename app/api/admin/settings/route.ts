import { NextRequest, NextResponse } from "next/server";
import { DEMO_MODE, getSession } from "@/lib/session";
import { isValidAdminSecret } from "@/lib/admin-secret";
import { prisma } from "@/utils";

// GET — return current org settings (session-protected)
export async function GET(request: NextRequest) {
  const session = await getSession(request, new NextResponse());
  const user = session?.user;
  if (!user?.org_id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const org = await prisma.organization.findUnique({ where: { auth0Id: user.org_id } });
  if (!org) return NextResponse.json({ error: "Org not found" }, { status: 404 });

  return NextResponse.json({ org });
}

// PATCH — update org settings. Requires an org admin, plus ADMIN_SECRET outside the demo.
export async function PATCH(request: NextRequest) {
  if (!DEMO_MODE && !isValidAdminSecret(request.headers.get("x-admin-secret"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const session = await getSession(request, new NextResponse());
  const user = session?.user;
  if (!user?.org_id) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const caller = await prisma.profile.findFirst({
    where: { cognitoId: user.sub, orgId: user.org_id },
    select: { role: true },
  });
  if (caller?.role !== "admin") {
    return NextResponse.json({ error: "Admins only" }, { status: 403 });
  }

  const body = await request.json();
  const { brandColor, brandBrightness } = body;
  // In the demo only theming can change: the calendar feed is fetched server-side
  // and the name/email domain/logo would let visitors point the server elsewhere.
  const { displayName, emailDomain, logoUrl, calendarFeedUrl } = DEMO_MODE ? ({} as any) : body;
  if (
    (brandColor && !/^[a-z]{3,10}$/.test(brandColor)) ||
    (brandBrightness && !/^[1-9]00$/.test(brandBrightness))
  ) {
    return NextResponse.json({ error: "Invalid brand color" }, { status: 400 });
  }

  const org = await prisma.organization.update({
    where: { auth0Id: user.org_id },
    data: {
      ...(displayName && { name: displayName }),
      ...(emailDomain !== undefined && { emailDomain }),
      ...(logoUrl !== undefined && { logoUrl }),
      ...(brandColor && { brandColor }),
      ...(brandBrightness && { brandBrightness }),
      ...(calendarFeedUrl !== undefined && { calendarFeedUrl }),
    },
  });

  return NextResponse.json({ success: true, org });
}
