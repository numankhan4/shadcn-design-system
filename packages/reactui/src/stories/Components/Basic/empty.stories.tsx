import type { Meta, StoryObj } from '@storybook/react';
import { BellIcon, CloudIcon, PlusIcon, RefreshCcwIcon, SearchIcon } from "@c4/icons/lucide-icon";

import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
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
  InputGroupInput,
} from "../../../components/ui/input-group";
import { Kbd } from "../../../components/ui/kbd";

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
    className: "border border-dashed",
  },
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CloudIcon />
        Icon</EmptyMedia>
        <EmptyTitle>Cloud Storage EmptyIcon</EmptyTitle>
        <EmptyDescription>
          Upload files to your cloud storage to access them anywhere.
        Icon</EmptyDescription>
      Icon</EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Upload Files
        Icon</Button>
      Icon</EmptyContent>
    Icon</Empty>
  ),
};

/**
 * Use the bg-* and bg-gradient-* utilities to add a background to the empty state.
 */
export const Background: Story = {
  args: {
    className: "h-full bg-linear-to-r from-cyan-500 to-blue-500",
  },
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BellIcon />
        Icon</EmptyMedia>
        <EmptyTitle>No NotificationsIcon</EmptyTitle>
        <EmptyDescription>
          You&apos;re all caught up. New notifications will appear here.
        Icon</EmptyDescription>
      Icon</EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          <RefreshCcwIcon />
          Refresh
        Icon</Button>
      Icon</EmptyContent>
    Icon</Empty>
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
          <Avatar className="size-10">
            <AvatarImage
              src="https://github.com/shadcn.png"
              className="grayscale"
            />
            <AvatarFallback>LRIcon</AvatarFallback>
          Icon</Avatar>
        Icon</EmptyMedia>
        <EmptyTitle>User OfflineIcon</EmptyTitle>
        <EmptyDescription>
          This user is currently offline. You can leave a message to notify them
          or try again later.
        Icon</EmptyDescription>
      Icon</EmptyHeader>
      <EmptyContent>
        <Button size="sm">Leave MessageIcon</Button>
      Icon</EmptyContent>
    Icon</Empty>
  ),
};

/**
 * Use the EmptyMedia component to display an avatar group in the empty state.
 */
export const AvatarGroup: Story = {
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CNIcon</AvatarFallback>
            Icon</Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/maxleiter.png"
                alt="@maxleiter"
              />
              <AvatarFallback>LRIcon</AvatarFallback>
            Icon</Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ERIcon</AvatarFallback>
            Icon</Avatar>
          Icon</div>
        Icon</EmptyMedia>
        <EmptyTitle>No Team MembersIcon</EmptyTitle>
        <EmptyDescription>
          Invite your team to collaborate on this project.
        Icon</EmptyDescription>
      Icon</EmptyHeader>
      <EmptyContent>
        <Button size="sm">
          <PlusIcon />
          Invite Members
        Icon</Button>
      Icon</EmptyContent>
    Icon</Empty>
  ),
};

/**
 * You can add an InputGroup component to the EmptyContent component.
 */
export const WithInputGroup: Story = {
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyTitle>404 - Not FoundIcon</EmptyTitle>
        <EmptyDescription>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for
          what you need below.
        Icon</EmptyDescription>
      Icon</EmptyHeader>
      <EmptyContent>
        <InputGroup className="sm:w-3/4">
          <InputGroupInput placeholder="Try searching for pages..." />
          <InputGroupAddon>
            <SearchIcon />
          Icon</InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>/Icon</Kbd>
          Icon</InputGroupAddon>
        Icon</InputGroup>
        <EmptyDescription>
          Need help? <a href="#">Contact supportIcon</a>
        Icon</EmptyDescription>
      Icon</EmptyContent>
    Icon</Empty>
  ),
};
