// Demo sandboxes: every visitor gets a private, throwaway copy of a fictional
// school. Because all reads go through the org-scoped Prisma client, nothing a
// visitor posts is ever visible to anyone else.

import { randomBytes } from "crypto";
import { prisma } from "@/utils";
import { DEMO_SESSION_SECONDS } from "@/lib/demo-token";

export type DemoRole = "student" | "teacher" | "admin";

type Persona = { key: string; name: string; handle: string; role: DemoRole };

const PERSONAS: Persona[] = [
  { key: "maya", name: "Maya Chen", handle: "mayachen", role: "student" },
  { key: "jordan", name: "Jordan Reyes", handle: "jreyes", role: "student" },
  { key: "priya", name: "Priya Natarajan", handle: "priyan", role: "student" },
  { key: "sam", name: "Sam Okafor", handle: "samokafor", role: "student" },
  { key: "lena", name: "Lena Fischer", handle: "lenaf", role: "student" },
  { key: "theo", name: "Theo Marsh", handle: "theomarsh", role: "student" },
  { key: "alvarez", name: "Ms. Alvarez", handle: "msalvarez", role: "teacher" },
  { key: "kim", name: "Dr. Kim", handle: "drkim", role: "admin" },
];

// [author, text, hours ago, likers, replies as [author, text]]
const POSTS: [string, string, number, string[], [string, string][]][] = [
  ["alvarez", "Reminder: lab reports for the titration unit are due Friday. Office hours Thursday after school in room 214. #chemistry", 2, ["maya", "priya", "sam"], [["sam", "Is the error analysis section required for the extension?"], ["alvarez", "Yes, keep it to half a page."]]],
  ["jordan", "Robotics just got the drivetrain working. Practice match against the juniors at 4 in the gym, come watch. #robotics", 3, ["maya", "theo", "lena", "kim"], [["theo", "Bringing snacks"]]],
  ["priya", "Anyone have notes from Tuesday's history seminar? I was out for the debate tournament. #history", 5, ["lena"], [["maya", "Sending them to you after lunch"]]],
  ["kim", "Welcome back from break, everyone. The library is now open until 9pm on weekdays through finals.", 7, ["alvarez", "maya", "jordan", "priya", "sam", "lena"], []],
  ["lena", "The spring musical cast list is up on the arts board. Callbacks were rough, congrats to everyone who made it #theater", 9, ["priya", "maya"], [["jordan", "Congrats Lena!!"]]],
  ["sam", "Hot take: the new dining hall pasta bar is the best thing to happen to this school", 12, ["theo", "jordan", "maya"], [["lena", "the pesto is elite"], ["priya", "Respectfully, the soup is better"]]],
  ["maya", "Finished my first full piece for the student gallery. Watercolor is so much harder than it looks #art", 15, ["lena", "priya", "alvarez"], [["alvarez", "Beautiful work, Maya."]]],
  ["theo", "Cross country placed 3rd at regionals! Huge thanks to everyone who came out in the cold #sports", 20, ["sam", "jordan", "maya", "kim"], []],
  ["alvarez", "Science Olympiad sign-ups close Monday. We need two more people for the chemistry events. #chemistry", 26, ["priya"], [["priya", "I'm in"]]],
  ["jordan", "Study group for the calc test tomorrow at 7 in the library, second floor tables #math", 30, ["maya", "sam"], [["maya", "Saving you a seat"]]],
  ["priya", "Model UN conference packets are posted. Committee assignments go out Wednesday. #mun", 34, ["jordan", "lena"], []],
  ["kim", "Thank you to the student council for organizing the food drive. We collected over 600 cans for the community pantry.", 40, ["alvarez", "maya", "theo", "lena", "sam"], [["lena", "Let's beat it next year"]]],
  ["sam", "Jazz band is playing in the quad at lunch Friday. Requests accepted #music", 44, ["maya", "lena"], []],
];

// Maya (the persona visitors start as) follows almost everyone, so her feed is full.
const FOLLOWS: [string, string][] = [
  ["maya", "jordan"], ["maya", "priya"], ["maya", "lena"], ["maya", "alvarez"],
  ["maya", "kim"], ["maya", "sam"], ["jordan", "maya"], ["priya", "maya"],
  ["lena", "priya"], ["sam", "theo"], ["theo", "jordan"],
];

export const MAX_SANDBOXES_PER_HOUR = Number(process.env.DEMO_MAX_SANDBOXES_PER_HOUR ?? 120);
export const MAX_LIVE_SANDBOXES = Number(process.env.DEMO_MAX_LIVE_SANDBOXES ?? 1000);

