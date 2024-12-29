"use server";
import { withApiAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/utils";
import { response } from "express";

export const GET = async function GET(request: NextRequest, props: { params: Promise<{ userid: string }> }) {
  const params = await props.params;
  var res = new NextResponse();
  const { userid } = params ?? {};

  if (!userid) {
    return NextResponse.json({ error: "User ID not found" }, { status: 400 });
  }
  // find the user profile
  const profile = await prisma.profile.findUnique({
    where: {
      cognitoId: userid as string,
    },
  });
  if (profile) return NextResponse.json({ profile: profile });
};
