import type { Meta, StoryObj } from '@storybook/react';
import { ArrowUpIcon } from "@c4/shad-icons";

import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/Button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../../components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
} from "../../../components/ui/input-group";
import { Item, ItemContent,ItemMedia, ItemTitle } from "../../../components/ui/item";
import { Spinner } from "../../../components/ui/spinner";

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
};

/**
 * You can also use a spinner inside a badge.
 */
export const WithBadge: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Badge className='rounded-3xl'>
        <Spinner {...args} />
        Syncing
      </Badge>
      <Badge variant="secondary" className='rounded-3xl'>
        <Spinner />
        Updating
      </Badge>
      <Badge variant="outline" className='rounded-3xl'>
        <Spinner />
        Processing
      </Badge>
    </div>
  ),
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
};



