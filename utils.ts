import { getSession } from "@auth0/nextjs-auth0";
import { PrismaClient } from "@prisma/client";
import { ModelArg } from "@prisma/client/runtime/library";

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

type OrganizationContext = {
  orgId?: string;
};

export const withOrganization = (
  prisma: PrismaClient,
  orgId: OrganizationId
) => {
  return prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          const modelsWithOrgId = ["Profile", "Post", "Reply", "Club"];

          if (modelsWithOrgId.includes(model)) {
            if (operation === "findUnique") {
              // For findUnique, we need to change the operation to findFirst
              // and add the orgId to the where clause
              return (prisma[model as keyof PrismaClient] as any).findFirst({
                ...args,
                where: {
                  ...args.where,
                  orgId,
                },
              });
            }
            // if the query is fetching data, we need to add the orgId to the where clause
            if (
              operation in
              ["findUnique", "findFirst", "findMany", "count", "aggregate"]
            ) {
              return (prisma[model as keyof PrismaClient] as any)[operation]({
                ...args,
                where: {
                  ...args.where,
                  orgId,
                },
              });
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
