import type { Meta, StoryObj } from "@storybook/react";

import HighlightMentions from "./RichTyping";
import { DynamicStyle } from "@/dynamicstyleservice";

const meta = {
  component: HighlightMentions,
} satisfies Meta<typeof HighlightMentions>;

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
