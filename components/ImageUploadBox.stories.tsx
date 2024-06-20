import { ImageUploadBox } from "./ImageUploadBox";
import type { Meta } from "@storybook/react";
const meta = {
  component: ImageUploadBox,
} as Meta<typeof ImageUploadBox>;

export const Default = {
  args: {
    sizeHint: "32x32",
  },
};

export const NoHint = {
  args: {
    sizeHint: "",
    fileType: "PNG",
  },
};
export default meta;
