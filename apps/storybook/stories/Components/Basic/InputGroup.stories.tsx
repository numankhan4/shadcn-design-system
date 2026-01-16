import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@c4/reactui/components/ui/input-group";
import {
  ButtonGroup,
  ButtonGroupText,
} from "@c4/reactui/components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@c4/reactui/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@c4/reactui/components/ui/tooltip";
import {
  SearchIcon,
  MailIcon,
  CreditCardIcon,
  CheckIcon,
  InfoIcon,
  StarIcon,
  ChevronDown,
  Link2Icon,
  CopyIcon,
} from "@c4/shad-icons";
import { Separator } from "@c4/reactui/components/ui/separator";
import { Label } from "@c4/reactui/components/ui/label";
import { Spinner } from "@c4/reactui/components/ui/spinner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@c4/reactui/components/ui/popover";

const meta: Meta<typeof InputGroup> = {
  title: "Components/Basic/Input Group",
  component: InputGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A flexible input group component for displaying additional information or actions to an input or textarea. Supports icons, text, buttons, and other content with proper focus state handling.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// 1. DEFAULT EXAMPLE
// ============================================================================

export const Default: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="example.com" className="!pl-1" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger asChild>
              <InputGroupButton className="rounded-full" size="icon-xs" aria-label="More information">
                <InfoIcon className="h-4 w-4" strokeWidth={2} />
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent>This is content in a tooltip.</TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Ask, Search or Chat..." />
        <InputGroupAddon align="block-end">
          <InputGroupButton
            variant="outline"
            className="rounded-full"
            size="icon-xs"
            aria-label="Add attachment"
          >
            <span>+</span>
          </InputGroupButton>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton className="rounded-md" variant="ghost">Auto</InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="top"
              align="start"
              className="[--radius:0.95rem]"
            >
              <DropdownMenuItem>Auto</DropdownMenuItem>
              <DropdownMenuItem>Agent</DropdownMenuItem>
              <DropdownMenuItem>Manual</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <InputGroupText className="ml-auto">52% used</InputGroupText>
          <Separator orientation="vertical" className="!h-4" />
          <InputGroupButton
            variant="default"
            className="rounded-full"
            size="icon-xs"
            disabled
          >
            <span>↑</span>
            <span className="sr-only">Send</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="@shadcn" />
        <InputGroupAddon align="inline-end">
          <div className="bg-primary text-primary-foreground flex size-4 items-center justify-center rounded-full">
            <CheckIcon className="size-3" strokeWidth={3} />
          </div>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Default input group example showcasing various configurations: search with result count, URL input with tooltip, textarea with dropdown and status, and verified status indicator.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from "@c4/reactui";
import { SearchIcon, InfoIcon, CheckIcon } from "@c4/shad-icons";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@c4/reactui";
import { Tooltip, TooltipContent, TooltipTrigger } from "@c4/reactui";
import { Separator } from "@c4/reactui";

export function InputGroupDefault() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput placeholder="example.com" className="!pl-1" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger asChild>
              <InputGroupButton className="rounded-full" size="icon-xs">
                <InfoIcon className="h-4 w-4" strokeWidth={2} />
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent>This is content in a tooltip.</TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupTextarea placeholder="Ask, Search or Chat..." />
        <InputGroupAddon align="block-end">
          <InputGroupButton variant="outline" className="rounded-full" size="icon-xs">
            +
          </InputGroupButton>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton variant="ghost">Auto</InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start">
              <DropdownMenuItem>Auto</DropdownMenuItem>
              <DropdownMenuItem>Agent</DropdownMenuItem>
              <DropdownMenuItem>Manual</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <InputGroupText className="ml-auto">52% used</InputGroupText>
          <Separator orientation="vertical" className="!h-4" />
          <InputGroupButton variant="default" className="rounded-full" size="icon-xs" disabled>
            ↑ <span className="sr-only">Send</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput placeholder="@shadcn" />
        <InputGroupAddon align="inline-end">
          <div className="bg-primary text-primary-foreground flex size-4 items-center justify-center rounded-full">
            <CheckIcon className="size-3" strokeWidth={3} />
          </div>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// ============================================================================
// 2. ICON EXAMPLE
// ============================================================================

export const Icon: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput placeholder="Search..." aria-label="Search input" />
        <InputGroupAddon>
          <SearchIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          type="email"
          placeholder="Enter your email"
          aria-label="Email input"
        />
        <InputGroupAddon>
          <MailIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          placeholder="Card number"
          aria-label="Card number input"
        />
        <InputGroupAddon>
          <CreditCardIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <CheckIcon className="h-4 w-4 text-green-600" strokeWidth={2} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          placeholder="Card number"
          aria-label="Card number with indicators"
        />
        <InputGroupAddon align="inline-end">
          <StarIcon className="h-4 w-4" strokeWidth={2} />
          <InfoIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input groups with semantic icons for search, email, credit card, and status indicators. Icons use consistent 4×4 sizing (h-4 w-4) with 2px stroke width.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupInput } from "@c4/reactui";
