import { prisma } from "@/utils";

export interface DynamicStyleTemplate {
  tailwindColor: string;
  tailwindBrightness: string | undefined;
}

export const getDynamicStyle = async (
  orgId: string
): Promise<DynamicStyleTemplate> => {
  const org = await prisma.organization.findUnique({
    where: {
      auth0Id: orgId,
    },
    select: {
      brandColor: true,
      brandBrightness: true,
    },
  });

  if (!org) {
    return Promise.resolve({
      tailwindColor: "indigo",
      tailwindBrightness: "500",
    });
  } else {
    return Promise.resolve({
      tailwindColor: org.brandColor,
      tailwindBrightness: org.brandBrightness,
    });
  }
};

export interface DynamicStyle {
  background: string;
  text: string;
}

export function generateDynamicStyles({
  tailwindColor,
  tailwindBrightness,
}: DynamicStyleTemplate): DynamicStyle {
  const color = tailwindColor;
  const brightness = tailwindBrightness;
  const background = `bg-${color}-${brightness}`;
  const text = `text-${color}-${brightness}`;

  return {
    background,
    text,
  };
}
