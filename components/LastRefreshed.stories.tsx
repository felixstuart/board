import type { Meta, StoryObj } from '@storybook/react';

import LastRefreshed from './LastRefreshed';

const meta = {
  component: LastRefreshed,
} satisfies Meta<typeof LastRefreshed>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};