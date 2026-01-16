import { expect, userEvent, waitFor, within } from "storybook/test";
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CalendarIcon } from "@c4/shad-icons"; 
import { Button } from '@c4/reactui/components/ui/Button'; 
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui/components/ui/avatar'; 

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@c4/reactui/components/ui/hover-card';

/**
 * For sighted users to preview content available behind a link.
 */
const meta = {
  title: "Components/Basic/HoverCard",
  component: HoverCard,
  tags: ["autodocs"],
  argTypes: {
    openDelay: {
      control: 'number',
      description:
        "Delay (in **milliseconds**) before the hover card opens after hovering over the trigger. Example: `100` = 100ms (0.1 seconds). Default: **100ms**.",
      defaultValue: 100,
    },
    closeDelay: {
      control: 'number',
      description:
        "Delay (in **milliseconds**) before the hover card closes after the cursor leaves the trigger or content. Example: `200` = 200ms (0.2 seconds). Default: **100ms**.",
      defaultValue: 100,
    },
  },
  args: {},
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger>Hover</HoverCardTrigger>
      <HoverCardContent side="top" className="text-sm">
        This is a basic hover card example. Hover over the trigger to see the content.
      </HoverCardContent>
    </HoverCard>
  ),
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof HoverCard>;


export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the hover card.
 */
export const Default: Story = {};

/**
 * Profile Card Preview - NextJS Example
 * Displays a compact profile card with avatar, title, description, and metadata.
 * Features responsive design with dark mode support and design tokens.
 */
export const ProfileCard: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <span className="font-medium text-primary-alt cursor-pointer">@nextjs</span>
      </HoverCardTrigger>
      <HoverCardContent 
        side="bottom"
        sideOffset={8}
        className="w-[334px] h-[116px] border rounded-md p-4 dark:bg-background [box-shadow:var(--shadow-default-md)] overflow-hidden"
      >
        <div className="flex gap-4 items-start h-full">
          <Avatar className="h-8 w-8 flex-shrink-0 mt-0.5">
            <AvatarImage src="https://github.com/nextjs.png" alt="@nextjs" />
            <AvatarFallback>NJ</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0 flex flex-col justify-start gap-1">
            <h4 className="font-semibold text-sm leading-tight text-foreground">@nextjs</h4>
            <p className="font-normal text-sm leading-tight text-foreground line-clamp-2">
              The React Framework – created and
            </p>
            <p  className="font-normal text-sm leading-tight text-foreground line-clamp-2">maintained by @vercel.</p>
            <div className="flex items-center gap-1.5 pt-0.5">
              <CalendarIcon className="h-4 w-4 stroke-card-foreground flex-shrink-0" />
              <span className="font-normal text-xs leading-tight text-muted-foreground">
                Joined December 2024
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};

/**
 * Use the `openDelay` and `closeDelay` props to control the delay before the
 * hover card opens and closes.
 */
export const Instant: Story = {
  args: {
    openDelay: 0,
    closeDelay: 0,
  },
};


/**
 * User Profile Preview.
 * This is the most common and illustrative use case for a Hover Card.
 * It demonstrates rich, formatted content with components like Avatar and Button.
 */
export const UserProfilePreview: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a 
          href="#" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-medium text-primary-alt hover:underline"
        >
         John Doe
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex justify-between gap-3">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="John Doe" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">John Doe</h4>
            <p className="text-sm">
              Creator of shadcn/ui. Building blocks for your React components.
            </p>
            <div className="flex items-center pt-2">
              <CalendarIcon className="mr-2 h-4 w-4" />
              <span className="text-xs text-muted-foreground whitespace-nowrap">Joined December 2022</span>
            </div>
          </div>
          <Button size="sm">Follow</Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};


/**
 * You can control the placement of the hover card.
 * Useful when the card needs to appear on a specific side (e.g., to not overlap a sidebar).
 */
export const ControlledPlacement: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 gap-8 p-8">
      <HoverCard {...args}>
        <HoverCardTrigger>Top</HoverCardTrigger>
        <HoverCardContent side="top">
          Content positioned on top
        </HoverCardContent>
      </HoverCard>
      
      <HoverCard {...args}>
        <HoverCardTrigger>Right</HoverCardTrigger>
        <HoverCardContent side="right">
          Content positioned on right
        </HoverCardContent>
      </HoverCard>
      
      <HoverCard {...args}>
        <HoverCardTrigger>Bottom</HoverCardTrigger>
        <HoverCardContent side="bottom">
          Content positioned on bottom
        </HoverCardContent>
      </HoverCard>
      
      <HoverCard {...args}>
        <HoverCardTrigger>Left</HoverCardTrigger>
        <HoverCardContent side="left">
          Content positioned on left
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
};

/**
 * Simple compact variation for glossary or definition popups.
 * Demonstrates minimal, unformatted text content.
 */
export const GlossaryDefinition: Story = {
  render: () => (
    <div className="text-lg">
      The quick <span className="underline decoration-dashed decoration-gray-400 cursor-help">
        <HoverCard>
          <HoverCardTrigger asChild>
            <span className="font-semibold text-foreground">brown fox</span>
          </HoverCardTrigger>
          <HoverCardContent className="w-48 text-sm p-3">
            <p className="font-medium">
              A placeholder phrase containing every letter of the alphabet.
            </p>
          </HoverCardContent>
        </HoverCard>
      </span> jumps over the lazy dog.
    </div>
  ),
};

export const ShouldShowOnHover: Story = {
  name: "when hovering over trigger, should show hover card content",
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("Hover over the trigger element", async () => {
      const trigger = canvasElement.querySelector('[data-slot="hover-card-trigger"]');
      if (trigger) await userEvent.hover(trigger);
      await waitFor(() =>
        expect(
          canvasElement.ownerDocument.body.querySelector(
            "[data-radix-popper-content-wrapper]",
          ),
        ).toBeVisible(),
      );
    });
    await step("Unhover the trigger element", async () => {
      const trigger = canvasElement.querySelector('[data-slot="hover-card-trigger"]');
      if (trigger) await userEvent.unhover(trigger);
      await waitFor(() =>
        expect(
          canvasElement.ownerDocument.body.querySelector(
            "[data-radix-popper-content-wrapper]",
          ),
        ).toBeNull(),
      );
    });
  },
};
