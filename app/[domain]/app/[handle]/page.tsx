import Image from "next/image";
import {
  prisma as defaultPrisma,
  withOrganization,
  createContext,
} from "@/utils";
import ReducedPost from "@/components/ReducedPost";
import { getSession, withPageAuthRequired } from "@auth0/nextjs-auth0";
import RotatingCog from "@/components/RotatingCog";
import Link from "next/link";
import { generateDynamicStyles, getDynamicStyle } from "@/dynamicstyleservice";

export default async function Page({ params }: { params: { handle: string } }) {
  //   check if its you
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
          profile: true,
          club: true,
        },
      },
    },
  });
  const isMe = user!.sub === profile?.cognitoId || false;

  if (profile) {
    return (
      <main className="grid grid-cols-1 divide-y space-y-5">
        <div className="pb-4">
          <img src={profile?.backgroundImageUrl} className="w-full h-3/4" />
          <div className="flex flex-col p-8 -mt-12 flex-nowrap align-center">
            <img
              src={profile?.profileImageUrl}
              className="w-24 h-24 rounded-full border-2 border-white"
            />
            <div>
              <div className="float-left">
                <h1
                  className="text-4xl text-bold-2 text-slate-600 dark:text-slate-50"
                  data-testid="account-name"
                >
                  {profile.username}
                </h1>
                <p className="text-gray-400 text-sm capitalize">
                  {profile.role}
                </p>
                <p className={`text-sm ${dynamicStyles.text}`}>
                  @{profile.handle}
                </p>
              </div>
              <div className="float-right text-slate-600 dark:text-slate-50">
                <Link href="/api/auth/logout">
                  <RotatingCog />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div>
          {profile.tweets.map((post, index) => {
            return (
              <div key={index} className="p-4">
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
