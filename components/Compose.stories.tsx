import type { Meta, StoryObj } from "@storybook/react";

import Compose from "./Compose";

const meta = {
  component: Compose,
} satisfies Meta<typeof Compose>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const Template: Story = () => {
  return (
    <div id="modal-root">
      <Compose />
    </div>
  );
};
