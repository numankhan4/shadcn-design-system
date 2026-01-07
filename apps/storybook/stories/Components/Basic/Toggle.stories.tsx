import type { Meta, StoryObj } from '@storybook/react-vite';
import { BoldIcon, ItalicIcon } from "@c4/shad-icons";

import { Toggle } from '@c4/reactui/components/ui/toggle';

/**
 * A two-state button that can be either on or off.
 */
const meta: Meta<typeof Toggle> = {
  title: "Components/Basic/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { disable: true },
    },
  },
  args: {
    children: <BoldIcon className="h-4 w-4 text-card-foreground" />,
    "aria-label": "Toggle bold",
    className: "hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input",
  },
  parameters: {
    layout: "centered",
  },
};
export default meta;

type Story = StoryObj<typeof Toggle>;

/**
 * The default form of the toggle.
 */
export const Default: Story = {};

/**
 * Add the `disabled` prop to prevent interactions with the toggle.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

/**
 * Toggle buttons in three different sizes: small (32px), default (36px), and large (40px).
 * Each size maintains proper icon alignment and accessibility.
 */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className='mr-2'>
        <p className='mb-1'>Small</p>
        <Toggle size="sm" aria-label="Toggle bold small" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
          <BoldIcon className="h-4 w-4 text-card-foreground" />
        </Toggle>
      </div>
      <div className='mr-2'>
        <p className='mb-1'>Default</p>
        <Toggle size="default" aria-label="Toggle bold default" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
          <BoldIcon className="h-4 w-4 text-card-foreground" />
        </Toggle>
      </div>
      <div className='mr-2'>
        <p className='mb-1'>Large</p>
        <Toggle size="lg" aria-label="Toggle bold large" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
          <BoldIcon className="h-4 w-4 text-card-foreground" />
        </Toggle>
      </div>
    </div>
  ),
};

/**
 * Use the `outline` variant for a distinct outline, emphasizing the boundary
 * of the selection circle for clearer visibility
 */
export const Outline: Story = {
  args: {
    variant: "outline",
    children: <ItalicIcon className="h-4 w-4 text-card-foreground" />,
    "aria-label": "Toggle italic",
    className: "hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input",
  },
};

/**
 * Use the text element to add a label to the toggle.
 */
export const WithText: Story = {
  render: (args) => (
    <Toggle {...args}>
      <ItalicIcon className="h-4 w-4 text-card-foreground" />
      <span className="text-foreground">Italic</span>
    </Toggle>
  ),
  args: { ...Outline.args },
};




