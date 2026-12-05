import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/utils";
import { DEMO_MODE } from "@/lib/session";
import { isValidAdminSecret } from "@/lib/admin-secret";
import {
  createAuth0Organization,
  enableConnectionsForOrg,
} from "@/lib/auth0Management";

export async function POST(request: NextRequest) {
  if (DEMO_MODE) {
    return NextResponse.json({ error: "Onboarding is disabled in the demo" }, { status: 403 });
  }
  if (!isValidAdminSecret(request.headers.get("x-admin-secret"))) {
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
    calendarFeedUrl?: string;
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
    calendarFeedUrl,
  } = body;

  if (!orgName || !displayName || !emailDomain || !brandColor || !brandBrightness) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Sanitize orgName to meet Auth0 requirements:
  // lowercase, alphanumeric+hyphens, no leading/trailing hyphens, min 3 chars
  const sanitizedOrgName = orgName
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");

  if (sanitizedOrgName.length < 3) {
    return NextResponse.json(
      { error: "Organization slug must be at least 3 characters (a–z, 0–9, hyphens)" },
      { status: 400 }
    );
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

  // Create Auth0 organization — requires AUTH0_MGMT_CLIENT_ID + AUTH0_MGMT_CLIENT_SECRET
  // (Machine-to-Machine app with Management API access). Gracefully skipped if not configured.
  let auth0OrgId: string = `pending-${Date.now()}`;
  let auth0Warning: string | undefined;

  const hasMgmtCreds =
    process.env.AUTH0_MGMT_CLIENT_ID && process.env.AUTH0_MGMT_CLIENT_SECRET;

  if (hasMgmtCreds) {
    try {
      const auth0Org = await createAuth0Organization(sanitizedOrgName, displayName);
      auth0OrgId = auth0Org.id;
      console.log(auth0OrgId, "Auth0 org created with slug", sanitizedOrgName);

      if (loginSchemes?.length) {
        try {
          await enableConnectionsForOrg(auth0OrgId, loginSchemes);
        } catch (e: any) {
          console.warn("Could not enable connections:", e.message);
        }
      }
    } catch (e: any) {
      // Auth0 failed — still create the DB record with a placeholder so the org is usable
      auth0Warning = `Auth0 org could not be created: ${e.message}. Set AUTH0_MGMT_CLIENT_ID and AUTH0_MGMT_CLIENT_SECRET to enable Auth0 org provisioning.`;
      console.warn(auth0Warning);
    }
  } else {
    auth0Warning =
      "AUTH0_MGMT_CLIENT_ID / AUTH0_MGMT_CLIENT_SECRET not set — Auth0 org skipped. Add a Machine-to-Machine app in your Auth0 dashboard and set these vars to enable full org provisioning.";
    console.warn(auth0Warning);
  }

  // Create Prisma record
  const org = await prisma.organization.create({
    data: {
      name: displayName,
      auth0Id: auth0OrgId,
      emailDomain,
      brandColor,
      brandBrightness,
      logoUrl: logoUrl ?? "",
      calendarFeedUrl: calendarFeedUrl ?? "",
    },
  });

  return NextResponse.json(
    {
      success: true,
      auth0OrgId,
      prismaId: org.id,
      enabledConnections: loginSchemes,
      ...(auth0Warning ? { warning: auth0Warning } : {}),
    },
    { status: 201 }
  );
}
