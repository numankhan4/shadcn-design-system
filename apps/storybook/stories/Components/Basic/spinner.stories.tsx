import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpIcon } from "@c4/shad-icons";
import { cn } from '@c4/reactui/lib/utils';

import { Badge } from "@c4/reactui/components/ui/badge";
import { Button } from "@c4/reactui/components/ui/Button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@c4/reactui/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
} from "@c4/reactui/components/ui/input-group";
import {
  Item,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@c4/reactui/components/ui/item";
import { Spinner } from "@c4/reactui/components/ui/spinner";

/**
 * An indicator that can be used to show a loading state.
 */
const meta: Meta<typeof Spinner> = {
  title: "Components/Basic/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default spinner with payment processing example.
 */
export const WithItem: Story = {
  render: (args) => (
    <div className="flex w-full max-w-xs flex-col gap-4 [--radius:1rem]">
      <Item variant="muted">
        <ItemMedia>
          <Spinner {...args} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle className="line-clamp-1">Processing payment...</ItemTitle>
        </ItemContent>
        <ItemContent className="flex-none justify-end">
          <span className="text-sm tabular-nums">$100.00</span>
        </ItemContent>
      </Item>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Default spinner used in an item component to indicate a loading state during payment processing.",
      },
      source: {
        code: `import { Spinner } from "@/components/ui/spinner";
import { Item, ItemMedia, ItemContent, ItemTitle } from "@/components/ui/item";

export default function SpinnerWithItem() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Item variant="muted">
        <ItemMedia>
          <Spinner />
        </ItemMedia>
        <ItemContent>
          <ItemTitle className="line-clamp-1">Processing payment...</ItemTitle>
        </ItemContent>
        <ItemContent className="flex-none justify-end">
          <span className="text-sm tabular-nums">$100.00</span>
        </ItemContent>
      </Item>
    </div>
  );
}`,
      },
    },
  },
};

/**
 * Add a spinner to a button to indicate a loading state.
 */
export const WithButton: Story = {
  render: (args) => (
    <div className="flex  items-center gap-4">
      <Button disabled size="sm">
        <Spinner {...args} />
        Loading...
      </Button>
      <Button variant="outline" disabled size="sm">
        <Spinner />
        Please wait
      </Button>
      <Button variant="secondary" disabled size="sm">
        <Spinner />
        Processing
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Spinners used inside buttons to indicate loading states for different button variants.",
      },
      source: {
        code: `import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

export default function SpinnerWithButton() {
  return (
    <div className="flex items-center gap-4">
      <Button disabled size="sm">
        <Spinner />
        Loading...
      </Button>
      <Button variant="outline" disabled size="sm">
        <Spinner />
        Please wait
      </Button>
      <Button variant="secondary" disabled size="sm">
        <Spinner />
        Processing
      </Button>
    </div>
  );
}`,
      },
    },
  },
};

/**
 * You can also use a spinner inside a badge.
 */
export const WithBadge: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Badge className="rounded-3xl">
        <Spinner {...args} />
        Syncing
      </Badge>
      <Badge variant="secondary" className="rounded-3xl">
        <Spinner />
        Updating
      </Badge>
      <Badge variant="outline" className="rounded-3xl">
        <Spinner />
        Processing
      </Badge>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Spinners displayed inside badge components to show active states or loading indicators.",
      },
      source: {
        code: `import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";

export default function SpinnerWithBadge() {
  return (
    <div className="flex items-center gap-4">
      <Badge className="rounded-3xl">
        <Spinner />
        Syncing
      </Badge>
      <Badge variant="secondary" className="rounded-3xl">
        <Spinner />
        Updating
      </Badge>
      <Badge variant="outline" className="rounded-3xl">
        <Spinner />
        Processing
      </Badge>
    </div>
  );
}`,
      },
    },
  },
};

/**Use the size-* utility class to change the size of the spinner. */
export const Size: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Spinner className="size-3" />
      <Spinner className="size-4" />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates different sizes of the spinner using Tailwind CSS size utilities.",
      },
      source: {
        code: `import { Spinner } from "@/components/ui/spinner";

export default function SpinnerSize() {
  return (
    <div className="flex items-center gap-6">
      <Spinner className="size-3" />
      <Spinner className="size-4" />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  );
}`,
      },
    },
  },
};

