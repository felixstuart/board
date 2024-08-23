"use server";

import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { NextResponse } from "next/server";

export async function createClub(
  userId: string,
  clubName: string,
  slug: string
) {
  const user = await defaultPrisma.profile.findUnique({
    where: {
      cognitoId: userId,
    },
  });
  const orgId = user!.orgId;
  // get the user via id
  const prisma = withOrganization(defaultPrisma, orgId);
  console.log(`creating club ${clubName} with slug ${slug} in org ${orgId}`);
  try {
    // Create the club
    const club = await prisma.club.create({
      //@ts-ignore
      data: {
        name: clubName,
        linkname: slug,
        heads: {
          create: {
            userId: user!.id,
          },
        },
      },
      include: {
        heads: true,
      },
    });

    const redirectUrl = `http://localhost:3000/app/clubs/create/invite/${club.id}`;

    // Return a redirect response with the absolute URL
    return redirectUrl;
  } catch (error) {
    console.error("Error creating club:", error);
    throw error;
  }
}
