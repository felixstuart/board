import type { Meta, StoryObj } from "@storybook/react";

import ReducedPost from "./ReducedPost";

const meta = {
  component: ReducedPost,
} satisfies Meta<typeof ReducedPost>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    profile: {
      cognitoId: "xxxx-xxxx-xxxx-xxxx",
      id: "xxxx-xxxx-xxxx-xxxx",
      username: "Storybook User",
      handle: "storybookuser",
      createdAt: new Date(),
      updatedAt: new Date(),
      role: "student",
      profileImageUrl: "https://via.placeholder.com/150",
      backgroundImageUrl: "https://via.placeholder.com/150",
      orgId: "xxxx-xxxx-xxxx-xxxx",
    },
    post: {
      postData: "Storybook!!",
      likedBy: [],
      postId: "1",
      createdAt: new Date(),
      updatedAt: new Date(),
      userId: "xxxx-xxxx-xxxx-xxxx",
      clubId: null,
      orgId: "xxxx-xxxx-xxxx-xxxx",
    },
    theme: {
      background: "bg-white",
      text: "text-black",
    },
  },
};
