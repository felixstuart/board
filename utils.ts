import { getSession } from "@auth0/nextjs-auth0";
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

export const useOrganizationPrisma = async () => {
  // get the user orgid rq
  const session = await getSession();
  const user = session?.user;
  if (!user) return null;
  const orgId = user.orgId;
  return prisma.$extends({
    query: {
      $allModels: {
        async findMany(args) {
          args = { ...args, where: { orgId: orgId } };
        },
        async findUnique(args) {
          args = { ...args, where: { orgId: orgId } };
        },
        async create(args) {
          args = { ...args, data: { orgId: orgId } };
        },
        async update(args) {
          args = { ...args, where: { orgId: orgId } };
        },
        async delete(args) {
          args = { ...args, where: { orgId: orgId } };
        },
      },
    },
  });
};
