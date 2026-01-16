import type { Meta, StoryObj } from '@storybook/react-vite';
import { BoldIcon, ItalicIcon, UnderlineIcon, Star, Heart, Bookmark } from "@c4/shad-icons";

import { ToggleGroup, ToggleGroupItem } from '@c4/reactui/components/ui/toggle-group';

/**
 * A set of two-state buttons that can be toggled on or off.
 */
const meta = {
  title: "Components/Basic/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs"],
  argTypes: {
    type: {
      options: ["multiple", "single"],
      control: { type: "radio" },
    },
    variant: {
      options: ["default", "outline"],
      control: { type: "radio" },
    },
    size: {
      options: ["sm", "default", "lg"],
      control: { type: "select" },
    },
  },
  args: {
    variant: "default",
    size: "default",
    type: "multiple",
    disabled: false,
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold" aria-label="Toggle bold" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
        <BoldIcon className="h-4 w-4 text-card-foreground" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
        <ItalicIcon className="h-4 w-4 text-card-foreground" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline" className='hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input'>
        <UnderlineIcon className="h-4 w-4 text-card-foreground" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof ToggleGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the toggle group.
 */
export const Default: Story = {};

/**
 * Add the `disabled` prop to a button to prevent interactions.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

/**
 * Toggle group in three different sizes: small (32px), default (36px), and large (40px).
 * Each size maintains proper icon alignment and accessibility.
 */
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <div className='mb-2'>
        <p className='mb-1'>Small</p>
        <ToggleGroup type="multiple" size="sm">
          <ToggleGroupItem value="bold" aria-label="Toggle bold" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <BoldIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <ItalicIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Toggle underline" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <UnderlineIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className='mb-2'>
        <p className='mb-1'>Default</p>
        <ToggleGroup type="multiple" size="default">
          <ToggleGroupItem value="bold" aria-label="Toggle bold" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <BoldIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <ItalicIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Toggle underline" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <UnderlineIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div>
        <p className='mb-1'>Large</p>
        <ToggleGroup type="multiple" size="lg">
          <ToggleGroupItem value="bold" aria-label="Toggle bold" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <BoldIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <ItalicIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Toggle underline" className="hover:bg-accent-alt hover:text-foreground data-[state=on]:bg-accent-alt border-input">
            <UnderlineIcon className="h-4 w-4 text-card-foreground" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  ),
};

/**
 * Use the `outline` variant to emphasizing the individuality of each button
 * while keeping them visually cohesive.
 */
export const Outline: Story = {
  args: {
    variant: "outline",
  },
};

/**
 * Use the `single` type to create exclusive selection within the button
 * group, allowing only one button to be active at a time.
 */
export const Single: Story = {
  args: {
    type: "single",
  },
};

/**
 * Toggle group with custom colored icons that fill and change stroke color when active.
 * This example shows multiple selection with outline variant and custom spacing.
 */
export const WithCustomColorAndSpacing: Story = {
  render: () => (
    <ToggleGroup type="multiple" variant="outline" spacing={2} size="sm">
      <ToggleGroupItem
        value="star"
        aria-label="Toggle star"
        className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-yellow-500 data-[state=on]:*:[svg]:stroke-yellow-500 hover:bg-accent-alt"
      >
        <Star className="mr-2 h-4 w-4" />
        Star
      </ToggleGroupItem>
      <ToggleGroupItem
        value="heart"
        aria-label="Toggle heart"
        className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-red-500 data-[state=on]:*:[svg]:stroke-red-500 hover:bg-accent-alt"
      >
        <Heart className="mr-2 h-4 w-4" />
        Heart
      </ToggleGroupItem>
      <ToggleGroupItem
        value="bookmark"
        aria-label="Toggle bookmark"
        className="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-blue-500 data-[state=on]:*:[svg]:stroke-blue-500 hover:bg-accent-alt"
      >
        <Bookmark className="mr-2 h-4 w-4" />
        Bookmark
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};
