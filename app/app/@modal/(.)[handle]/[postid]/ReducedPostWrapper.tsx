import ReducedPost from "@/components/ReducedPost";
import { getDynamicStyle, generateDynamicStyles } from "@/dynamicstyleservice";
import { withOrganization, prisma as defaultPrisma } from "@/utils";
import { getSession } from "@auth0/nextjs-auth0";

export default async function ReducedPostWrapper({
  params,
}: {
  params: { postId: string };
}) {
  const session = await getSession();
  const user = session!.user;
  const prisma = withOrganization(defaultPrisma, user.orgId);

  const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

  const post = await prisma!.post.findFirst({
    where: {
      id: params.postId,
    },
    include: {
      profile: true,
      replies: true,
      likedBy: true,
    },
  });
  return (
    <ReducedPost
      profile={post?.profile!}
      // @ts-expect-error
      post={post}
      theme={dynamicStyles}
    />
  );
}
