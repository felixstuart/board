"use server";

import { revalidatePath } from "next/cache";
import { prisma as defaultPrisma, withOrganization } from "@/utils";

export default async function post(
  cognitoId: string,
  orgId: string,
  formData: FormData
) {
  const prisma = withOrganization(defaultPrisma, orgId);

  const postData = formData.get("post") as string;
  const profile = await prisma.profile.findUnique({
    where: { cognitoId },
  });
  if (!profile) return null;
  if (!postData) return null;
  try {
    await prisma.post.create({
      // @ts-expect-error
      // the organization is being added through the middleware
      data: {
        postData,
        profile: {
          connect: {
            id: profile.id,
          },
        },
      },
    });
    revalidatePath('/app');
  } catch (error) {
    console.error(error);
    return null;
  }
}
