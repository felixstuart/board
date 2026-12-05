"use server";

import { getSession } from "@auth0/nextjs-auth0";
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
  // Server-action arguments come from the client: only let users edit themselves.
  const session = await getSession();
  if (!session?.user?.sub || session.user.sub !== cognitoId) {
    throw new Error("Not authorized");
  }
  const { username, profileImageUrl, backgroundImageUrl } = data;

  await prisma.profile.update({
    where: { cognitoId: session.user.sub },
    data: { username, profileImageUrl, backgroundImageUrl },
  });
  revalidatePath("/app/[handle]", "page");
}
