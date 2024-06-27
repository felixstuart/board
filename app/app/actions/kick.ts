import { prisma } from "@/utils";

export async function kick({
  memberId,
  clubName,
}: {
  memberId: string;
  clubName: string;
}) {
  await prisma.club.update({
    where: { name: clubName },
    data: {
      members: {
        disconnect: { cognitoId: memberId },
      },
    },
  });
}
