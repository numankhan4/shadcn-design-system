import type { Meta, StoryObj } from '@storybook/react';
import { AlertTriangleIcon, ArrowLeftIcon, ArrowRightIcon, AudioLinesIcon, BotIcon, BoxIcon, CheckIcon, ChevronDownIcon, CopyIcon, CropIcon, DownloadIcon, Edit2Icon, EllipsisIcon, ExternalLinkIcon, FilesIcon, HeartIcon, LassoIcon, MoreHorizontalIcon, MousePointerClickIcon, NotebookTextIcon, PlusIcon, SearchIcon, SettingsIcon, ShareIcon, SquareIcon, TrashIcon, UserRoundXIcon, VolumeOffIcon, ZoomInIcon, ZoomOutIcon } from "@c4/shad-icons";
import * as React from "react";

import { Button } from '../../../components/ui/Button';
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "../../../components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { Input } from "../../../components/ui/Input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../../../components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../../../components/ui/select";
import { Separator } from "../../../components/ui/separator";
import { Textarea } from "../../../components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../../components/ui/tooltip";

/**
 * A container that groups related buttons together with consistent styling.
 */
const meta: Meta<typeof ButtonGroup> = {
  title: "Components/Basic/Button Group",
  component: ButtonGroup,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A container that groups related buttons together with consistent styling.'
      }
    },
    // Visual testing configuration
    visualTest: {
      disable: false,
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01, // Allow 1% visual difference
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    }
  },
  args: {
  orientation: "horizontal",
  },
  
};

export default meta;

type Story = StoryObj<typeof ButtonGroup>;

/**
 * The default horizontal button group with related action buttons.
 */
export const Default: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">CopyIcon</Button>
      <Button variant="outline">PasteIcon</Button>
      <Button variant="outline">CutIcon</Button>
    </ButtonGroup>
  ),
};

export const sizes: Story = {
  render: () => (
     <div className="flex flex-col items-start gap-8">
      <ButtonGroup>
        <Button variant="outline" size="sm">
          Small
        </Button>
        <Button variant="outline" size="sm">
          Button
        </Button>
        <Button variant="outline" size="sm">
          Group
        </Button>
        <Button variant="outline" size="icon-sm">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Default</Button>
        <Button variant="outline">Button</Button>
        <Button variant="outline">Group</Button>
        <Button variant="outline" size="icon">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="lg">
          Large
        </Button>
        <Button variant="outline" size="lg">
          Button
        </Button>
        <Button variant="outline" size="lg">
          Group
        </Button>
        <Button variant="outline" size="icon-lg">
          <PlusIcon />
        </Button>
      </ButtonGroup>
    </div>
  ),
};

/**
 * Vertical orientation stacks buttons in a column layout.
 */
export const Orientation: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline" size="icon">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon">
        <MoreHorizontalIcon />
      </Button>
    </ButtonGroup>
  ),
  args: {
    orientation: "vertical",
  },
};

/**
 * Nest ButtonGroup components to create button groups with spacing.
 */
export const Nested: Story = {
  render: () => (
    <ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="sm">
          1
        </Button>
        <Button variant="outline" size="sm">
          2
        </Button>
        <Button variant="outline" size="sm">
          3
        </Button>
        <Button variant="outline" size="sm">
          4
        </Button>
        <Button variant="outline" size="sm">
          5
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="sm" aria-label="Previous">
          <ArrowLeftIcon />
        </Button>
        <Button variant="outline" size="sm" aria-label="Next">
          <ArrowRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
};

/**
 * Button group with separators to visually divide related button sections.
 */
export const WithSeparator: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="secondary" size="sm">
        Copy
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="sm">
        Paste
      </Button>
    </ButtonGroup>
  ),
};

/**
 * Create a split button group by adding two buttons separated by a separator.
 */
export const Split: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="secondary">Button</Button>
      <ButtonGroupSeparator />
      <Button size="icon" variant="secondary">
        <PlusIcon />
      </Button>
    </ButtonGroup>
  ),
};

/**
 * Wrap an Input component with buttons.
 */
