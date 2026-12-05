import { getSession } from "@/lib/session";
import { PrismaClient } from "@prisma/client";
import { ModelArg } from "@prisma/client/runtime/library";

// Reuse one client across dev hot reloads; otherwise every reload opens a new
// connection pool and Postgres eventually refuses connections.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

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
  // Every query on these models is forced into the caller's organization.
  // Models without an orgId column (Follower, Hashtag, Organization, Media)
  // pass through untouched.
  const modelsWithOrgId = ["Profile", "Post", "Reply"];

  return prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          if (!modelsWithOrgId.includes(model)) return query(args);

          const base = prisma[
            (model.charAt(0).toLowerCase() + model.slice(1)) as keyof PrismaClient
          ] as any;
          const a = (args ?? {}) as any;
          const scopedWhere = { ...a.where, orgId };
          const connectOrg = { organization: { connect: { auth0Id: orgId } } };

          switch (operation) {
            case "findMany":
              if (model === "Post") {
                return base.findMany({
                  ...a,
                  where: scopedWhere,
                  include: { ...a.include, likedBy: true },
                  orderBy: { createdAt: "desc" },
                });
              }
              return query({ ...a, where: scopedWhere });
            // A unique lookup can't filter on orgId directly, so run it as findFirst.
            case "findUnique":
              return base.findFirst({ ...a, where: scopedWhere });
            case "findUniqueOrThrow":
              return base.findFirstOrThrow({ ...a, where: scopedWhere });
            case "findFirst":
            case "findFirstOrThrow":
            case "count":
            case "aggregate":
            case "groupBy":
            case "update":
            case "updateMany":
            case "delete":
            case "deleteMany":
              return query({ ...a, where: scopedWhere });
            case "upsert":
              return query({
                ...a,
                where: scopedWhere,
                create: { ...a.create, ...connectOrg },
              });
            case "create":
              return query({ ...a, data: { ...a.data, ...connectOrg } });
            case "createMany":
              return query({
                ...a,
                data: (Array.isArray(a.data) ? a.data : [a.data]).map(
                  (d: any) => ({ ...d, orgId })
                ),
              });
            default:
              return query(args);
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
