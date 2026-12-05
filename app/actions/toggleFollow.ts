"use server";

import { prisma, withOrganization } from "@/utils";
import { getSession } from "@auth0/nextjs-auth0";
import { revalidatePath } from "next/cache";

export async function toggleFollow(leaderId: string) {
  const session = await getSession();
  const user = session?.user;
  if (!user?.sub || !user?.org_id) throw new Error("Not authenticated");

  const followerProfile = await prisma.profile.findUnique({
    where: { cognitoId: user.sub },
    select: { id: true },
  });
  if (!followerProfile) throw new Error("Profile not found");

  // Only allow following someone in the same organization.
  const leader = await withOrganization(prisma, user.org_id).profile.findFirst({
    where: { id: leaderId },
    select: { id: true },
  });
  if (!leader) throw new Error("Profile not found");

  const existing = await prisma.follower.findFirst({
    where: { follower_id: followerProfile.id, leader_id: leaderId },
  });

  if (existing) {
    await prisma.follower.delete({ where: { store_id: existing.store_id } });
  } else {
    await prisma.follower.create({
      data: { follower_id: followerProfile.id, leader_id: leaderId },
    });
  }

  revalidatePath("/app");
  revalidatePath("/app/explore");
}
