"use server";

import { prisma, withOrganization } from "@/utils";
import { getSession } from "@auth0/nextjs-auth0";
import { revalidatePath } from "next/cache";

export async function deletePost(postId: string) {
  const session = await getSession();
  const user = session?.user;
  if (!user?.org_id) throw new Error("Unauthorized");

  const orgPrisma = withOrganization(prisma, user.org_id);

  // Same gate as the moderate page: the action is callable directly, so check here too.
  const profile = await orgPrisma.profile.findUnique({
    where: { cognitoId: user.sub },
    select: { role: true },
  });
  if (!profile || (profile.role !== "admin" && profile.role !== "teacher")) {
    throw new Error("Unauthorized");
  }

  await orgPrisma.post.delete({ where: { id: postId } });
  revalidatePath("/app/moderate");
}
