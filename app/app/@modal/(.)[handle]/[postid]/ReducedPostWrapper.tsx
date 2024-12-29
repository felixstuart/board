import ReducedPost from "@/components/ReducedPost";
import { getDynamicStyle, generateDynamicStyles } from "@/dynamicstyleservice";
import { withOrganization, prisma as defaultPrisma } from "@/utils";
import { getSession } from "@auth0/nextjs-auth0";
import { type } from "os";

export default async function ReducedPostWrapper({
  params,
}: {
  params: { postid: string };
}) {
  const session = await getSession();
  const user = session!.user;
  const prisma = withOrganization(defaultPrisma, user.orgId);

  const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

  const post = await prisma!.post.findFirst({
    where: {
      id: params.postid,
    },
    include: {
      profile: true,
      replies: true,
      likedBy: true,
    },
  });

  if (String(post!.id) != params.postid) {
    return (
      <div>
        Post ID mismatch error. Got {post!.id} but expected {params.postid}
      </div>
    );
  }
  
  return (
    <ReducedPost
      profile={post?.profile!}
      // @ts-expect-error
      post={post}
      theme={dynamicStyles}
    />
  );
}
