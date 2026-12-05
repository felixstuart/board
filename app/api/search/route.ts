"use server";
import { NextResponse, type NextRequest } from "next/server";
import { withApiAuth, getSession } from "@/lib/session";
import { prisma as defaultPrisma, withOrganization } from "@/utils";

export const GET = withApiAuth(async function GET(
  request: NextRequest
) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("query");
  // limit the searching to org
  const res = new NextResponse();

  const { user } = (await getSession(request, res)) as { user: any };

  const prisma = withOrganization(defaultPrisma, user.org_id);

  if (!query) {
    return NextResponse.json({ posts: [], profiles: [] });
  }

  const posts = await prisma.post.findMany({
    where: {
      postData: {
        contains: query,
        mode: "insensitive",
      },
    },
    include: {
      profile: true,
    },
  });

  const profiles = await prisma.profile.findMany({
    where: {
      OR: [
        {
          username: {
            contains: query,
            mode: "insensitive",
          },
        },
        {
          handle: {
            // Assuming 'handle' is the correct field name
            contains: query,
            mode: "insensitive",
          },
        },
      ],
    },
  });

  return NextResponse.json({
    posts,
    profiles,
  });
});
