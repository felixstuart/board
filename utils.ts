import { getSession } from "@auth0/nextjs-auth0";
import { PrismaClient } from "@prisma/client";
import { ModelArg } from "@prisma/client/runtime/library";

export const prisma = new PrismaClient();

import { cache } from "react";

export const getProfile = cache(async (id: string) => {
  const profile = await prisma.profile.findUnique({
    where: { cognitoId: id },
  });
  return profile;
});

export const getRecentPosts = cache(async (org_id: string) => {
  const restrictedPrisma = withOrganization(prisma, org_id);
  const recentPosts = await restrictedPrisma.post.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      profile: true,
      likedBy: true,
    },
  });
  return recentPosts;
});

// Returns posts from profiles the user follows, or null if they follow nobody.
export const getFollowedPosts = cache(async (profileId: string, org_id: string) => {
  const follows = await prisma.follower.findMany({
    where: { follower_id: profileId },
    select: { leader_id: true },
  });
  if (!follows.length) return null;
  const leaderIds = follows.map((f) => f.leader_id);
  const restrictedPrisma = withOrganization(prisma, org_id);
  return restrictedPrisma.post.findMany({
    where: { userId: { in: leaderIds } },
    orderBy: { createdAt: "desc" },
    include: { profile: true, likedBy: true },
  });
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

type OrganizationContext = {
  orgId?: string;
};

export const withOrganization = (prisma: PrismaClient, orgId: string) => {
  return prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          const modelsWithOrgId = ["Profile", "Post", "Reply"];

          if (model === "Post" && operation === "findMany") {
            return (prisma[model as keyof PrismaClient] as any).findMany({
              ...args,
              where: {
                ...args.where,
                orgId,
              },
              include: {
                ...args.include,
                likedBy: true,
              },
              orderBy: {
                createdAt: "desc",
              },
            });
          }
          if (modelsWithOrgId.includes(model)) {
            switch (operation) {
              case "findUnique":
                return (prisma[model as keyof PrismaClient] as any).findFirst({
                  ...args,
                  where: {
                    ...args.where,
                    orgId,
                  },
                });
              case "upsert":
                return (prisma[model as keyof PrismaClient] as any).upsert({
                  ...args,
                  where: {
                    ...args.where,
                    orgId,
                  },
                });
              case "delete":
                return (prisma[model as keyof PrismaClient] as any).delete({
                  ...args,
                  where: {
                    ...args.where,
                    orgId,
                  },
                });
              case "update":
                return (prisma[model as keyof PrismaClient] as any).update({
                  ...args,
                  where: {
                    ...args.where,
                    orgId,
                  },
                });
              case "create":
                return (prisma[model as keyof PrismaClient] as any).create({
                  ...args,
                  data: {
                    ...args.data,
                    organization: {
                      connect: {
                        auth0Id: orgId,
                      },
                    },
                  },
                });
              case "findMany":
                return (prisma[model as keyof PrismaClient] as any).findMany({
                  ...args,
                  where: {
                    ...args.where,
                    orgId,
                  },
                });
              default:
                return query(args);
            }
          }
        },
      },
    },
  });
};


// Type for extended client
export type ExtendedPrismaClient = ReturnType<typeof withOrganization>;

// Helper function to create a context
export const createContext = (
  orgId: string
): { context: OrganizationContext } => ({
  context: { orgId },
});
