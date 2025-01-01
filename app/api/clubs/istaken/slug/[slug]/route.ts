import { prisma as defaultPrisma, prisma, withOrganization } from "@/utils";
import { NextRequest, NextResponse } from "next/server";
import { getSession, GetSession } from "@auth0/nextjs-auth0";

export const GET = async function GET(request: NextRequest, props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  var res = new NextResponse();
  const { slug } = params ?? {};

  const session = await getSession(request, res);
  const user = session?.user;
  const prisma = withOrganization(defaultPrisma, user?.org_id);

  if (!slug) {
    return NextResponse.json({ error: "Slug not found" }, { status: 400 });
  }
  // find the club
  const club = await prisma.club.findUnique({
    where: {
      linkname: slug as string,
    },
  });
  if (club) return NextResponse.json({ taken: true });
  return NextResponse.json({ taken: false });
};
