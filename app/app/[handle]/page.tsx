import {
  prisma as defaultPrisma,
  withOrganization,
} from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import { getSession } from "@auth0/nextjs-auth0";
import Link from "next/link";
import { generateDynamicStyles, getDynamicStyle } from "@/dynamicstyleservice";
import EditableProfile from "@/components/EditableProfile";

export default async function Page({ params }: { params: { handle: string } }) {
  const session = await getSession();
  const user = session!.user;
  const prisma = withOrganization(defaultPrisma, user.org_id);

  const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

  const profile = await prisma!.profile.findFirst({
    where: {
      handle: params!.handle,
    },
    include: {
      tweets: {
        orderBy: {
          createdAt: "desc",
        },
        include: {
          likedBy: true,
        },
      },
    },
  });
  const isMe = user!.sub === profile?.cognitoId || false;

  if (profile) {
    return (
      <main>
        <div className="border-b border-chalk/20 pb-2">
          <EditableProfile
            profile={profile}
            isMe={isMe}
            theme={dynamicStyles}
          />
          {isMe && (
            <div className="flex justify-end px-6 pb-6">
              <Link
                href="/api/auth/logout"
                className="flex items-center gap-2 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-chalk/55 transition-colors hover:text-ditto"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                </svg>
                Log out
              </Link>
            </div>
          )}
        </div>
        {/* Same rhythm as the home and explore feeds. */}
        <div className="space-y-3 px-6 py-6">
          {profile.tweets.length === 0 ? (
            <p className="py-8 font-plex text-[0.95rem] text-chalk/55">
              Nothing posted yet.
            </p>
          ) : (
            profile.tweets.map((post, index) => (
              <ReducedPost
                profile={profile}
                post={post}
                key={index}
                theme={dynamicStyles}
              />
            ))
          )}
        </div>
      </main>
    );
  } else {
    return (
      <main className="px-6 py-10">
        <h1 className="font-display text-2xl font-black tracking-[-0.03em] text-chalk">
          No account with the handle @{params.handle}
        </h1>
      </main>
    );
  }
}
