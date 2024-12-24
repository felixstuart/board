import type { Meta, StoryObj } from '@storybook/react';

import ComposeButton from './ComposeButton';
import { DynamicStyle } from '@/dynamicstyleservice';

const meta = {
  component: ComposeButton,
} satisfies Meta<typeof ComposeButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dynamicStyles: {"background":"bg-indigo-500"} as DynamicStyle,
  },
};