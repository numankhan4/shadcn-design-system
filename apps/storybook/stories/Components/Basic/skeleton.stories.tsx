import type { Meta, StoryObj } from "@storybook/react-vite";

import { Skeleton } from "@c4/reactui/components/ui/skeleton"; 

/**
 * Use to show a placeholder while content is loading.
 */
const meta = {
  title: 'Components/Basic/Skeleton',
  component: Skeleton,
  tags: ["autodocs"],
  argTypes: {},
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof Skeleton>;

/**
 * The default form of the skeleton.
 */
export const Default: Story = {
  render: (args) => (
    <div className="flex items-center space-x-4">
      <Skeleton {...args} className="h-12 w-12 rounded-full bg-opacity-secondary-10" />
      <div className="space-y-2">
        <Skeleton {...args} className="h-4 w-[250px] bg-opacity-secondary-10" />
        <Skeleton {...args} className="h-4 w-[200px] bg-opacity-secondary-10" />
      </div>
    </div>
  ),
};

export const Card: Story = {
  render: (args) => (
    <div className="flex flex-col space-y-3">
        <Skeleton {...args} className="h-[125px] w-[250px] rounded-xl bg-opacity-secondary-10"/>
        <div className="space-y-2">
          <Skeleton {...args} className="h-4 w-[250px] bg-opacity-secondary-10" />
          <Skeleton {...args} className="h-4 w-[200px] bg-opacity-secondary-10" />
        </div>
    </div>
  ),
};
