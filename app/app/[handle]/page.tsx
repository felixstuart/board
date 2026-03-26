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
      <main className="grid grid-cols-1 divide-y space-y-5">
        <div>
          <EditableProfile
            profile={profile}
            isMe={isMe}
            theme={dynamicStyles}
          />
          {isMe && (
            <div className="flex justify-end px-8 pb-4">
              <Link
                href="/api/auth/logout"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                </svg>
                Log out
              </Link>
            </div>
          )}
        </div>
        <div>
          {profile.tweets.map((post, index) => {
            return (
              <div key={index}>
                <ReducedPost
                  profile={profile}
                  post={post}
                  key={index}
                  theme={dynamicStyles}
                />
              </div>
            );
          })}
        </div>
      </main>
    );
  } else {
    return (
      <main>
        <h1>No User with handle @{params.handle}</h1>
      </main>
    );
  }
}
