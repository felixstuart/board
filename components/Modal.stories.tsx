import type { Meta, StoryObj } from "@storybook/react";

import Modal from "./Modal";
import { DynamicStyle } from "@/dynamicstyleservice";

const meta = {
  component: Modal,
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    theme: {
      background: "bg-indigo-500",
      text: "text-indigo-500",
    } as DynamicStyle,
  },
} as unknown as StoryObj<typeof meta>;
