"use server";

import {
  prisma as defaultPrisma,
  withOrganization,
} from "@/utils";
import { revalidatePath } from "next/cache";

export default async function post(
  cognitoId: string,
  org_id: string,
  formData: FormData
) {
  const prisma = withOrganization(defaultPrisma, org_id);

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
  } catch (error) {
    console.error(error);
    return null;
  }
  revalidatePath('/app');
}
