"use server";
import { withApiAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { NextRequest, NextResponse } from "next/server";
import { prisma, withOrganization } from "@/utils";
import { response } from "express";

export const GET = async function GET(
  request: NextRequest,
  { params }: { params: { userid: string } }
) {
  var res = new NextResponse();
  const { userid } = params ?? {};

  if (!userid) {
    return NextResponse.json({ error: "User ID not found" }, { status: 400 });
  }
  // Only return profiles from the caller's organization.
  const session = await getSession();
  const orgId = session?.user?.org_id;
  if (!orgId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  const profile = await withOrganization(prisma, orgId).profile.findFirst({
    where: { cognitoId: userid as string },
  });
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }
  return NextResponse.json({ profile: profile });
};
