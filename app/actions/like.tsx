"use server";
import { prisma as defaultPrisma, withOrganization } from "@/utils";

/// This function is used to like a post. It takes in the post id, the user id (as stored in board db not auth0) and the state of the like (true for like, false for unlike
export default async function like(
  postid: string,
  userId: string,
  state: boolean
) {
  // create the organization prisma object
  const user = defaultPrisma.profile.findUnique({
    where: { id: userId },
    include: { organization: true },
  });
  //@ts-ignore
  const prisma = withOrganization(defaultPrisma, user.organization.id);

  //   update the like status
  // the likes are stored as an array of user ids in the post object
  if (state) {
    try {
      await prisma.post.update({
        where: { id: postid },
        data: {
          likedBy: {
            connect: {
              id: userId,
            },
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  } else {
    try {
      await prisma.post.update({
        where: { id: postid },
        data: {
          likedBy: {
            disconnect: {
              id: userId,
            },
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  }
}
