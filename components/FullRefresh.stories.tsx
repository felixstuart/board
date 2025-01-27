import type { Meta, StoryObj } from '@storybook/react';

import FullRefresh from './FullRefresh';

const meta = {
  component: FullRefresh,
} satisfies Meta<typeof FullRefresh>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};