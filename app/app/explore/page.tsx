import { withPageAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { getRecentPosts, getProfile, prisma } from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import { getDynamicStyle, generateDynamicStyles } from "@/dynamicstyleservice";

export default withPageAuthRequired(
  async function ExplorePage() {
    const session = await getSession();
    const user = session!.user;

    const dynamicStyles = generateDynamicStyles(
      await getDynamicStyle(user?.org_id)
    );
    const posts = await getRecentPosts(user.org_id);
    const profile = await getProfile(user.sub);

    const follows = profile
      ? await prisma.follower.findMany({
          where: { follower_id: profile.id },
          select: { leader_id: true },
        })
      : [];
    const followingSet = new Set(follows.map((f) => f.leader_id));

    return (
      <main className="divide-y-2">
        <div className="p-4">
          <h1 className="text-4xl text-slate-800 font-bold dark:text-slate-50">
            Explore
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Discover posts from your school community
          </p>
        </div>
        <div className="p-4 space-y-2">
          {posts.length === 0 && (
            <p className="text-slate-400 text-sm py-8 text-center">
              No posts yet. Be the first to share something!
            </p>
          )}
          {posts.filter((post) => post.profile).map((post) => (
            <ReducedPost
              key={post.id}
              profile={post.profile!}
              post={post}
              theme={dynamicStyles}
              currentUserId={profile?.id}
              isFollowing={followingSet.has(post.profile!.id)}
            />
          ))}
        </div>
      </main>
    );
  },
  { returnTo: "/app/explore" }
);