/**Use the text- utility class to change the color of the spinner.  */
export const Color: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Spinner className="size-6 text-red-500" />
      <Spinner className="size-6 text-green-500" />
      <Spinner className="size-6 text-blue-500" />
      <Spinner className="size-6 text-yellow-500" />
      <Spinner className="size-6 text-purple-500" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates different colors for the spinner using Tailwind CSS text color utilities.",
      },
      source: {
        code: `import { Spinner } from "@/components/ui/spinner";

export default function SpinnerColor() {
  return (
    <div className="flex items-center gap-6">
      <Spinner className="size-6 text-red-500" />
      <Spinner className="size-6 text-green-500" />
      <Spinner className="size-6 text-blue-500" />
      <Spinner className="size-6 text-yellow-500" />
      <Spinner className="size-6 text-purple-500" />
    </div>
  );
}`,
      },
    },
  },
};

/**
 * Input Group can have spinners inside InputGroupAddon.
 */
export const WithInputGroup: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <InputGroup>
        <InputGroupInput placeholder="Send a message..." disabled />
        <InputGroupAddon align="inline-end">
          <Spinner {...args} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Send a message..." disabled />
        <InputGroupAddon align="block-end">
          <Spinner /> Validating...
          <InputGroupButton className="ml-auto" variant="default">
            <ArrowUpIcon />
            <span className="sr-only">Send</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Spinners integrated into input groups to show loading or validation states.",
      },
      source: {
        code: `import { Spinner } from "@/components/ui/spinner";
import { InputGroup, InputGroupInput, InputGroupTextarea, InputGroupAddon, InputGroupButton } from "@/components/ui/input-group";
import { ArrowUpIcon } from "@c4/shad-icons";

export default function SpinnerWithInputGroup() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <InputGroup>
        <InputGroupInput placeholder="Send a message..." disabled />
        <InputGroupAddon align="inline-end">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Send a message..." disabled />
        <InputGroupAddon align="block-end">
          <Spinner /> Validating...
          <InputGroupButton className="ml-auto" variant="default">
            <ArrowUpIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

/**
 * Spinner used in Empty component for loading states.
 */
export const WithEmpty: Story = {
  render: (args) => (
    <Empty className="w-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner {...args} />
        </EmptyMedia>
        <EmptyTitle>Processing your request</EmptyTitle>
        <EmptyDescription>
          Please wait while we process your request. Do not refresh the page.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Cancel
        </Button>
      </EmptyContent>
    </Empty>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Spinner displayed in an empty state component to indicate a processing or loading state.",
      },
      source: {
        code: `import { Spinner } from "@/components/ui/spinner";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

export default function SpinnerWithEmpty() {
  return (
    <Empty className="w-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner />
        </EmptyMedia>
        <EmptyTitle>Processing your request</EmptyTitle>
        <EmptyDescription>
          Please wait while we process your request. Do not refresh the page.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Cancel
        </Button>
      </EmptyContent>
    </Empty>
  );
}`,
      },
    },
  },
};

/**
 * Custom ring spinner variant.
 * A custom ring-style spinner using Tailwind color classes for theme-aware colors.
 * - Background ring: stroke-muted (automatically light/dark aware)
 * - Active arc: stroke-primary (automatically light/dark aware)
 * Uses Tailwind design system colors that adapt to light/dark/high-contrast themes.
 * Follows the Spinner component pattern.
 */
export const CustomRing: Story = {
  render: (args) => {
    // Ring spinner SVG component with Tailwind stroke classes
    const RingSpinner = ({ className = "" }: { className?: string }) => (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("animate-spin", className)}
      >
        {/* Background ring - uses stroke-primary with low opacity */}
        <circle
          cx="20"
          cy="20"
          r="18"
          className="stroke-opacity-primary-10"
          strokeWidth="4"
          fill="none"
        />
        {/* Active arc segment - uses stroke-primary for consistent theme-aware color */}
        <circle
          cx="20"
          cy="20"
          r="18"
          className="stroke-primary-alt"
          strokeWidth="4"
          strokeDasharray="8 105.96"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );

    return (
      <div className="flex items-center gap-6">
        <RingSpinner className="size-8" />
        <Spinner className="size-8 text-opacity-primary-60" />
        <svg
          viewBox="0 0 40 40"
          className={cn("animate-spin", "size-8")}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          <rect
            x="18.3333"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="18.3333"
            y="30"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 0 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="30"
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 30 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="4.67938"
            y="7.03632"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 4.67938 7.03632)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="25.8925"
            y="28.2496"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 25.8925 28.2496)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="7.03632"
            y="35.3206"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 7.03632 35.3206)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="28.2495"
            y="14.1074"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 28.2495 14.1074)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          viewBox="0 0 40 40"
          className={cn("animate-spin", "size-8")}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          <rect
            x="18.3333"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-30"
            fillOpacity="0.6"
          />
          <rect
            x="18.3333"
            y="30"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-30"
            fillOpacity="0.6"
          />
          <rect
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 0 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-30"
            fillOpacity="0.6"
          />
          <rect
            x="30"
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 30 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-30"
            fillOpacity="0.6"
          />
          <rect
            x="4.67938"
            y="7.03632"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 4.67938 7.03632)"
            fill="currentColor"
            className="text-opacity-primary-30"
            fillOpacity="0.6"
          />
          <rect
            x="25.8925"
            y="28.2496"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 25.8925 28.2496)"
            fill="currentColor"
            className="text-opacity-primary-30"
            fillOpacity="0.6"
          />
          <rect
            x="7.03632"
            y="35.3206"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 7.03632 35.3206)"
            fill="currentColor"
            className="text-opacity-primary-30"
            fillOpacity="0.6"
          />
          <rect
            x="28.2495"
            y="14.1074"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 28.2495 14.1074)"
            fill="currentColor"
            className="text-opacity-primary-30"
            fillOpacity="0.6"
          />
        </svg>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Custom ring spinner with different visual styles. Uses stroke-primary for theme-aware colors that automatically adapt to light and dark modes.",
      },
      source: {
        code: `import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/utils/cn";

export default function SpinnerCustomRing() {
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 40 40" className={cn("animate-spin", "size-8")} xmlns="http://www.w3.org/2000/svg" fill="none">
        <circle cx="20" cy="20" r="18" className="stroke-primary" strokeWidth="4" fill="none" opacity="0.2" />
        <circle cx="20" cy="20" r="18" className="stroke-primary" strokeWidth="4" strokeDasharray="8 105.96" strokeLinecap="round" fill="none" />
      </svg>
      <Spinner className="size-8 text-opacity-primary-60" />
      <svg viewBox="0 0 40 40" className={cn("animate-spin", "size-8")} xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect x="18.3333" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect x="18.3333" y="30" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 0 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="30" y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 30 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="4.67938" y="7.03632" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 4.67938 7.03632)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="25.8925" y="28.2496" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 25.8925 28.2496)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="7.03632" y="35.3206" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 7.03632 35.3206)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="28.2495" y="14.1074" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 28.2495 14.1074)" fill="currentColor" fillOpacity="0.6"/>
      </svg>
      <svg viewBox="0 0 40 40" className={cn("animate-spin", "size-8")} xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect x="18.3333" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.3"/>
        <rect x="18.3333" y="30" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.3"/>
        <rect y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 0 21.6667)" fill="currentColor" fillOpacity="0.3"/>
        <rect x="30" y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 30 21.6667)" fill="currentColor" fillOpacity="0.3"/>
        <rect x="4.67938" y="7.03632" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 4.67938 7.03632)" fill="currentColor" fillOpacity="0.3"/>
        <rect x="25.8925" y="28.2496" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 25.8925 28.2496)" fill="currentColor" fillOpacity="0.3"/>
        <rect x="7.03632" y="35.3206" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 7.03632 35.3206)" fill="currentColor" fillOpacity="0.3"/>
        <rect x="28.2495" y="14.1074" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 28.2495 14.1074)" fill="currentColor" fillOpacity="0.3"/>
      </svg>
    </div>
  );
}`,
      },
    },
  },
};

/**
 * Dot ring spinner variant.
 * Uses an SVG file (spinner-dots.svg) with 8 rotating bars.
 * The SVG is wrapped with animate-spin class for smooth rotation.
 * Uses design token colors that adapt to light/dark themes.
 */
export const DotRing: Story = {
  render: (args) => {
    return (
      <div className="flex items-center gap-6">
        <svg
          viewBox="0 0 40 40"
          className={cn("animate-spin", "size-3")}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          <rect
            x="18.3333"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="18.3333"
            y="30"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 0 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="30"
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 30 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="4.67938"
            y="7.03632"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 4.67938 7.03632)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="25.8925"
            y="28.2496"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 25.8925 28.2496)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="7.03632"
            y="35.3206"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 7.03632 35.3206)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="28.2495"
            y="14.1074"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 28.2495 14.1074)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          viewBox="0 0 40 40"
          className={cn("animate-spin", "size-4")}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          <rect
            x="18.3333"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="18.3333"
            y="30"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 0 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="30"
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 30 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="4.67938"
            y="7.03632"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 4.67938 7.03632)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="25.8925"
            y="28.2496"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 25.8925 28.2496)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="7.03632"
            y="35.3206"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 7.03632 35.3206)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="28.2495"
            y="14.1074"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 28.2495 14.1074)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          viewBox="0 0 40 40"
          className={cn("animate-spin", "size-6")}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          <rect
            x="18.3333"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="18.3333"
            y="30"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 0 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="30"
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 30 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="4.67938"
            y="7.03632"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 4.67938 7.03632)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="25.8925"
            y="28.2496"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 25.8925 28.2496)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="7.03632"
            y="35.3206"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 7.03632 35.3206)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="28.2495"
            y="14.1074"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 28.2495 14.1074)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          viewBox="0 0 40 40"
          className={cn("animate-spin", "size-8")}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          <rect
            x="18.3333"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="18.3333"
            y="30"
            width="3.33333"
            height="10"
            rx="1.66667"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 0 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="30"
            y="21.6667"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-90 30 21.6667)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="4.67938"
            y="7.03632"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 4.67938 7.03632)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="25.8925"
            y="28.2496"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-45 25.8925 28.2496)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="7.03632"
            y="35.3206"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 7.03632 35.3206)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
          <rect
            x="28.2495"
            y="14.1074"
            width="3.33333"
            height="10"
            rx="1.66667"
            transform="rotate(-135 28.2495 14.1074)"
            fill="currentColor"
            className="text-opacity-primary-60"
            fillOpacity="0.6"
          />
        </svg>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dot ring spinner with 8 rotating bars in different sizes. Uses currentColor for theme-aware colors that automatically adapt to light and dark modes.",
      },
      source: {
        code: `import { cn } from "@/utils/cn";

