"use server";
import { prisma } from "@/utils";
export default async function search(query: string) {
  "use server";
  const postResults = await prisma.post.findMany({
    where: {
      data: {
        contains: query,
      },
    },
    include: {
      profile: true,
    },
  });
  const profileResults = await prisma.profile.findMany({
    where: {
      OR: [
        {
          username: {
            contains: query,
          },
        },
        {
          handle: {
            contains: query,
          },
        },
      ],
    },
  });
  const clubResults = await prisma.club.findMany({
    where: {
      name: {
        contains: query,
      },
    },
  });
  return { postResults, profileResults, clubResults };
}
