import React from "react";
import ProfileMini from "@/components/profilemini";
import { getSession, withPageAuthRequired } from "@auth0/nextjs-auth0";
import { getProfile } from "@/utils";
import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { Club } from "@prisma/client";
import { permanentRedirect } from "next/navigation";
import { generateDynamicStyles, getDynamicStyle } from "@/dynamicstyleservice";

export default withPageAuthRequired(
  async function Create() {
    const session = await getSession();
    const user = session!.user;
    const profile = await getProfile(user.sub);

    async function post(cognitoId: string, org_id: string, formData: FormData) {
      "use server";
      const prisma = withOrganization(defaultPrisma, org_id);
      console.log("posting");
      const clubName = formData.get("clubName") as string;
      const post = formData.get("post") as string;
      const profile = await prisma.profile.findUnique({
        where: { cognitoId },
      });
      if (clubName !== "None") {
        var club = await prisma.club.findUnique({
          where: { name: clubName },
        });
      } else {
        var club: Club | null = null;
      }
      if (!profile) return null;
      try {
        await prisma.post.create({
          data: {
            data: post,
            profile: {
              connect: { cognitoId },
            },
            club: club?.id
              ? {
                  connect: {
                    id: club?.id,
                  },
                }
              : undefined,
          },
        });
      } catch (error) {
        console.error(error);
      }
      permanentRedirect("/app");
    }

    const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
    const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

    //   bind the post function to cognitoId and clubName
    const postWithUserID = post.bind(null, user.sub, user.org_id);

    return (
      <form action={postWithUserID}>
        <div className="border-2 border-slate-100 rounded-md p-8">
          <ProfileMini user={profile!} />
          <p className="text-slate-400 text-sm">
            via
            <select
              className="border border-gray-300 rounded-md text-slate-400 px-2 bg-white hover:border-gray-400 focus:outline-none appearance-none"
              name="clubName"
            >
              {profile!.clubs?.map((club) => (
                <option key={club.name} value={club.name}>
                  {club.name}
                </option>
              ))}
              <option>None</option>
            </select>
          </p>

          <div>
            <label className="flex w-full flex-col">
              <textarea
                name="post"
                className="flex-1 text-lg leading-loose rounded-md focus:outline-none resize-none"
                placeholder="What's happening?"
              />
            </label>
          </div>
          <button
            type="submit"
            className={`${dynamicStyles.background} rounded-full text-white px-3`}
          >
            Post
          </button>
        </div>
      </form>
    );
  },
  { returnTo: "/app/compose" }
);
