import { withPageAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { getRecentPosts, getGreeting } from "@/utils";
import ReducedPost from "@/components/ReducedPost";

export default withPageAuthRequired(
  async function HomePage() {
    const session = await getSession();
    const user = session!.user;

    const posts = await getRecentPosts(user.org_id);
    return (
      <main className="divide-y-2">
        <div className="p-4">
          <h1 className="text-4xl text-slate-800 font-bold dark:text-slate-50">
            Good {getGreeting()}, <br /> {user?.nickname}.
          </h1>
        </div>
        <div className="p-4 space-y-2">
          {posts.map((post, index) => {
            return (
              <div key={index}>
                <ReducedPost profile={post.profile!} post={post} key={index} />
              </div>
            );
          })}
        </div>
      </main>
    );
  },
  { returnTo: "/app" }
);
