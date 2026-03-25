"use server";

import { prisma } from "@/utils";
import { revalidatePath } from "next/cache";

export async function updateProfile(
  cognitoId: string,
  data: {
    username?: string;
    profileImageUrl?: string;
    backgroundImageUrl?: string;
  }
) {
  await prisma.profile.update({
    where: { cognitoId },
    data,
  });
  revalidatePath("/app/[handle]", "page");
}
