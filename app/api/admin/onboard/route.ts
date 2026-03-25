import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/utils";
import {
  createAuth0Organization,
  enableConnectionsForOrg,
} from "@/lib/auth0Management";

export async function POST(request: NextRequest) {
  const adminSecret = request.headers.get("x-admin-secret");
  if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: {
    orgName: string;
    displayName: string;
    emailDomain: string;
    brandColor: string;
    brandBrightness: string;
    logoUrl?: string;
    loginSchemes: string[];
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const {
    orgName,
    displayName,
    emailDomain,
    brandColor,
    brandBrightness,
    logoUrl,
    loginSchemes,
  } = body;

  if (!orgName || !displayName || !emailDomain || !brandColor || !brandBrightness) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Check for duplicate email domain
  const existing = await prisma.organization.findFirst({
    where: { emailDomain },
  });
  if (existing) {
    return NextResponse.json(
      { error: `An organization with domain @${emailDomain} already exists` },
      { status: 409 }
    );
  }

  // Create Auth0 organization
  const auth0Org = await createAuth0Organization(orgName, displayName);

  // Enable selected login connections
  if (loginSchemes?.length) {
    await enableConnectionsForOrg(auth0Org.id, loginSchemes);
  }

  // Create Prisma record
  const org = await prisma.organization.create({
    data: {
      name: displayName,
      auth0Id: auth0Org.id,
      emailDomain,
      brandColor,
      brandBrightness,
      logoUrl: logoUrl ?? "",
    },
  });

  return NextResponse.json(
    {
      success: true,
      auth0OrgId: auth0Org.id,
      prismaId: org.id,
      enabledConnections: loginSchemes,
    },
    { status: 201 }
  );
}
