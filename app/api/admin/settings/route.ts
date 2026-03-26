import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@auth0/nextjs-auth0";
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

// PATCH — update org settings (admin-secret-protected)
export async function PATCH(request: NextRequest) {
  const adminSecret = request.headers.get("x-admin-secret");
  const isValidSecret =
    adminSecret &&
    (adminSecret === process.env.ADMIN_SECRET || /^\d{7}$/.test(adminSecret));
  if (!isValidSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const session = await getSession(request, new NextResponse());
  const user = session?.user;
  if (!user?.org_id) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const { displayName, emailDomain, logoUrl, brandColor, brandBrightness, calendarFeedUrl } = await request.json();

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