export const WithInput: Story = {
  render: () => (
    <ButtonGroup>
      <Input placeholder="Search..." />
      <Button variant="outline" aria-label="Search">
        <SearchIcon />
      </Button>
  </ButtonGroup>
  ),
};

/**
 * Wrap an InputGroup component to create complex input layouts.
 */
export const WithInputGroup: Story = {
  render: () => {
    const [voiceEnabled, setVoiceEnabled] = React.useState(false);

    return (
      <TooltipProvider>
        <ButtonGroup className="[--radius:9999rem]">
          <ButtonGroup>
            <Button variant="outline" size="icon">
              <PlusIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <InputGroup>
              <InputGroupInput
                placeholder={
                  voiceEnabled
                    ? "Record and send audio..."
                    : "Send a message..."
                }
                disabled={voiceEnabled}
              />
              <InputGroupAddon align="inline-end">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <InputGroupButton
                      onClick={() => setVoiceEnabled(!voiceEnabled)}
                      size="icon-xs"
                      data-active={voiceEnabled}
                      className="data-[active=true]:bg-orange-100 data-[active=true]:text-orange-700 dark:data-[active=true]:bg-orange-800 dark:data-[active=true]:text-orange-100"
                      aria-pressed={voiceEnabled}
                    >
                      <AudioLinesIcon />
                    </InputGroupButton>
                  </TooltipTrigger>
                  <TooltipContent>Voice Mode</TooltipContent>
                </Tooltip>
              </InputGroupAddon>
            </InputGroup>
          </ButtonGroup>
        </ButtonGroup>
      </TooltipProvider>
    );
  },
};

/**
 * Create a split button group with a DropdownMenu component.
 */
export const WithDropdownMenu: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">FollowIcon</Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="!pl-2">
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="[--radius:1rem]">
          <DropdownMenuItem><VolumeOffIcon />Mute Conversation</DropdownMenuItem>
          <DropdownMenuItem> <CheckIcon />Mark as Read</DropdownMenuItem>
          <DropdownMenuItem><AlertTriangleIcon />Report Conversation</DropdownMenuItem>
          <DropdownMenuItem><UserRoundXIcon />Block User</DropdownMenuItem>
          <DropdownMenuItem><ShareIcon />Share Conversation</DropdownMenuItem>
          <DropdownMenuItem> <CopyIcon />Copy Conversation</DropdownMenuItem>
          <DropdownMenuItem className="text-destructive focus:text-destructive">
           <TrashIcon /> Delete Conversation
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  ),
};

/**
 * Pair with a Select component.
 */
