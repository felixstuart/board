"use server";

import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { Club, Profile } from "@prisma/client";
import { connect } from "http2";
import { permanentRedirect } from "next/navigation";

export default async function post(
  cognitoId: string,
  org_id: string,
  formData: FormData
) {
  const prisma = withOrganization(defaultPrisma, org_id);
  const clubName = formData.get("clubName") as string;
  const post = formData.get("post") as string;
  const profile = await prisma.profile.findUnique({
    where: { cognitoId },
  });
  if (clubName !== "None") {
    var club = await prisma.club.findUnique({
      where: { name: clubName },
    });
  } else {
    var club: Club | null = null;
  }
  if (!profile) return null;
  if (!post) return null;
  try {
    await prisma.post.create({
      //@ts-ignore
      //   organization link already included in withOrganization, so we don't need to include it here but ts thinks we do
      data: {
        postData: post,
        profile: {
          connect: {
            id: profile.id,
          },
        },
        club: club
          ? {
              connect: {
                id: club.id,
              },
            }
          : undefined,
      },
    });
  } catch (error) {
    console.error(error);
    return null;
  }
    // permanentRedirect("/app");
}
