import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

import { cache } from "react";
export const getProfile = cache(async (id: string) => {
  const profile = await prisma.profile.findUnique({ where: { cognitoId: id } });
  return profile;
});

export const getRecentPosts = cache(async () => {
  const recentPosts = await prisma.post.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
});
