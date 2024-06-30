import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { getSession } from "@auth0/nextjs-auth0";

export default async function Page({
  params,
}: {
  params: { clubname: string };
}) {
  console.log(params!.clubname);
  const session = await getSession();
  const auth0User = session?.user;
  const prisma = withOrganization(defaultPrisma, auth0User?.org_id);

  // bingo bango fetch the club
  const club = await prisma.club.findUnique({
    where: { linkname: params?.clubname },
  });

  return (
    <div>
      <h1>{club?.name}</h1>
      {!club && <h1>No Club yay!</h1>}
    </div>
  );
}
