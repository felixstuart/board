"use server";
import { getSession } from "@auth0/nextjs-auth0";
import { prisma as defaultPrisma, withOrganization } from "@/utils";

/// Like or unlike a post as the signed-in user. The liker and organization come
/// from the session; `_userId` is kept for call-site compatibility but ignored,
/// since server-action arguments are client-controlled.
export default async function like(
  postid: string,
  _userId: string,
  state: boolean
) {
  const session = await getSession();
  const user = session?.user;
  if (!user?.sub || !user?.org_id) throw new Error("Not authenticated");

  const prisma = withOrganization(defaultPrisma, user.org_id);
  const profile = await prisma.profile.findUnique({
    where: { cognitoId: user.sub },
    select: { id: true },
  });
  if (!profile) throw new Error("Profile not found");

  try {
    // update() is scoped to the user's organization, so a post from another
    // organization simply isn't found.
    await prisma.post.update({
      where: { id: postid },
      data: {
        likedBy: state
          ? { connect: { id: profile.id } }
          : { disconnect: { id: profile.id } },
      },
    });
  } catch (error) {
    console.log(error);
  }
}