import { SearchIcon, MailIcon, CreditCardIcon, CheckIcon, StarIcon, InfoIcon } from "@c4/shad-icons";

export function InputGroupIcon() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput placeholder="Search..." aria-label="Search input" />
        <InputGroupAddon>
          <SearchIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput type="email" placeholder="Enter your email" aria-label="Email input" />
        <InputGroupAddon>
          <MailIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput placeholder="Card number" aria-label="Card number input" />
        <InputGroupAddon>
          <CreditCardIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <CheckIcon className="h-4 w-4 text-green-600" strokeWidth={2} />
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput placeholder="Card number" aria-label="Card number with indicators" />
        <InputGroupAddon align="inline-end">
          <StarIcon className="h-4 w-4" strokeWidth={2} />
          <InfoIcon className="h-4 w-4" strokeWidth={2} />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// ============================================================================
// 3. TEXT EXAMPLE
// ============================================================================

export const Text: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          placeholder="0.00"
          step="0.01"
          aria-label="Price in USD"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>USD</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          placeholder="example.com"
          className="!pl-0.5"
          aria-label="Website URL"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          placeholder="Enter your username"
          aria-label="Username with domain"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@company.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Enter your message" maxLength={120} />
        <InputGroupAddon align="block-end">
          <InputGroupText className="text-muted-foreground text-xs">
            120 characters left
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input groups with text addons for currency symbols, domain extensions, email suffixes, and character counts. Text addons provide context and constraints for user input.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, InputGroupTextarea } from "@c4/reactui";

export function InputGroupText() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput type="number" placeholder="0.00" step="0.01" aria-label="Price in USD" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>USD</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" className="!pl-0.5" aria-label="Website URL" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput placeholder="Enter your username" aria-label="Username with domain" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@company.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupTextarea placeholder="Enter your message" maxLength={120} />
        <InputGroupAddon align="block-end">
          <InputGroupText className="text-muted-foreground text-xs">
            120 characters left
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// ============================================================================
// 4. BUTTON EXAMPLE
// ============================================================================

