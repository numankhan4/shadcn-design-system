import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  BellIcon,
  CloudIcon,
  PlusIcon,
  RefreshCcwIcon,
  SearchIcon,
  ArrowUpRightIcon,
  FolderCode,
} from "@c4/shad-icons";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@c4/reactui/components/ui/avatar";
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
  InputGroupInput,
} from "@c4/reactui/components/ui/input-group";
import { Kbd } from "@c4/reactui/components/ui/kbd";

/**
 * Use the Empty component to display a empty state.
 */
const meta: Meta<typeof Empty> = {
  title: "Components/Basic/Empty",
  component: Empty,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Empty>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default empty state with icon media and actions.
 */
export const Default: Story = {
  args: {
    className: "",
  },
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderCode className="text-primary-alt " />
        </EmptyMedia>
        <EmptyTitle>No Projects Yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating
          your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button>Create Project</Button>
          <Button variant="outline" className="hover:!bg-accent-alt">
            Import Project
          </Button>
        </div>
      </EmptyContent>
      <Button variant="link" asChild className="text-foreground" size="sm">
        <a href="#">
          Learn More <ArrowUpRightIcon className="text-destructive" />
        </a>
      </Button>
    </Empty>
  ),
};

/**
 * Use the border utility class to create an outline empty state.
 */
export const Outline: Story = {
  args: {
    className: "border border-dashed min-w-full sm:min-w-2xl",
  },
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CloudIcon className="text-primary-alt" />
        </EmptyMedia>
        <EmptyTitle>Cloud Storage Empty</EmptyTitle>
        <EmptyDescription>
          Upload files to your cloud storage to access them anywhere.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm" className="hover:!bg-accent-alt">
          Upload Files
        </Button>
      </EmptyContent>
    </Empty>
  ),
};

/**
 * Use the bg-* and bg-gradient-* utilities to add a background to the empty state.
 */
export const Background: Story = {
  args: {
    className: "h-full min-w-full sm:min-w-2xl",
  },
  render: (args) => (
    <Empty
      {...args}
      style={{
        background:
          "var(--Gradiants-primary-light, linear-gradient(17deg, var(--card) 11.48%, var(--custom-primary-light-gradient, #F4FAFF) 88.47%))",
      }}
    >
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BellIcon className="text-primary-alt" />
        </EmptyMedia>
        <EmptyTitle>No Notifications</EmptyTitle>
        <EmptyDescription>
          You&apos;re all caught up. New notifications will appear here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm" className="hover:!bg-accent-alt">
          <RefreshCcwIcon />
          Refresh
        </Button>
      </EmptyContent>
    </Empty>
  ),
};

/**
 * Use the EmptyMedia component to display an avatar in the empty state.
 */
export const WithAvatar: Story = {
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="default">
          <Avatar className="size-12">
            <AvatarImage
              src="https://github.com/shadcn.png"
              alt="User avatar"
              className="grayscale"
            />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>User Offline</EmptyTitle>
        <EmptyDescription>
          This user is currently offline. You can leave a message to notify them
          or try again later.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Leave Message</Button>
      </EmptyContent>
    </Empty>
  ),
};

/**
 * Use the EmptyMedia component to display an avatar group in the empty state.
 */
export const AvatarGroup: Story = {
  render: (args) => (
    <Empty {...args} className="p-3">
      <EmptyHeader>
        <EmptyMedia>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <Avatar className="size-12">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar className="size-12">
              <AvatarImage
                src="https://github.com/maxleiter.png"
                alt="@maxleiter"
              />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar className="size-12">
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
        </EmptyMedia>
        <EmptyTitle>No Team Members</EmptyTitle>
        <EmptyDescription>
          Invite your team to collaborate on this project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">
          <PlusIcon />
          Invite Members
        </Button>
      </EmptyContent>
    </Empty>
  ),
};

/**
 * You can add an InputGroup component to the EmptyContent component.
 */
export const WithInputGroup: Story = {
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyTitle>404 - Not Found</EmptyTitle>
        <EmptyDescription>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for
          what you need below.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <InputGroup className="">
          <InputGroupInput
            placeholder="Try searching for pages..."
            className="text-sm placeholder:text-sm"
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd style={{ borderRadius: 4 }}> / </Kbd>
          </InputGroupAddon>
        </InputGroup>
        <EmptyDescription className="[&>a]:no-underline">
          Need help?
          <Button variant="link" asChild className="text-foreground" size="sm">
            <a href="#"> Contact support <ArrowUpRightIcon className="text-destructive" /></a>
          </Button>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  ),
};
