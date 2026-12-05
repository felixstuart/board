"use server";

import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";
import { prisma as defaultPrisma, withOrganization } from "@/utils";

// The author and organization come from the session. The bound `_cognitoId` and
// `_orgId` arguments are kept for call-site compatibility but ignored, since
// server-action arguments are client-controlled.
export default async function post(
  _cognitoId: string,
  _orgId: string,
  formData: FormData
) {
  const session = await getSession();
  const cognitoId = session?.user?.sub;
  const orgId = session?.user?.org_id;
  if (!cognitoId || !orgId) return null;

  const prisma = withOrganization(defaultPrisma, orgId);

  const postData = formData.get("post") as string;
  const profile = await prisma.profile.findUnique({
    where: { cognitoId },
  });
  if (!profile) return null;
  if (!postData) return null;
  try {
    await prisma.post.create({
      // @ts-expect-error
      // the organization is being added through the middleware
      data: {
        postData,
        profile: {
          connect: {
            id: profile.id,
          },
        },
      },
    });
    revalidatePath('/app');
    return true;
  } catch (error) {
    console.error(error);
    return null;
  }
}
