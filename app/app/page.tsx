import { getRecentPosts, getGreeting } from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import { getDynamicStyle, generateDynamicStyles } from "@/dynamicstyleservice";
import Link from "next/link";
import ModalTrigger from "@/components/ModalTrigger";
import { auth0 } from "@/lib/auth0";
import { redirect } from "next/navigation";
import { assert } from "console";

export default async function HomePage() {
  const session = await auth0.getSession();

  if (!session) {
    return redirect("/auth/login");
  }

  const user = session!.user;

  const dynamicStyleTemplate = await getDynamicStyle(user.org_id || "");
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

  const posts = await getRecentPosts(user.org_id || "");

  return (
    <main className="divide-y-2">
      <div className="p-4">
        <h1 className="text-4xl text-slate-800 font-bold dark:text-slate-50">
          Good {getGreeting()}, <br /> {user?.nickname}.
        </h1>
      </div>
      <div className="p-4 space-y-2">
        {posts.map((post) => {
          return (
            <div key={post.id}>
              <ModalTrigger link={`/app/${post.profile?.handle}/${post.id}`}>
                <ReducedPost
                  profile={post.profile!}
                  // @ts-expect-error
                  post={post}
                  theme={dynamicStyles}
                />
              </ModalTrigger>
            </div>
          );
        })}
      </div>
    </main>
  );
}
