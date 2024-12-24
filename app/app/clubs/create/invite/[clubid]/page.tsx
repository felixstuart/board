import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { getSession } from "@auth0/nextjs-auth0";
import image from "next/image";
import * as Switch from "@radix-ui/react-switch";
import PublicPrivateSwtich from "@/components/PublicPrivateSwitch";
import { generateDynamicStyles, getDynamicStyle } from "@/dynamicstyleservice";
import Link from "next/link";

// TODO: enforce authentication on this page
export default async function Page({ params }: { params: { clubid: string } }) {
  const session = await getSession();
  const user = session?.user;

  //   get the organization prisma
  const prisma = withOrganization(defaultPrisma, user?.org_id);
  // load the club object
  const club = await prisma.club.findUnique({
    where: { id: params.clubid },
    include: {
      members: true,
      heads: {
        include: {
          user: true,
        },
      },
    },
  });

  if (club?.joinCode != "") {
    return (
      <div>
        <h1>This Club Already Exists.</h1>
        <h2>
          To invite people to join your club, or to change joinability settings,
          visit the club home page.
        </h2>
      </div>
    );
  }

  // load dynamic styles
  const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);
  return (
    <div>
      {dynamicStyles.background}
      <h1 className="font-semibold text-xl text-slate-700">{club?.name}</h1>
      <div className="border-2 rounded-md overflow-y-clip">
        {club?.heads.map((head) => (
          <div
            key={head.userId}
            className="border-b-2 flex space-x-2 justify-between p-4 items-center"
          >
            <img
              src={head.user.profileImageUrl}
              alt={head.user.username}
              className="rounded-full w-10 h-10"
            />
            <h1 className="text-slate-700">{head.user.username}</h1>
            <h2 className="text-slate-500 dark:text-slate-300 ml-auto pr-2">
              Head
            </h2>
          </div>
        ))}
        {club?.members.map((member) => (
          <div
            key={member.id}
            className="border-b-2 flex space-x-2 justify-between p-4 items-center"
          >
            <img
              src={member.profileImageUrl}
              alt={member.username}
              className="rounded-full w-10 h-10"
            />
            <h1 className="text-slate-700">{member.username}</h1>
            <h2 className="text-slate-500 dark:text-slate-300 ml-auto pr-2">
              Member
            </h2>
          </div>
        ))}
        <div className="rounded-b-md">
          <button className="flex bg-slate-200 text-slate-600 p-2 space-x-2 w-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            <h1>Invite</h1>
          </button>
        </div>
      </div>
      <div></div>
      <PublicPrivateSwtich
        dynamicStyles={dynamicStyles}
        clubid={club!.id}
        state={club?.joinable}
      />
      <div>
        <Link
          href={`/clubs/create/invite/${club.id}?modal=invite-modal`}
          as={`/clubs/create/invite/${club.id}`}
          scroll={false}
        >
          <button>Invite People</button>
        </Link>
      </div>
    </div>
  );
}
