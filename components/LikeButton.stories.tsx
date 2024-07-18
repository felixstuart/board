import type { Meta, StoryObj } from "@storybook/react";

import LikeButton from "./LikeButton";
import { fn } from "@storybook/test";

const meta = {
  component: LikeButton,
} satisfies Meta<typeof LikeButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Liked: Story = {
  args: {
    initialLikedState: true,
    onLikeUpdate: fn(),
  },
};

export const NotLiked: Story = {
  args: {
    initialLikedState: false,
    onLikeUpdate: fn(),
  },
};
