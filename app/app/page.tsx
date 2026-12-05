import { withPageAuth, getSession } from "@/lib/session";
import { getFollowedPosts, getProfile } from "@/utils";
import { LocalGreeting } from "@/components/LocalDate";
import ReducedPost from "@/components/ReducedPost";
import PageHeading from "@/components/PageHeading";
import { getDynamicStyle, generateDynamicStyles } from "@/dynamicstyleservice";
import Link from "next/link";

export default withPageAuth(
  async function HomePage() {
    const session = await getSession();
    const user = session!.user;

    const dynamicStyles = generateDynamicStyles(
      await getDynamicStyle(user?.org_id)
    );

    const profile = await getProfile(user.sub);
    const posts = profile
      ? await getFollowedPosts(profile.id, user.org_id)
      : null;

    return (
      <main>
        <PageHeading
          title={
            <>
              Good <LocalGreeting />, <br /> {user?.nickname}.
            </>
          }
        />
        <div className="space-y-3 px-6 py-6">
          {posts === null ? (
            <div className="max-w-md py-16">
              <p className="font-display text-xl font-bold text-chalk">
                You aren&apos;t following anyone yet.
              </p>
              <p className="measure mt-3 font-plex text-[0.95rem] leading-[1.55] text-chalk/80">
                Your timeline is exactly the people you pick. Start with the
                teachers whose deadlines you keep missing.
              </p>
              <Link
                href="/app/explore"
                className={`mt-6 inline-block px-6 py-3 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90 ${dynamicStyles.background ?? "bg-indigo-500"}`}
              >
                Find people to follow
              </Link>
            </div>
          ) : posts.length === 0 ? (
            <p className="py-12 font-plex text-[0.95rem] text-chalk/70">
              Nothing yet from the people you follow.
            </p>
          ) : (
            posts.filter((post) => post.profile).map((post) => (
              <ReducedPost
                key={post.id}
                profile={post.profile!}
                post={post}
                theme={dynamicStyles}
                isFollowing
              />
            ))
          )}
        </div>
      </main>
    );
  },
  { returnTo: "/app" }
);
