import type { Meta, StoryObj } from '@storybook/react-vite';
import { PlusIcon } from "@c4/shad-icons";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@c4/reactui/components/ui/tooltip';
import { expect, userEvent, waitFor, within } from "storybook/test";

/**
 * A popup that displays information related to an element when the element
 * receives keyboard focus or the mouse hovers over it.
 */
const meta: Meta<typeof TooltipContent> = {
  title: "Components/Basic/Tooltip",
  component: TooltipContent,
  tags: ["autodocs"],
  argTypes: {
    side: {
      options: ["top", "bottom", "left", "right"],
      control: {
        type: "radio",
      },
    },
    children: {
      control: "text",
    },
    sideOffset: {
      control: { type: "number" },
      description:
        "Adjusts the distance (in pixels) between the tooltip and the trigger element. Use this to fine-tune spacing for better visual alignment.",
    },

  },
  args: {
    side: "top",
    children: "Add to library",
  },
  parameters: {
    layout: "centered",
  },
  render: (args) => (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger>
          <PlusIcon className="h-4 w-4" />
          <span className="sr-only">Add</span>
        </TooltipTrigger>
        <TooltipContent {...args} />
      </Tooltip>
    </TooltipProvider>
  ),
} satisfies Meta<typeof TooltipContent>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the tooltip.
 */
export const Default: Story = {};

/**
 * Use the `bottom` side to display the tooltip below the element.
 */
export const Bottom: Story = {
  args: {
    side: "bottom",
  },
};

/**
 * Use the `left` side to display the tooltip to the left of the element.
 */
export const Left: Story = {
  args: {
    side: "left",
  },
};

/**
 * Use the `right` side to display the tooltip to the right of the element.
 */
export const Right: Story = {
  args: {
    side: "right",
  },
};


/**
 * Use this variant to delay tooltip appearance for 1.5 seconds after hovering.
 */
export const LongDelay: Story = {
  render: (args) => (
    <TooltipProvider>
      <Tooltip delayDuration={1500}>
        <TooltipTrigger>
          <PlusIcon className="h-4 w-4" />
          <span className="sr-only">Add</span>
        </TooltipTrigger>
        <TooltipContent {...args} />
      </Tooltip>
    </TooltipProvider>
  ),
  args: {
    side: "top",
    children: "This tooltip appears after a short delay",
  },
};



/**
 * Demonstrates how the tooltip handles long text with wrapping and max-width constraints.
 */
export const LongContent: Story = {
  args: {
    side: "left",
    children:
      "This is an example of a tooltip with a very long content message that demonstrates text wrapping, max-width constraints, and proper readability across different screen sizes.",
  },
  render: (args) => (
    <div className="relative overflow-visible p-10">
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-1">
              <PlusIcon className="h-4 w-4" /> Hover me
            </button>
          </TooltipTrigger>
          <TooltipContent
            {...args}
            className="max-w-xs text-sm leading-snug break-words"
          />
        </Tooltip>
      </TooltipProvider>
    </div>
  ),
};

/**
 * Demonstrates a tooltip with rich custom content such as icons, avatars, and formatted text.
 * Useful for showing detailed info (e.g., user cards, action hints).
 */
export const WithCustomContent: Story = {
  render: (args) => (
    <div className="relative overflow-visible p-10">
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-1">
              <PlusIcon className="h-4 w-4" /> Hover for details
            </button>
          </TooltipTrigger>
          <TooltipContent
            {...args}
            className="flex items-center gap-3 p-3 max-w-sm rounded-md bg-white shadow-md border border-gray-100 [&>span]:hidden"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                <PlusIcon className="h-4 w-4 text-blue-600" />
              </div>
              <div className="text-sm leading-tight">
                <p className="font-semibold text-gray-900">Add to Library</p>
                <p className="text-gray-500 text-xs">
                  Instantly save this item to your collection.
                </p>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  ),
};



export const ShouldShowOnHover: Story = {
  name: "when hovering over trigger, should show hover tooltip content",
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);
    const triggerBtn = await canvasBody.findByRole("button", { name: /add/i });

    await step("hover over trigger", async () => {
      await userEvent.hover(triggerBtn);
      await waitFor(() =>
        expect(
          canvasElement.ownerDocument.body.querySelector(
            "[data-radix-popper-content-wrapper]",
          ),
        ).toBeVisible(),
      );
    });

    await step("unhover trigger", async () => {
      await userEvent.unhover(triggerBtn);
      await waitFor(() => {
        const tooltipElement = canvasElement.ownerDocument.body.querySelector(
          "[data-radix-popper-content-wrapper]",
        );
        expect(tooltipElement).toBeNull();
      });
    });
  },
};