export const WithSelect: Story = {
  render: () => {
    const [currency, setCurrency] = React.useState("$");

    const CURRENCIES = [
      { value: "$", label: "US Dollar" },
      { value: "€", label: "Euro" },
      { value: "£", label: "British Pound" },
    ];

    return (
      <ButtonGroup>
      <ButtonGroup>
        <Select value={currency} onValueChange={setCurrency}>
          <SelectTrigger className="font-mono">{currency}</SelectTrigger>
          <SelectContent className="min-w-24">
            {CURRENCIES.map((currency) => (
              <SelectItem key={currency.value} value={currency.value}>
                {currency.value}{" "}
                <span className="text-muted-foreground">{currency.label}</span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input placeholder="10.00" pattern="[0-9]*" />
      </ButtonGroup>
      <ButtonGroup>
        <Button aria-label="Send" size="icon" variant="outline">
          <ArrowRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
    );
  },
};

/**
 * Use with a Popover component.
 */
export const WithPopover: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">
        <BotIcon /> Copilot
      </Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Open Popover">
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="rounded-xl p-0 text-sm">
          <div className="px-4 py-3">
            <div className="text-sm font-medium">Agent Tasks</div>
          </div>
          <Separator />
          <div className="p-4 text-sm *:[p:not(:last-child)]:mb-2">
            <Textarea
              placeholder="Describe your task in natural language."
              className="mb-4 resize-none"
            />
            <p className="font-medium">Start a new task with CopilotIcon</p>
            <p className="text-muted-foreground">
              Describe your task in natural language. Copilot will work in the
              background and open a pull request for your review.
            </p>
          </div>
        </PopoverContent>
      </Popover>
    </ButtonGroup>
  ),
};

/**
 * Shadcn Studio-inspired button group variants showcasing different styles and use cases. 
 * These variants demonstrate split buttons, icon combinations, zoom controls, and navigation patterns.
 */
export const OtherVariations: Story = {
  render: () => {
    // Variant 2: Like state
    const [likes, setLikes] = React.useState(45);
    const [isLiked, setIsLiked] = React.useState(false);

    const handleLike = () => {
      if (isLiked) {
        setLikes(likes - 1);
      } else {
        setLikes(likes + 1);
      }
      setIsLiked(!isLiked);
    };

    // Variant 6: Zoom controls
    const [zoom, setZoom] = React.useState(95);
    const [zoomStep, setZoomStep] = React.useState(5);

    const handleZoomIn = () => setZoom(Math.min(200, zoom + zoomStep));
    const handleZoomOut = () => setZoom(Math.max(10, zoom - zoomStep));

    return (
      <div className="flex flex-col items-center gap-12">
        {/* Variant 1: Split Button with Counter */}
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm font-medium text-muted-foreground">Variant 1: Split Button with Counter</h3>
          <ButtonGroup>
            <Button variant="outline" className="gap-2">
              <DownloadIcon className="size-4" />
              Download
            </Button>
            <ButtonGroupSeparator />
            {/* Non-interactive count cell using default border color (--border) */}
            <div className="flex h-9 items-center px-3 text-sm font-mono border border-l bg-background rounded-r-md select-none">
              15k
            </div>
          </ButtonGroup>
        </div>

        {/* Variant 2: Like Button with Counter */}
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm font-medium text-muted-foreground">Variant 2: Like Button with Counter</h3>
          <ButtonGroup>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleLike}
              aria-pressed={isLiked}
            >
              {isLiked ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" className="size-4"><path d="M12.62 20.81C12.28 20.93 11.72 20.93 11.38 20.81C8.48 19.82 2 15.69 2 8.69C2 5.6 4.49 3.1 7.56 3.1C9.38 3.1 10.99 3.98 12 5.34C13.01 3.98 14.63 3.1 16.44 3.1C19.51 3.1 22 5.6 22 8.69C22 15.69 15.52 19.82 12.62 20.81Z"></path></svg>
              ) : (
                <HeartIcon className="size-4" />
              )}
              Like
            </Button>
            <ButtonGroupSeparator />
            <div className="flex h-9 items-center px-3 text-sm font-mono border border-l bg-background rounded-r-md select-none" aria-label="likes count">
              {likes}
            </div>
          </ButtonGroup>
        </div>

        {/* Variant 3: Icon-only Toolbar */}
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm font-medium text-muted-foreground">Variant 3: Icon-only Toolbar</h3>
          <TooltipProvider>
            <ButtonGroup>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon">
                    <MousePointerClickIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Select</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon">
                    <SquareIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Square</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon">
                    <LassoIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Lasso</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon">
                    <CropIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Crop</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon">
                    <FilesIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Duplicate</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon">
                    <EllipsisIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>More</TooltipContent>
              </Tooltip>
            </ButtonGroup>
          </TooltipProvider>
        </div>

        {/* Variant 6: Zoom Controls */}
        <div className="flex flex-col items-center gap-6">
          <h3 className="text-sm font-medium text-muted-foreground">Variant 6: Zoom Controls</h3>
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <label htmlFor="zoom-step" className="text-xs">Step:</label>
              <Input 
                id="zoom-step"
                type="number" 
                min="1" 
                max="25" 
                value={zoomStep} 
                onChange={(e) => setZoomStep(Number(e.target.value))}
                className="w-16 h-8 text-center text-xs"
              />
              <span className="text-xs">%</span>
            </div>
            <ButtonGroup>
              <Button variant="outline" size="icon" onClick={handleZoomOut} aria-label="Zoom Out">
                <ZoomOutIcon className="size-4" />
              </Button>
              <Button variant="outline" className="min-w-[4rem] font-mono text-sm">
                {zoom}%
              </Button>
              <Button variant="outline" size="icon" onClick={handleZoomIn} aria-label="Zoom In">
                <ZoomInIcon className="size-4" />
              </Button>
            </ButtonGroup>
          </div>
        </div>

        {/* Variant 8: Split Button with External Link */}
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm font-medium text-muted-foreground">Variant 8: Split Button with External Link</h3>
          <ButtonGroup>
            <Button 
              variant="outline" 
              className="gap-2 -mr-1"
              onClick={() => {
                // User can customize this function
                console.log('Live preview clicked');
                // Example: window.open('/preview', '_blank');
              }}
            >
              Live preview
            </Button>
            <ButtonGroupSeparator />
            <Button 
              variant="outline" 
              size="icon" 
              aria-label="Open in new tab"
              onClick={() => {
                // User can customize this link
                window.open('https://example.com', '_blank');
              }}
            >
              <ExternalLinkIcon className="size-4" />
            </Button>
          </ButtonGroup>
        </div>

        {/* Variant 9: Action Group */}
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm font-medium text-muted-foreground">Variant 9: Action Group</h3>
          <ButtonGroup>
            <Button variant="outline" className="gap-2">
              <Edit2Icon className="size-4" />
              Edit
            </Button>
            <Button variant="outline" className="gap-2">
              <FilesIcon className="size-4" />
              Duplicate
            </Button>
            <Button variant="outline" className="gap-2">
              <TrashIcon className="size-4" />
              Delete
            </Button>
          </ButtonGroup>
        </div>

        {/* Variant 12: Navigation with Icons (No borders, hover effect) */}
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-sm font-medium text-muted-foreground">Variant 12: Navigation with Icons</h3>
          <ButtonGroup>
            <Button 
              variant="ghost" 
              className="gap-2"
            >
              <SettingsIcon className="size-4" />
              Settings
            </Button>
            <Button 
              variant="ghost" 
              className="gap-2"
            >
              <BoxIcon className="size-4" />
              Dashboard
            </Button>
            <Button 
              variant="ghost" 
              className="gap-2"
            >
              <NotebookTextIcon className="size-4" />
              Analytics
            </Button>
          </ButtonGroup>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `A comprehensive showcase of button group variants inspired by shadcn/studio. These patterns include:

- **Variant 1**: Split button with download action and static counter display (using div with border styling)
- **Variant 2**: Interactive like button with counter that increments/decrements on click, with filled heart icon when liked
- **Variant 3**: Icon-only toolbar with tooltips for editing tools (select, square, lasso, crop, duplicate, more)
- **Variant 6**: Interactive zoom controls with configurable step size and percentage display
- **Variant 8**: Live preview button with customizable onClick handlers for both main action and external link
- **Variant 9**: Action group with edit, duplicate, and delete operations
- **Variant 12**: Navigation group with ghost buttons (no borders/background, visible only on hover)

Each variant demonstrates different use cases and interactive patterns. Variants 2, 6, and 8 include state management and customizable callbacks for real-world usage.`
      },
      source: {
        code: `// Variant 1: Split Button with Counter (separator + non-interactive count cell)
const [downloads] = React.useState(15000);

<ButtonGroup>
  <Button variant="outline" className="gap-2">
    <DownloadIcon className="size-4" />
    Download
  </Button>
  <ButtonGroupSeparator />
  <div className="flex h-9 items-center px-3 text-sm font-mono border border-l bg-background rounded-r-md select-none">
    {downloads >= 1000 ? \`\${(downloads/1000).toFixed(0)}k\` : downloads}
  </div>
</ButtonGroup>

// Variant 2: Like Button with Interactive Counter (separator + non-interactive count cell)
const [likes, setLikes] = React.useState(45);
const [isLiked, setIsLiked] = React.useState(false);

const handleLike = () => {
  if (isLiked) {
    setLikes(likes - 1);
  } else {
    setLikes(likes + 1);
  }
  setIsLiked(!isLiked);
};

<ButtonGroup>
  <Button variant="outline" className="gap-2" onClick={handleLike} aria-pressed={isLiked}>
    {isLiked ? (
      <svg className="size-4" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.62 20.81C12.28 20.93 11.72 20.93 11.38 20.81C8.48 19.82 2 15.69 2 8.69C2 5.6 4.49 3.1 7.56 3.1C9.38 3.1 10.99 3.98 12 5.34C13.01 3.98 14.63 3.1 16.44 3.1C19.51 3.1 22 5.6 22 8.69C22 15.69 15.52 19.82 12.62 20.81Z" />
      </svg>
    ) : (
      <HeartIcon className="size-4" />
    )}
    Like
  </Button>
  <ButtonGroupSeparator />
  <div className="flex h-9 items-center px-3 text-sm font-mono border border-l bg-background rounded-r-md select-none" aria-label="likes count">
    {likes}
  </div>
</ButtonGroup>

// Variant 3: Icon-only Toolbar with Tooltips
<TooltipProvider>
  <ButtonGroup>
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon">
          <MousePointerClickIcon className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Select</TooltipContent>
    </Tooltip>
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon">
          <SquareIcon className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Square</TooltipContent>
    </Tooltip>
    {/* Add more tooltip-wrapped buttons as needed */}
  </ButtonGroup>
</TooltipProvider>

// Variant 6: Zoom Controls with Configurable Step
const [zoom, setZoom] = React.useState(95);
const [zoomStep, setZoomStep] = React.useState(5);

const handleZoomIn = () => setZoom(Math.min(200, zoom + zoomStep));
const handleZoomOut = () => setZoom(Math.max(10, zoom - zoomStep));

<div className="flex flex-col items-center gap-3">
  <div className="flex items-center gap-2 text-sm">
    <label htmlFor="zoom-step">Step:</label>
    <Input 
      id="zoom-step"
      type="number" 
      value={zoomStep} 
      onChange={(e) => setZoomStep(Number(e.target.value))}
      className="w-16 h-8 text-xs"
    />
    <span>%</span>
  </div>
  <ButtonGroup>
    <Button variant="outline" size="icon" onClick={handleZoomOut}>
      <ZoomOutIcon className="size-4" />
    </Button>
    <Button variant="outline" className="min-w-[4rem] font-mono text-sm">
      {zoom}%
    </Button>
    <Button variant="outline" size="icon" onClick={handleZoomIn}>
      <ZoomInIcon className="size-4" />
    </Button>
  </ButtonGroup>
</div>

// Variant 8: Split Button with Customizable Actions
<ButtonGroup>
  <Button 
    variant="outline" 
    onClick={() => {
      // Customize main action here
      console.log('Live preview clicked');
    }}
  >
    Live preview
  </Button>
  <ButtonGroupSeparator />
  <Button 
    variant="outline" 
    size="icon" 
    onClick={() => {
      // Customize external link here
      window.open('https://example.com', '_blank');
    }}
  >
    <ExternalLinkIcon className="size-4" />
  </Button>
</ButtonGroup>

// Variant 9: Action Group
<ButtonGroup>
  <Button variant="outline" className="gap-2">
    <Edit2Icon className="size-4" />
    Edit
  </Button>
  <Button variant="outline" className="gap-2">
    <FilesIcon className="size-4" />
    Duplicate
  </Button>
  <Button variant="outline" className="gap-2">
    <TrashIcon className="size-4" />
    Delete
  </Button>
</ButtonGroup>

// Variant 12: Navigation (Ghost buttons - no borders, hover effect only)
<ButtonGroup>
  <Button variant="ghost" className="gap-2">
    <SettingsIcon className="size-4" />
    Settings
  </Button>
  <Button variant="ghost" className="gap-2">
    <BoxIcon className="size-4" />
    Dashboard
  </Button>
  <Button variant="ghost" className="gap-2">
    <NotebookTextIcon className="size-4" />
    Analytics
  </Button>
</ButtonGroup>`,
        type: 'code'
      }
    }
  }
};