function ButtonExample() {
  const [isCopied, setIsCopied] = React.useState(false);
  const [isFavorite, setIsFavorite] = React.useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput placeholder="https://i2cinc.com/shadcn" readOnly aria-label="Shareable link" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Copy"
            title="Copy"
            size="icon-xs"
            className="rounded-md"
            onClick={() => {
              copyToClipboard("https://i2cinc.com/shadcn");
            }}
          >
            {isCopied ? <CheckIcon className="h-3 w-3" /> : <CopyIcon className="h-3 w-3" />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup  className="rounded-full">
        <Popover>
          <PopoverTrigger asChild>
            <InputGroupAddon>
              <InputGroupButton variant="secondary" className="rounded-full" size="icon-xs" aria-label="Connection security information">
                <InfoIcon/>
              </InputGroupButton>
            </InputGroupAddon>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="flex flex-col gap-1 rounded-md text-sm"
          >
            <p className="font-medium">Your connection is not secure.</p>
            <p>You should not enter any sensitive information on this site.</p>
          </PopoverContent>
        </Popover>
        <InputGroupAddon className="text-muted-foreground pl-1.5">
          https://
        </InputGroupAddon>
        <InputGroupInput id="input-secure-19" aria-label="Website URL with security check" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            onClick={() => setIsFavorite(!isFavorite)}
            size="icon-xs"
            className="rounded-full"
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <StarIcon
              data-favorite={isFavorite}
              className="data-[favorite=true]:fill-blue-600 data-[favorite=true]:stroke-blue-600 !rounded-full hover:bg-accent-alt"
              strokeWidth={isFavorite ? 0 : 2}
            />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Type to search..." aria-label="Search query input" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton  className="rounded-md" variant="secondary">Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

export const Button: Story = {
  render: () => <ButtonExample />,
  parameters: {
    docs: {
      description: {
        story:
          "Input groups with interactive buttons for copy, favorites, search, and security warnings. Demonstrates button variants (secondary, ghost, default) and size options.",
      },
      source: {
        code: `"use client"

import * as React from "react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@c4/reactui";
import { CheckIcon, InfoIcon, StarIcon, CopyIcon } from "@c4/shad-icons";
import { Popover, PopoverContent, PopoverTrigger } from "@c4/reactui";

export function InputGroupButtonExample() {
  const [isCopied, setIsCopied] = React.useState(false);
  const [isFavorite, setIsFavorite] = React.useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput placeholder="https://x.com/shadcn" readOnly />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Copy"
            title="Copy"
            size="icon-xs"
            className="rounded-md"
            onClick={() => copyToClipboard("https://x.com/shadcn")}
          >
            {isCopied ? <CheckIcon className="h-3 w-3" /> : <CopyIcon className="h-3 w-3" />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup className="rounded-full">
        <Popover>
          <PopoverTrigger asChild>
            <InputGroupAddon>
              <InputGroupButton variant="secondary" size="icon-xs">
                <InfoIcon className="rounded-md hover:bg-accent-alt" />
              </InputGroupButton>
            </InputGroupAddon>
          </PopoverTrigger>
          <PopoverContent align="start" className="flex flex-col gap-1 rounded-xl text-sm">
            <p className="font-medium">Your connection is not secure.</p>
            <p>You should not enter any sensitive information on this site.</p>
          </PopoverContent>
        </Popover>
        <InputGroupAddon className="text-muted-foreground pl-1.5">
          https://
        </InputGroupAddon>
        <InputGroupInput id="input-secure-19" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={() => setIsFavorite(!isFavorite)} size="icon-xs">
            <StarIcon
              className="h-4 w-4 data-[favorite=true]:fill-blue-600 data-[favorite=true]:stroke-blue-600 rounded-md hover:bg-accent-alt"
              data-favorite={isFavorite}
              strokeWidth={2}
            />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput placeholder="Type to search..." />
        <InputGroupAddon align="inline-end">
          <InputGroupButton className="rounded-md" variant="secondary">Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// ============================================================================
// 5. TOOLTIP EXAMPLE
// ============================================================================

export const TooltipExample: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput
          placeholder="Enter password"
          type="password"
          aria-label="Password input with help"
          aria-describedby="password-help"
        />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger asChild>
              <InputGroupButton
                variant="ghost"
                aria-label="Password requirements"
                size="icon-xs"
                 className="rounded-md"
              >
                <InfoIcon className="h-4 w-4" strokeWidth={2} />
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent id="password-help">
              <p>Password must be at least 8 characters</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          placeholder="Your email address"
          type="email"
          aria-label="Email input with help"
          aria-describedby="email-help"
        />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger asChild>
              <InputGroupButton
                variant="ghost"
                aria-label="Email help information"
                size="icon-xs"
                className="rounded-md"
              >
                <span className="text-xs">?</span>
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent id="email-help">
              <p>We&apos;ll use this to send you notifications</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          placeholder="Enter API key"
          aria-label="API key input with help"
          aria-describedby="api-help"
        />
        <Tooltip>
          <TooltipTrigger asChild>
            <InputGroupAddon>
              <InputGroupButton
                variant="ghost"
                aria-label="API key help"
                size="icon-xs"
                className="rounded-md"
              >
                <span className="text-xs">?</span>
              </InputGroupButton>
            </InputGroupAddon>
          </TooltipTrigger>
          <TooltipContent side="left" id="api-help">
            <p>Click for help with API keys</p>
          </TooltipContent>
        </Tooltip>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input groups with helpful tooltips providing additional context and requirements. Tooltips appear on button hover and include proper ARIA labels for accessibility.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@c4/reactui";
import { InfoIcon } from "@c4/shad-icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "@c4/reactui";

export function InputGroupTooltip() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput
          placeholder="Enter password"
          type="password"
          aria-label="Password input with help"
          aria-describedby="password-help"
        />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger asChild>
              <InputGroupButton variant="ghost" aria-label="Password requirements" size="icon-xs">
                <InfoIcon className="h-4 w-4" strokeWidth={2} />
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent id="password-help">
              <p>Password must be at least 8 characters</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// ============================================================================
// 6. TEXTAREA EXAMPLE
// ============================================================================

export const TextareaExample: Story = {
  render: () => (
    <div className="grid w-full max-w-lg gap-4">
      <InputGroup>
        <InputGroupTextarea
          id="textarea-code-32"
          placeholder="console.log('Hello, world!');"
          className="min-h-[200px] font-mono text-sm"
          aria-label="Code editor"
        />
        <InputGroupAddon align="block-end" className="border-t">
          <InputGroupText className="text-xs text-muted-foreground">
            Line 1, Column 1
          </InputGroupText>
          <InputGroupButton
            size="sm"
            className="ml-auto"
            variant="default"
            aria-label="Run code"
          >
            Run
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupAddon align="block-start" className="border-b">
          <InputGroupText className="font-mono font-medium text-xs">
            <span>JS</span>
            {" "}
            script.js
          </InputGroupText>
          <InputGroupButton
            className="ml-auto rounded-md"
            size="icon-xs"
            aria-label="Refresh"
            variant="ghost"
            >
            <span>↻</span>
          </InputGroupButton>
          <InputGroupButton
            className="rounded-md"
            variant="ghost"
            size="icon-xs"
            aria-label="Copy code"
          >
            <CopyIcon className="h-3 w-3" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Textarea input group with header and footer addons simulating a code editor interface. Demonstrates block-start and block-end alignment for vertical layouts.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@c4/reactui";

export function InputGroupTextareaExample() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <InputGroup>
        <InputGroupTextarea
          id="textarea-code-32"
          placeholder="console.log('Hello, world!');"
          className="min-h-[200px] font-mono text-sm"
          aria-label="Code editor"
        />
        <InputGroupAddon align="block-end" className="border-t">
          <InputGroupText className="text-xs text-muted-foreground">
            Line 1, Column 1
          </InputGroupText>
          <InputGroupButton size="sm" className="ml-auto" variant="default" aria-label="Run code">
            Run ↓
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupAddon align="block-start" className="border-b">
          <InputGroupText className="font-mono font-medium text-xs">
            JS script.js
          </InputGroupText>
          <InputGroupButton className="ml-auto" size="icon-xs" aria-label="Refresh" variant="ghost">
            ↻
          </InputGroupButton>
          <InputGroupButton variant="ghost" size="icon-xs" aria-label="Copy code">
            📋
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

// ============================================================================
// 7. LOADING SPINNER EXAMPLE
// ============================================================================

export const LoadingSpinner: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup data-disabled>
        <InputGroupInput
          placeholder="Searching..."
          disabled
          aria-label="Searching indicator"
        />
        <InputGroupAddon align="inline-end">
          <Spinner/>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup data-disabled>
        <InputGroupInput
          placeholder="Processing..."
          disabled
          aria-label="Processing indicator"
        />
        <InputGroupAddon>
          <Spinner/>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup >
        <InputGroupInput
          placeholder="Saving changes..."
          disabled
          aria-label="Saving indicator"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText className="text-xs text-foreground">Saving...</InputGroupText>
          <Spinner/>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          placeholder="Refreshing data..."
          disabled
          aria-label="Refreshing indicator"
        />
        <InputGroupAddon>
          <Spinner/>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText className="text-foreground text-xs">
            Please wait...
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input groups with loading spinners and disabled states. Use `data-disabled` attribute on the InputGroup to apply proper disabled styling to all addons.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@c4/reactui";

export function InputGroupSpinner() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup data-disabled>
        <InputGroupInput placeholder="Searching..." disabled aria-label="Searching indicator" />
        <InputGroupAddon align="inline-end">
          <div className="animate-spin text-sm" aria-label="Loading">⊙</div>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup data-disabled>
        <InputGroupInput placeholder="Processing..." disabled aria-label="Processing indicator" />
        <InputGroupAddon>
          <div className="animate-spin text-sm" aria-label="Loading">⊙</div>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup data-disabled>
        <InputGroupInput placeholder="Saving changes..." disabled aria-label="Saving indicator" />
        <InputGroupAddon align="inline-end">
          <InputGroupText className="text-xs text-foreground">Saving...</InputGroupText>
          <div className="animate-spin text-sm" aria-label="Loading">⊙</div>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup data-disabled>
        <InputGroupInput placeholder="Refreshing data..." disabled aria-label="Refreshing indicator" />
        <InputGroupAddon>
          <div className="animate-spin text-sm" aria-label="Loading">⊙</div>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText className="text-foreground text-xs">Please wait...</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// ============================================================================
// 8. LABEL EXAMPLE
// ============================================================================

export const LabelExample: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput
          id="email"
          placeholder="shadcn"
          aria-label="Username input"
        />
        <InputGroupAddon>
          <Label htmlFor="email" className="text-sm font-medium">
            @
          </Label>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          id="email-2"
          placeholder="shadcn@vercel.com"
          type="email"
          aria-label="Email address input"
        />
        <InputGroupAddon align="block-start">
          <Label htmlFor="email-2" className="text-foreground text-sm font-medium">
            Email
          </Label>
          <Tooltip>
            <TooltipTrigger asChild>
              <InputGroupButton
                variant="ghost"
                aria-label="Email help information"
                className="ml-auto rounded-full"
                size="icon-xs"
              >
                <InfoIcon className="h-4 w-4" strokeWidth={2} />
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent>
              <p>We&apos;ll use this to send you notifications</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input groups with label addons integrated as part of the group. Use `htmlFor` attribute to associate labels with inputs for better accessibility.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@c4/reactui";
import { InfoIcon } from "@c4/shad-icons";
import { Label } from "@c4/reactui";
import { Tooltip, TooltipContent, TooltipTrigger } from "@c4/reactui";

export function InputGroupLabel() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput id="email" placeholder="shadcn" aria-label="Username input" />
        <InputGroupAddon>
          <Label htmlFor="email" className="text-sm font-medium">@</Label>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput
          id="email-2"
          placeholder="shadcn@vercel.com"
          type="email"
          aria-label="Email address input"
        />
        <InputGroupAddon align="block-start">
          <Label htmlFor="email-2" className="text-foreground text-sm font-medium">
            Email
          </Label>
          <Tooltip>
            <TooltipTrigger asChild>
              <InputGroupButton
                variant="ghost"
                aria-label="Email help information"
                className="ml-auto rounded-full"
                size="icon-xs"
              >
                <InfoIcon className="h-4 w-4" strokeWidth={2} />
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent>
              <p>We&apos;ll use this to send you notifications</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// ============================================================================
// 9. DROPDOWN EXAMPLE
// ============================================================================

export const DropdownExample: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput
          placeholder="Enter file name"
          aria-label="File name input with options"
        />
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton
              className="rounded-md"
                variant="ghost"
                aria-label="File options menu"
                size="icon-xs"
              >
                <span className="text-sm">⋯</span>
              </InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="hover:!text-popover-foreground">Settings</DropdownMenuItem>
              <DropdownMenuItem className="hover:!text-popover-foreground">Copy path</DropdownMenuItem>
              <DropdownMenuItem className="hover:!text-popover-foreground">Open location</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup className="[--radius:1rem]">
        <InputGroupInput
          placeholder="Enter search query"
          aria-label="Search with filter"
        />
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton
                variant="ghost"
                className="!pr-1.5 text-xs"
                aria-label="Search filter dropdown"
              >
                Search In... <span className="text-xs"><ChevronDown/></span>
              </InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="[--radius:0.95rem]"
            >
              <DropdownMenuItem className="hover:!text-popover-foreground">Documentation</DropdownMenuItem>
              <DropdownMenuItem className="hover:!text-popover-foreground">Blog Posts</DropdownMenuItem>
              <DropdownMenuItem className="hover:!text-popover-foreground">Changelog</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input groups with dropdown menu buttons for contextual actions and filtering options. Demonstrates custom border radius customization with `[--radius]`.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@c4/reactui";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@c4/reactui";

export function InputGroupDropdown() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder="Enter file name" aria-label="File name input with options" />
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton variant="ghost" aria-label="File options menu" size="icon-xs">
                ⋯
              </InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Copy path</DropdownMenuItem>
              <DropdownMenuItem>Open location</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup className="[--radius:1rem]">
        <InputGroupInput placeholder="Enter search query" aria-label="Search with filter" />
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton
                variant="ghost"
                className="!pr-1.5 text-xs"
                aria-label="Search filter dropdown"
              >
                Search In... ▼
              </InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="[--radius:0.95rem]">
              <DropdownMenuItem>Documentation</DropdownMenuItem>
              <DropdownMenuItem>Blog Posts</DropdownMenuItem>
              <DropdownMenuItem>Changelog</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// ============================================================================
// 10. CUSTOM INPUT EXAMPLE
// ============================================================================

export const CustomInput: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <textarea
          data-slot="input-group-control"
          className="flex min-h-16 w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:ring-0 dark:bg-transparent md:text-sm"
          placeholder="Autoresize textarea..."
          aria-label="Custom textarea with submit"
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton
            className="ml-auto"
            size="sm"
            variant="default"
            aria-label="Submit textarea"
          >
            Submit
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input group with custom native textarea element integrated with InputGroup components. Shows how to use non-InputGroupTextarea HTML elements with proper `data-slot` attribute.",
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupButton } from "@c4/reactui";

export function InputGroupCustom() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <textarea
          data-slot="input-group-control"
          className="flex min-h-16 w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:ring-0 dark:bg-transparent md:text-sm"
          placeholder="Autoresize textarea..."
          aria-label="Custom textarea with submit"
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton
            className="ml-auto"
            size="sm"
            variant="default"
            aria-label="Submit textarea"
          >
            Submit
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

// ============================================================================
// 11. BUTTON GROUP EXAMPLE
// ============================================================================

export const ButtonGroupExample: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-6">
      <ButtonGroup>
        <ButtonGroupText asChild className="bg-accent-alt !border-[var(--input)]">
          <Label htmlFor="url">https://</Label>
        </ButtonGroupText>
        <InputGroup>
          <InputGroupInput id="url" placeholder="example" />
          <InputGroupAddon align="inline-end">
            <Link2Icon className="h-4 w-4" strokeWidth={2} />
          </InputGroupAddon>
        </InputGroup>
        <ButtonGroupText className="bg-accent-alt !border-[var(--input)]">.com</ButtonGroupText>
      </ButtonGroup>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input group integrated with button group for creating connected input controls. Useful for URL builders, domain inputs, and similar grouped inputs.",
      },
      source: {
        code: `import { ButtonGroup, ButtonGroupText } from "@c4/reactui";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@c4/reactui";
import { Link2Icon } from "@c4/shad-icons";
import { Label } from "@c4/reactui";

export function InputGroupButtonGroup() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <ButtonGroup>
        <ButtonGroupText asChild className="bg-accent-alt !border-[var(--input)]">
          <Label htmlFor="url">https://</Label>
        </ButtonGroupText>
        <InputGroup>
          <InputGroupInput id="url" placeholder="example" />
          <InputGroupAddon align="inline-end">
            <Link2Icon className="h-4 w-4" strokeWidth={2} />
          </InputGroupAddon>
        </InputGroup>
        <ButtonGroupText className="bg-accent-alt !border-[var(--input)]">.com</ButtonGroupText>
      </ButtonGroup>
    </div>
  );
}`,
      },
    },
  },
};
