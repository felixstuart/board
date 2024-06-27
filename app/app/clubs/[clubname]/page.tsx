import { prisma } from "@/utils";

export default async function Page({
  params,
}: {
  params: { clubname: string };
}) {
  console.log(params!.clubname);
  // bingo bango fetch the club
  const club = await prisma.club.findUnique({
    where: { name: params?.clubname },
  });

  return (
    <div>
      <h1>{club?.name}</h1>
    </div>
  );
}
