import { prisma as defaultPrisma, prisma } from "@/utils";
import { DEMO_MODE, getSession } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";
import { S3Client } from "@aws-sdk/client-s3";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";

export async function POST(request: NextRequest) {
  if (DEMO_MODE) {
    return NextResponse.json({ error: "Uploads are disabled in the demo" }, { status: 403 });
  }
  try {
    const { filename, contentType } = await request.json();
    console.log("Received:", { filename, contentType });

    const session = await getSession(request, new NextResponse());
    const user = session?.user;

    if (!user?.org_id) {
      console.error("User or org_id is missing:", user);
      return NextResponse.json(
        { error: "User or org_id is undefined" },
        { status: 400 }
      );
    }

    const organization = await defaultPrisma.organization.findFirst({
      where: { auth0Id: user.org_id },
      select: { id: true },
    });

    if (!organization) {
      return NextResponse.json(
        { error: "Organization not found" },
        { status: 404 }
      );
    }

    const image = await prisma.media.create({
      data: { organization: { connect: { id: organization.id } } },
    });

    if (!image || !image.id) {
      throw new Error("Media record creation failed");
    }

    const client = new S3Client({ region: process.env.AWS_REGION });
    const { url, fields } = await createPresignedPost(client, {
      Bucket: process.env.AWS_BUCKET_NAME || "",
      Key: `${image.id}`,
      Conditions: [
        ["content-length-range", 0, 10485760], // Limit file size
        ["starts-with", "$Content-Type", contentType],
      ],
      Fields: { acl: "public-read", "Content-Type": contentType },
      Expires: 600,
    });

    console.log("Returning presigned URL:", { url, fields, id: image.id });
    return NextResponse.json({ url, fields, id: image.id }, { status: 200 });
  } catch (error) {
    console.error("Error occurred:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 }
    );
  }
}
