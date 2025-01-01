import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { getSession } from "@auth0/nextjs-auth0";
import { NextRequest, NextResponse } from "next/server";

export const GET = async function GET(request: NextRequest, props: { params: Promise<{ name: string }> }) {
  const params = await props.params;
  var res = new NextResponse();
  const { name } = params ?? {};

  const session = await getSession(request, res);
  const user = session?.user;
  const prisma = withOrganization(defaultPrisma, user?.org_id);

  if (!name) {
    return NextResponse.json({ error: "Name not found" }, { status: 400 });
  }
  // find the club
  const club = await prisma.club.findUnique({
    where: {
      name: name as string,
    },
  });
  if (club) return NextResponse.json({ taken: true });
  return NextResponse.json({ taken: false });
};
