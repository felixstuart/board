import type { Meta, StoryObj } from "@storybook/react";
import HighlightMentions from "./RichTyping";
import { DynamicStyle } from "@/dynamicstyleservice";

interface HighlightMentionsProps {
  theme: DynamicStyle;
  content: string;
  handleChange: (text: string) => void;
}

const meta = {
  title: "Components/HighlightMentions",
  // @ts-expect-error
  component: HighlightMentions,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<HighlightMentionsProps>;

export default meta;

type Story = StoryObj<typeof meta>;
