import { prisma as defaultPrisma, withOrganization } from "@/utils";
import { getSession, withApiAuthRequired } from "@auth0/nextjs-auth0";
import { NextRequest, NextResponse } from "next/server";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";

export const GET = withApiAuthRequired(async function GET(
  request: NextRequest,
  context: { params?: Record<string, string | string[]> }
) {
  const { params } = context;
  if (!params || typeof params.id !== "string") {
    return NextResponse.json({ error: "Invalid media ID" }, { status: 400 });
  }

  const id = params.id;

  const session = await getSession(request, new NextResponse());

  const user = session!.user;

  const media = await defaultPrisma.media.findUnique({
    where: { id, organization: { auth0Id: user.org_id } },
  });

  if (!media) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  const client = new S3Client({ region: process.env.AWS_REGION });

  try {
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME || "",
      Key: id,
    });

    const s3 = new S3Client({ region: process.env.AWS_REGION });

    const { Body, ContentType } = await s3.send(command);
    if (!Body) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 });
    }

    // 3️⃣ Return the streamed image response
    return new NextResponse(Body as ReadableStream, {
      headers: {
        "Content-Type": ContentType || "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable", // 1-year caching
      },
    });
  } catch (error) {
    console.error("Error fetching media:", error);
    return NextResponse.json(
      { error: "Error fetching media" },
      { status: 500 }
    );
  }
});
