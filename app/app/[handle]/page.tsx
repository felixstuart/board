import {
  prisma as defaultPrisma,
  withOrganization,
} from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import { getSession } from "@auth0/nextjs-auth0";
import RotatingCog from "@/components/RotatingCog";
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
          <div className="flex justify-end px-8 pb-4 text-slate-600 dark:text-slate-50">
            <Link href="/api/auth/logout">
              <RotatingCog />
            </Link>
          </div>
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
