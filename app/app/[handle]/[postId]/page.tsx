import {
  prisma as defaultPrisma,
  withOrganization,
  createContext,
} from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import { getSession, withPageAuth } from "@/lib/session";
import { generateDynamicStyles, getDynamicStyle } from "@/dynamicstyleservice";

export default async function Page({
  params,
}: {
  params: Promise<{ handle: string; postId: string }>;
}) {
  const { postId } = await params;
  const session = await getSession();
  const user = session!.user;
  const prisma = withOrganization(defaultPrisma, user.org_id);

  const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

  const post = await prisma!.post.findFirst({
    where: {
      id: postId,
    },
    include: {
      profile: true,
      replies: true,
      likedBy: true,
    },
  });

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <main className="divide-y-2">
      <div className="p-4">
        <ReducedPost
          profile={post.profile!}
          post={post!}
          theme={dynamicStyles}
        />
      </div>
    </main>
  );
}
