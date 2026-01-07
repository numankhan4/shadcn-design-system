import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRightIcon, MoreHorizontalIcon } from "@c4/shad-icons";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@c4/reactui/components/ui/popover";
import { expect, userEvent, within } from "storybook/test";
import { Button} from '@c4/reactui/components/ui/Button';
import { Label } from '@c4/reactui/components/ui/label';
import {Input } from '@c4/reactui/components/ui/Input';

/**
 * Displays rich content in a portal, triggered by a button.
 */
const meta = {
  title: "Components/Basic/Popover",
  component: Popover,
  tags: ["autodocs"],
  argTypes: {},

  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild><Button variant="outline">Open</Button></PopoverTrigger>
      <PopoverContent>Place content for the popover here.</PopoverContent>
    </Popover>
  ),
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Popover>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the popover.
 */
export const Default: Story = {};



/** Popover with proper formated content having input labesls and fields */

export const Formatted: Story = {
  render: (args) => (
        <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="leading-none font-medium">Dimensions</h4>
            <p className="text-muted-foreground text-sm">
              Set the dimensions for the layer.
            </p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="width">Width</Label>
              <Input
                id="width"
                defaultValue="100%"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="maxWidth">Max. width</Label>
              <Input
                id="maxWidth"
                defaultValue="300px"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="height">Height</Label>
              <Input
                id="height"
                defaultValue="25px"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="maxHeight">Max. height</Label>
              <Input
                id="maxHeight"
                defaultValue="none"
                className="col-span-2 h-8"
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
};


/**
 * Variation demonstrating controlled side and alignment placement.
 * Useful when the trigger is near the edge of the screen or needs precise positioning.
 */
export const ControlledPlacement: Story = {
  render: (args) => (
    <div className="flex h-40 items-center">
      <Popover {...args}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="text-sm">
            Top-End Popover <ArrowRightIcon className="ml-2 h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent side="top" align="end" className="w-64 text-sm">
          <p className="font-medium mb-1">Placement: Top & End</p>
          This popover is explicitly set to appear above the trigger and align with its right edge.
        </PopoverContent>
      </Popover>
    </div>
  ),
};

/**
 * Utility menu popover, often used for "..." or "kebab" menus for inline actions.
 * It demonstrates unpadded content and a tight layout.
 */
export const UtilityMenu: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        {/* Use an IconButton for the trigger */}
        <Button variant="outline" size="icon">
          <MoreHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open actions</span>
        </Button>
      </PopoverTrigger>
      {/* Remove padding and ensure tight grouping */}
      <PopoverContent className="w-40 p-1">
        <div className="grid">
          <Button variant="ghost" className="justify-start px-2 h-8">
            View Details
          </Button>
          <Button variant="ghost" className="justify-start px-2 h-8">
            Edit Item
          </Button>
          <Button variant="ghost" className="justify-start px-2 h-8 text-red-500 hover:text-red-500 hover:bg-red-50">
            Delete Item
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

export const ShouldOpenClose: Story = {
  name: "when clicking the trigger, should open and close the popover",
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("click the trigger to open the popover", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      expect(await canvasBody.findByRole("dialog")).toBeInTheDocument();
    });

    await step("click the trigger to close the popover", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      expect(await canvasBody.findByRole("dialog")).toHaveAttribute(
        "data-state",
        "closed",
      );
    });
  },
};
