import type { Meta, StoryObj } from '@storybook/react';
import { AlertTriangleIcon, ArrowLeftIcon, ArrowRightIcon, AudioLinesIcon, BotIcon, CheckIcon, ChevronDownIcon, CopyIcon, MoreHorizontalIcon, PlusIcon, SearchIcon, ShareIcon, TrashIcon, UserRoundXIcon, VolumeOffIcon } from "@c4/icons/lucide-icon";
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
    Icon</ButtonGroup>
  ),
};

export const sizes: Story = {
  render: () => (
     <div className="flex flex-col items-start gap-8">
      <ButtonGroup>
        <Button variant="outline" size="sm">
          Small
        Icon</Button>
        <Button variant="outline" size="sm">
          Button
        Icon</Button>
        <Button variant="outline" size="sm">
          Group
        Icon</Button>
        <Button variant="outline" size="icon-sm">
          <PlusIcon />
        Icon</Button>
      Icon</ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">DefaultIcon</Button>
        <Button variant="outline">ButtonIcon</Button>
        <Button variant="outline">GroupIcon</Button>
        <Button variant="outline" size="icon">
          <PlusIcon />
        Icon</Button>
      Icon</ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="lg">
          Large
        Icon</Button>
        <Button variant="outline" size="lg">
          Button
        Icon</Button>
        <Button variant="outline" size="lg">
          Group
        Icon</Button>
        <Button variant="outline" size="icon-lg">
          <PlusIcon />
        Icon</Button>
      Icon</ButtonGroup>
    Icon</div>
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
      Icon</Button>
      <Button variant="outline" size="icon">
        <MoreHorizontalIcon />
      Icon</Button>
    Icon</ButtonGroup>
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
        Icon</Button>
        <Button variant="outline" size="sm">
          2
        Icon</Button>
        <Button variant="outline" size="sm">
          3
        Icon</Button>
        <Button variant="outline" size="sm">
          4
        Icon</Button>
        <Button variant="outline" size="sm">
          5
        Icon</Button>
      Icon</ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="sm" aria-label="Previous">
          <ArrowLeftIcon />
        Icon</Button>
        <Button variant="outline" size="sm" aria-label="Next">
          <ArrowRightIcon />
        Icon</Button>
      Icon</ButtonGroup>
    Icon</ButtonGroup>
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
      Icon</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="sm">
        Paste
      Icon</Button>
    Icon</ButtonGroup>
  ),
};

/**
 * Create a split button group by adding two buttons separated by a separator.
 */
export const Split: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="secondary">ButtonIcon</Button>
      <ButtonGroupSeparator />
      <Button size="icon" variant="secondary">
        <PlusIcon />
      Icon</Button>
    Icon</ButtonGroup>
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
      Icon</Button>
    Icon</ButtonGroup>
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
            Icon</Button>
          Icon</ButtonGroup>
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
                    Icon</InputGroupButton>
                  Icon</TooltipTrigger>
                  <TooltipContent>Voice ModeIcon</TooltipContent>
                Icon</Tooltip>
              Icon</InputGroupAddon>
            Icon</InputGroup>
          Icon</ButtonGroup>
        Icon</ButtonGroup>
      Icon</TooltipProvider>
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
          Icon</Button>
        Icon</DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="[--radius:1rem]">
          <DropdownMenuItem><VolumeOffIcon />Mute ConversationIcon</DropdownMenuItem>
          <DropdownMenuItem> <CheckIcon />Mark as ReadIcon</DropdownMenuItem>
          <DropdownMenuItem><AlertTriangleIcon />Report ConversationIcon</DropdownMenuItem>
          <DropdownMenuItem><UserRoundXIcon />Block UserIcon</DropdownMenuItem>
          <DropdownMenuItem><ShareIcon />Share ConversationIcon</DropdownMenuItem>
          <DropdownMenuItem> <CopyIcon />Copy ConversationIcon</DropdownMenuItem>
          <DropdownMenuItem className="text-destructive focus:text-destructive">
           <TrashIcon /> Delete Conversation
          Icon</DropdownMenuItem>
        Icon</DropdownMenuContent>
      Icon</DropdownMenu>
    Icon</ButtonGroup>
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
          <SelectTrigger className="font-mono">{currency}Icon</SelectTrigger>
          <SelectContent className="min-w-24">
            {CURRENCIES.map((currency) => (
              <SelectItem key={currency.value} value={currency.value}>
                {currency.value}{" "}
                <span className="text-muted-foreground">{currency.label}Icon</span>
              Icon</SelectItem>
            ))}
          Icon</SelectContent>
        Icon</Select>
        <Input placeholder="10.00" pattern="[0-9]*" />
      Icon</ButtonGroup>
      <ButtonGroup>
        <Button aria-label="Send" size="icon" variant="outline">
          <ArrowRightIcon />
        Icon</Button>
      Icon</ButtonGroup>
    Icon</ButtonGroup>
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
      Icon</Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Open Popover">
            <ChevronDownIcon />
          Icon</Button>
        Icon</PopoverTrigger>
        <PopoverContent align="end" className="rounded-xl p-0 text-sm">
          <div className="px-4 py-3">
            <div className="text-sm font-medium">Agent TasksIcon</div>
          Icon</div>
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
            Icon</p>
          Icon</div>
        Icon</PopoverContent>
      Icon</Popover>
    Icon</ButtonGroup>
  ),
};
