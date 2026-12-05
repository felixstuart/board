"use server";

import { prisma, withOrganization } from "@/utils";
import { getSession } from "@/lib/session";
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

  // Replies have no ON DELETE CASCADE, so remove them in the same transaction.
  const orgId = user.org_id as string;
  await prisma.$transaction([
    prisma.reply.deleteMany({ where: { post_id: postId, orgId } }),
    prisma.post.delete({ where: { id: postId, orgId } }),
  ]);
  revalidatePath("/app/moderate");
}
