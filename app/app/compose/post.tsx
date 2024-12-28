"use server";

import {
  prisma as defaultPrisma,
  withOrganization,
  withVerboseLogging,
} from "@/utils";
import { Club, Profile } from "@prisma/client";
import { connect } from "http2";
import { permanentRedirect } from "next/navigation";

export default async function post(
  cognitoId: string,
  org_id: string,
  formData: FormData
) {
  console.log("org id", org_id);
  const prisma = withOrganization(defaultPrisma, org_id);
  const prismaWithOrgAndLogging = prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          console.log("Model:", model);
          console.log("Operation:", operation);
          console.log("Arguments:", args);

          const result = await query(args);

          console.log("Result:", result);
          return result;
        },
      },
    },
  });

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
      // @ts-expect-error
      // the organization is being added through the middleware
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
