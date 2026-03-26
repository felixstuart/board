import { withPageAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { getFollowedPosts, getProfile, getGreeting } from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import { getDynamicStyle, generateDynamicStyles } from "@/dynamicstyleservice";
import Link from "next/link";

export default withPageAuthRequired(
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
      <main className="divide-y-2">
        <div className="p-4">
          <h1 className="text-4xl text-slate-800 font-bold dark:text-slate-50">
            Good {getGreeting()}, <br /> {user?.nickname}.
          </h1>
        </div>
        <div className="p-4 space-y-2">
          {posts === null ? (
            <div className="py-16 flex flex-col items-center text-center space-y-4">
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
                You&apos;re not following anyone yet.
              </p>
              <p className="text-slate-400 dark:text-slate-500 text-sm">
                Follow people to see their posts here.
              </p>
              <Link
                href="/app/explore"
                className={`px-5 py-2 rounded-full text-white text-sm font-semibold ${dynamicStyles.background ?? "bg-indigo-500"} hover:opacity-90 transition-opacity`}
              >
                Explore the community →
              </Link>
            </div>
          ) : posts.length === 0 ? (
            <p className="text-slate-400 text-sm py-8 text-center">
              No posts from people you follow yet.
            </p>
          ) : (
            posts.filter((post) => post.profile).map((post) => (
              <ReducedPost
                key={post.id}
                profile={post.profile!}
                post={post}
                theme={dynamicStyles}
              />
            ))
          )}
        </div>
      </main>
    );
  },
  { returnTo: "/app" }
);
