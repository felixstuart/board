import Link from "next/link";
import { getSession, withPageAuthRequired } from "@auth0/nextjs-auth0";
import { getProfile } from "@/utils";
import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { generateDynamicStyles, getDynamicStyle } from "@/dynamicstyleservice";

export default withPageAuthRequired(
  async function ClubPage() {
    const session = await getSession();
    const auth0User = session?.user;
    const profile = getProfile(auth0User?.sub);
    const prisma = withOrganization(defaultPrisma, auth0User?.org_id);

    const dynamicStyleTemplate = await getDynamicStyle(auth0User?.org_id);
    const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);
    console.log(dynamicStyles);

    const clubs = await prisma.club.findMany({
      include: {
        members: true,
      },
    });

    return (
      <div className="w-full">
        <div className="p-4">
          <h1 className="text-4xl text-slate-800 font-bold">Clubs</h1>
        </div>
        <div>
          <div className="p-4">
            <h1 className="text-2xl text-slate-800 font-bold py-2">Popular</h1>
            <div className="flex flex-nowrap space-x-2">
              {clubs.map((club) => (
                <div className="p-4 border-2 rounded-md" key={club.id}>
                  <div>
                    <div className="flex flex-nowrap items-center align-center">
                      <img
                        src={
                          "https://api.dicebear.com/5.x/micah/svg?backgroundColor=b6e3f4&?seed=" +
                          club.name
                        }
                        className="rounded-full h-12 w-12"
                      ></img>
                      <div className="pl-4 float-right">
                        <Link href={`/app/clubs/${club.name}`}>
                          {club.name}
                        </Link>
                        <p className="text-slate-400 text-sm">
                          {club.members.length} members
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="p-4">
            <h1 className="text-2xl text-slate-800 font-bold py-2">
              Recent Updates
            </h1>
            <div className="w-full">
              <div className="space-y-4 p-4">
                {/* for each post, create a reduced post */}
                {/* {recentNews?.map((post) => (
                  <React.Fragment key={post.id}>
                    <ReducedPost
                      user={post.user}
                      post={post}
                      likedState={post.likedState}
                    />
                  </React.Fragment>
                ))} */}
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="p-4">
            <h2 className="text-2xl font-bold">My Clubs</h2>
            <div className="space-y-2">
              {/* {userClubs?.map((club) => (
                <div className="p-4 border-2 rounded-md" key={club.id}>
                  <div>
                    <div className="flex flex-nowrap items-center align-center">
                      <img
                        src={
                          "https://api.dicebear.com/5.x/micah/svg?backgroundColor=b6e3f4&?seed=" +
                          club.name
                        }
                        className="rounded-full h-12 w-12"
                      ></img>
                      <div className="pl-4 float-right">
                        <Link to={`/app/clubs/${club.name}`}>
                          <p>{club.name}</p>
                        </Link>
                        <p className="text-slate-400 text-sm">
                          {club.members.length} members
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))} */}
            </div>
          </div>
          <div className="p-4">
            <Link href="./clubs/create">
              <span
                className={`${dynamicStyles.text} flex flex-nowrap items-center`}
              >
                Create a Club{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    );
  },
  { returnTo: "/app/clubs" }
);
