"use server";
import { prisma } from "@/utils";

export async function post({
  cognitoId,
  formData,
}: {
  cognitoId: string;
  formData: FormData;
}) {
  const clubName = formData.get("clubName") as string;
  const post = formData.get("post") as string;
  const profile = await prisma.profile.findUnique({
    where: { cognitoId },
  });
  const club = await prisma.club.findUnique({
    where: { name: clubName },
  });
  if (!profile || !club) return null;
  const newPost = await prisma.post.create({
    data: {
      data: post,
      profile: {
        connect: { cognitoId },
      },
      club: {
        connect: { name: clubName },
      },
    },
  });
}
