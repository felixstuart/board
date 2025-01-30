import { prisma as defaultPrisma, prisma, withOrganization } from "@/utils";
import { withApiAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { NextRequest, NextResponse } from "next/server";
import { S3Client } from "@aws-sdk/client-s3";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";
import { v4 as uuidv4 } from "uuid";

export const POST = withApiAuthRequired(async function POST(
  request: NextRequest
) {
  const { filename, contentType } = await request.json();
  const res = new NextResponse();

  // Get user session
  const session = await getSession(request, res);
  const { user } = session || {};

  if (!user || !user.org_id) {
    console.error("User or org_id is missing:", user);
    return NextResponse.json({ error: "User or org_id is undefined" });
  }

  console.log("User object:", user);

  const uuid = uuidv4();
  try {
    const organization = await defaultPrisma.organization.findFirst({
      where: { auth0Id: user.org_id },
      select: {
        id: true,
        auth0Id: true,
      },
    });

    //  generate a media record
    // because we're passing in the organization ID, we don't need to scope the Prisma client
    const image = await prisma.media.create({
      data: {
        organization: {
          connect: {
            id: organization!.id,
          },
        },
      },
    });

    // Create S3 client and presigned URL
    const client = new S3Client({ region: process.env.AWS_REGION });
    const { url, fields } = await createPresignedPost(client, {
      Bucket: process.env.AWS_BUCKET_NAME || "",
      Key: `${image.id}`,
      Conditions: [
        ["content-length-range", 0, 10485760], // up to 10 MB
        ["starts-with", "$Content-Type", contentType],
      ],
      Fields: {
        acl: "public-read",
        "Content-Type": contentType,
      },
      Expires: 600,
    });

    if (!image || !image.id) {
      throw new Error("Media record creation failed, ID is undefined");
    }

    return Response.json({ url, fields, metadata: { id: image.id } });
  } catch (error) {
    console.error("Error occurred:", error);
    return NextResponse.json({
      error:
        error instanceof Error ? error.message : "An unknown error occurred",
    });
  }
});
