import type { Meta, StoryObj } from '@storybook/react';

import PublicPrivateSwitch from './PublicPrivateSwitch';

const meta = {
  component: PublicPrivateSwitch,
} satisfies Meta<typeof PublicPrivateSwitch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dynamicStyles: {
      background: "bg-indigo-500",
      text: "text-indigo-500",
    },
    clubid: "xxxx-xxxx-xxxx-xxxx",
  }
};