function demoEmail(handle: string) {
  return `${handle}@northfield.demo`;
}

/** Deletes sandboxes older than the session lifetime, children first. */
export async function deleteExpiredSandboxes() {
  const cutoff = new Date(Date.now() - DEMO_SESSION_SECONDS * 1000);
  const expired = await prisma.organization.findMany({
    where: { isDemo: true, createdAt: { lt: cutoff } },
    select: { id: true, auth0Id: true },
  });
  if (expired.length === 0) return 0;
  const auth0Ids = expired.map((o) => o.auth0Id);

  // Like/hashtag join rows and follows cascade with their posts and profiles.
  await prisma.$transaction([
    prisma.reply.deleteMany({ where: { orgId: { in: auth0Ids } } }),
    prisma.post.deleteMany({ where: { orgId: { in: auth0Ids } } }),
    prisma.profile.deleteMany({ where: { orgId: { in: auth0Ids } } }),
    prisma.media.deleteMany({ where: { orgId: { in: expired.map((o) => o.id) } } }),
    prisma.organization.deleteMany({ where: { auth0Id: { in: auth0Ids } } }),
  ]);
  return expired.length;
}

/** Whether a new sandbox may be created right now (simple abuse cap). */
export async function sandboxCapacityAvailable() {
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
  const [lastHour, live] = await Promise.all([
    prisma.organization.count({ where: { isDemo: true, createdAt: { gte: hourAgo } } }),
    prisma.organization.count({ where: { isDemo: true } }),
  ]);
  return lastHour < MAX_SANDBOXES_PER_HOUR && live < MAX_LIVE_SANDBOXES;
}

/** Creates a seeded sandbox org and returns the claims for its student persona. */
export async function createSandbox() {
  const suffix = randomBytes(6).toString("hex");
  const orgId = `demo_${suffix}`;
  const cognitoId = (key: string) => `demo|${suffix}|${key}`;

  await prisma.organization.create({
    data: {
      name: `Northfield Academy (demo ${suffix})`,
      auth0Id: orgId,
      isDemo: true,
      brandColor: "green",
      brandBrightness: "700",
    },
  });

  const profileIds: Record<string, string> = {};
  for (const p of PERSONAS) {
    const profile = await prisma.profile.create({
      data: {
        cognitoId: cognitoId(p.key),
        username: p.name,
        handle: p.handle,
        role: p.role,
        orgId,
        profileImageUrl: `https://api.dicebear.com/9.x/micah/svg?seed=${p.key}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`,
        backgroundImageUrl: `https://picsum.photos/seed/northfield-${p.key}/800/300`,
      },
      select: { id: true },
    });
    profileIds[p.key] = profile.id;
  }

  for (const [author, text, hoursAgo, likers, replies] of POSTS) {
    const createdAt = new Date(Date.now() - hoursAgo * 60 * 60 * 1000);
    const post = await prisma.post.create({
      data: {
        postData: text,
        createdAt,
        orgId,
        userId: profileIds[author],
        likedBy: { connect: likers.map((k) => ({ id: profileIds[k] })) },
      },
      select: { id: true },
    });
    if (replies.length) {
      await prisma.reply.createMany({
        data: replies.map(([replier, data], i) => ({
          post_id: post.id,
          user_id: profileIds[replier],
          data,
          orgId,
          createdAt: new Date(createdAt.getTime() + (i + 1) * 20 * 60 * 1000),
        })),
      });
    }
  }

  await prisma.follower.createMany({
    data: FOLLOWS.map(([follower, leader]) => ({
      follower_id: profileIds[follower],
      leader_id: profileIds[leader],
    })),
  });

  return personaClaims(orgId, suffix, "student");
}

/** Session claims for the first persona with `role` in sandbox `orgId`. */
export async function personaClaims(orgId: string, suffix: string | null, role: DemoRole) {
  const persona = PERSONAS.find((p) => p.role === role)!;
  const sandboxSuffix = suffix ?? orgId.replace(/^demo_/, "");
  return {
    sub: `demo|${sandboxSuffix}|${persona.key}`,
    org_id: orgId,
    name: persona.name,
    nickname: persona.name,
    email: demoEmail(persona.handle),
  };
}

export async function sandboxExists(orgId: string) {
  const org = await prisma.organization.findFirst({
    where: { auth0Id: orgId, isDemo: true },
    select: { id: true },
  });
  return Boolean(org);
}
