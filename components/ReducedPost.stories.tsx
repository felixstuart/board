import type { Meta, StoryObj } from '@storybook/react';

import ReducedPost from './ReducedPost';

const meta = {
  component: ReducedPost,
} satisfies Meta<typeof ReducedPost>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    profile: {},
    post: {
      "postData": "Storybook!!",
      "likedBy": [],
      "postId": "1"
    },
    theme: {}
  }
};