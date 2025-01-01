import type { Meta, StoryObj } from '@storybook/react';

import NotAuthenticated from './NotAuthenticated';

const meta = {
  component: NotAuthenticated,
} satisfies Meta<typeof NotAuthenticated>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {}
};