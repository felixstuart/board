import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

import { cache } from "react";

export const getProfile = cache(async (id: string) => {
  const profile = await prisma.profile.findUnique({
    where: { cognitoId: id },
    include: { clubs: true },
  });
  return profile;
});

export const getRecentPosts = cache(async () => {
  const recentPosts = await prisma.post.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      profile: true,
      club: true,
    },
  });
  return recentPosts;
});

export function getGreeting(): String {
  var d = new Date();
  var hours = d.getHours();

  let status =
    hours < 12
      ? "Morning"
      : hours <= 18 && hours >= 12
      ? "Afternoon"
      : "Evening";
  return status;
}
