import { prisma } from "@/utils";
import { NextRequest } from "next/server";
import {
  DynamicStyleTemplate,
  generateDynamicStyles,
} from "@/dynamicstyleservice";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ tenant: string }> }
) {
  const tenant = (await params).tenant;

  const org = await prisma.organization.findUnique({
    where: {
      assignedSubdomain: tenant as string,
    },
  });
  if (!org) {
    return Response.json("Organization not Found");
  }

  // make dynamic styles for the organization
  const dynamicStyles = generateDynamicStyles({
    tailwindBrightness: org.brandBrightness,
    tailwindColor: org.brandColor,
  });

  return Response.json({
    org_name: org.name,
    id: org.auth0Id,
    dynamicStyles,
  });
}
