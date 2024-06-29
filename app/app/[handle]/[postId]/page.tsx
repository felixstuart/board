import {
  prisma as defaultPrisma,
  withOrganization,
  createContext,
} from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import { getSession, withPageAuthRequired } from "@auth0/nextjs-auth0";

export default async function Page({
  params,
}: {
  params: { handle: string; postId: string };
}) {
  const session = await getSession();
  const user = session!.user;
  const prisma = withOrganization(defaultPrisma, user.orgId);

  const post = await prisma!.post.findFirst({
    where: {
      id: params.postId,
    },
    include: {
      profile: true,
      replies: true,
    },
  });

  return (
    <main className="divide-y-2">
      <div className="p-4">
        <ReducedPost profile={post?.profile!} post={post} />
      </div>
    </main>
  );
}
