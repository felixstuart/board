import { Tabs } from "./tabs";
import { withRouter } from "storybook-addon-remix-react-router";

const meta = {
  component: Tabs,
  decorators: [withRouter],
};

export default meta;

export const Default = {
  args: {
    role: "student",
  },
};

export const Admin = {
  args: {
    role: "admin",
  },
};

export const Teacher = {
  args: {
    role: "teacher",
  },
};