export default function SpinnerDotRing() {
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 40 40" className={cn("animate-spin", "size-3")} xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect x="18.3333" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect x="18.3333" y="30" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 0 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="30" y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 30 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="4.67938" y="7.03632" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 4.67938 7.03632)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="25.8925" y="28.2496" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 25.8925 28.2496)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="7.03632" y="35.3206" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 7.03632 35.3206)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="28.2495" y="14.1074" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 28.2495 14.1074)" fill="currentColor" fillOpacity="0.6"/>
      </svg>
      <svg viewBox="0 0 40 40" className={cn("animate-spin", "size-4")} xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect x="18.3333" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect x="18.3333" y="30" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 0 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="30" y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 30 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="4.67938" y="7.03632" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 4.67938 7.03632)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="25.8925" y="28.2496" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 25.8925 28.2496)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="7.03632" y="35.3206" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 7.03632 35.3206)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="28.2495" y="14.1074" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 28.2495 14.1074)" fill="currentColor" fillOpacity="0.6"/>
      </svg>
      <svg viewBox="0 0 40 40" className={cn("animate-spin", "size-6")} xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect x="18.3333" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect x="18.3333" y="30" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 0 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="30" y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 30 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="4.67938" y="7.03632" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 4.67938 7.03632)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="25.8925" y="28.2496" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 25.8925 28.2496)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="7.03632" y="35.3206" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 7.03632 35.3206)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="28.2495" y="14.1074" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 28.2495 14.1074)" fill="currentColor" fillOpacity="0.6"/>
      </svg>
      <svg viewBox="0 0 40 40" className={cn("animate-spin", "size-8")} xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect x="18.3333" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect x="18.3333" y="30" width="3.33333" height="10" rx="1.66667" fill="currentColor" fillOpacity="0.6"/>
        <rect y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 0 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="30" y="21.6667" width="3.33333" height="10" rx="1.66667" transform="rotate(-90 30 21.6667)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="4.67938" y="7.03632" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 4.67938 7.03632)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="25.8925" y="28.2496" width="3.33333" height="10" rx="1.66667" transform="rotate(-45 25.8925 28.2496)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="7.03632" y="35.3206" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 7.03632 35.3206)" fill="currentColor" fillOpacity="0.6"/>
        <rect x="28.2495" y="14.1074" width="3.33333" height="10" rx="1.66667" transform="rotate(-135 28.2495 14.1074)" fill="currentColor" fillOpacity="0.6"/>
      </svg>
    </div>
  );
}`,
      },
    },
  },
};
