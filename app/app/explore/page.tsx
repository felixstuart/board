import { withPageAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { getRecentPosts, getProfile, prisma } from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import PageHeading from "@/components/PageHeading";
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
      <main>
        <PageHeading
          eyebrow="§ Explore"
          title="Everything posted at your school."
          subtitle="Newest first, from every teacher, club and student in the building — including the ones you don't follow."
        />
        <div className="space-y-3 px-6 py-6">
          {posts.length === 0 && (
            <p className="py-12 font-plex text-[0.95rem] text-chalk/55">
              Nothing posted yet. Someone has to go first.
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
