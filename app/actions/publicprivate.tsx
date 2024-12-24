"use server";
import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { getSession } from "@auth0/nextjs-auth0";

/// Toggles the privacy of a club between public and private. Takes in the club ID and returns the new UI state of the club
export default async function togglePrivacy(clubid: string): Promise<boolean> {
  // get the user session
  const session = await getSession();
  const user = session?.user;

  // get the organization prisma
  const prisma = withOrganization(defaultPrisma, user?.org_id);

  // load the club object
  const club = await prisma.club.findUnique({
    where: { id: clubid },
  });

  // update the club object
  const newClub = await prisma.club.update({
    where: { id: clubid },
    data: {
      joinable: !club?.joinable,
    },
  });

  return newClub.joinable;
}