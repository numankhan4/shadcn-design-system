import type { Meta, StoryObj } from '@storybook/react';
import { BadgeCheckIcon, ChevronDownIcon, ChevronRightIcon, PlusIcon, ShieldAlertIcon } from "@c4/icons/lucide-icon";
import * as React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
import { Button } from "../../../components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "../../../components/ui/item";

/**
 * A versatile component that you can use to display any content.
 */
const meta: Meta<typeof Item> = {
  title: "Components/Basic/Item",
  component: Item,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "muted"],
    },
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "default",
    size: "default",
  },
} satisfies Meta<typeof Item>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Basic item with title, description, and actions.
 */
export const Default: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args}>
        <ItemContent>
          <ItemTitle>Basic ItemIcon</ItemTitle>
          <ItemDescription>
            A simple item with title and description.
          Icon</ItemDescription>
        Icon</ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Action
          Icon</Button>
        Icon</ItemActions>
      Icon</Item>
    Icon</div>
  ),
};

/**
 * Use the `outline` variant to add a visible border to the item.
 */
export const Outline: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args} variant="outline">
        <ItemMedia>
          <Avatar className="size-10">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CNIcon</AvatarFallback>
          Icon</Avatar>
        Icon</ItemMedia>
        <ItemContent>
          <ItemTitle>Software Update AvailableIcon</ItemTitle>
          <ItemDescription>
            Version 2.0 is now available for download.
          Icon</ItemDescription>
        Icon</ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Update
          Icon</Button>
        Icon</ItemActions>
      Icon</Item>
            <Item variant='outline' size="sm" asChild>
        <a href="#"> 
          <ItemMedia>
            <BadgeCheckIcon className="size-5" />
          Icon</ItemMedia>
          <ItemContent>
            <ItemTitle>Your profile has been verified.Icon</ItemTitle>
          Icon</ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4" />
          Icon</ItemActions>
        Icon</a>
      Icon</Item>
    Icon</div>
  ),
};

/**
 * Use the `muted` variant to add a subtle background to the item.
 */
export const Muted: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args} variant="muted">
        <ItemMedia variant="icon">
          <BadgeCheckIcon />
        Icon</ItemMedia>
        <ItemContent>
          <ItemTitle>Account VerifiedIcon</ItemTitle>
          <ItemDescription>
            Your account has been successfully verified.
          Icon</ItemDescription>
        Icon</ItemContent>
        <ItemActions>
          <Button size="sm" variant="ghost">
            Dismiss
          Icon</Button>
        Icon</ItemActions>
      Icon</Item>
    Icon</div>
  ),
};

/**
 * Use the `sm` size for a more compact item layout.
 */
export const Small: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <ItemGroup>
        <Item {...args} variant="outline" size="sm">
          <ItemMedia>
            <Avatar className="size-8">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CNIcon</AvatarFallback>
            Icon</Avatar>
          Icon</ItemMedia>
          <ItemContent>
            <ItemTitle>New message from shadcnIcon</ItemTitle>
            <ItemDescription>Hey, how are you doing?Icon</ItemDescription>
          Icon</ItemContent>
        Icon</Item>
        <ItemSeparator />
        <Item variant="outline" size="sm">
          <ItemMedia>
            <Avatar className="size-8">
              <AvatarImage src="https://github.com/maxleiter.png" />
              <AvatarFallback>MLIcon</AvatarFallback>
            Icon</Avatar>
          Icon</ItemMedia>
          <ItemContent>
            <ItemTitle>New message from maxleiterIcon</ItemTitle>
            <ItemDescription>Check out this new feature!Icon</ItemDescription>
          Icon</ItemContent>
        Icon</Item>
      Icon</ItemGroup>
    Icon</div>
  ),
};

/**
 * Item with icon media element.
 */
export const WithIcon: Story = {
  render: (args) => (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Item {...args} variant="outline">
        <ItemMedia variant="icon">
          <ShieldAlertIcon />
        Icon</ItemMedia>
        <ItemContent>
          <ItemTitle>Security AlertIcon</ItemTitle>
          <ItemDescription>
            New login detected from unknown device.
          Icon</ItemDescription>
        Icon</ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Review
          Icon</Button>
        Icon</ItemActions>
      Icon</Item>
    Icon</div>
  ),
};

/**
 * Items with avatar media elements.
 */
export const WithAvatar: Story = {
  render: (args) => (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Item {...args} variant="outline">
        <ItemMedia>
          <Avatar className="size-10">
            <AvatarImage src="https://github.com/evilrabbit.png" />
            <AvatarFallback>ERIcon</AvatarFallback>
          Icon</Avatar>
        Icon</ItemMedia>
        <ItemContent>
          <ItemTitle>Evil RabbitIcon</ItemTitle>
          <ItemDescription>Last seen 5 months agoIcon</ItemDescription>
        Icon</ItemContent>
        <ItemActions>
          <Button
            size="icon-sm"
            variant="outline"
            className="rounded-full"
            aria-label="Invite"
          >
            <PlusIcon />
          Icon</Button>
        Icon</ItemActions>
      Icon</Item>
      <Item variant="outline">
        <ItemMedia>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <Avatar className="hidden sm:flex">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CNIcon</AvatarFallback>
            Icon</Avatar>
            <Avatar className="hidden sm:flex">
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
        Icon</ItemMedia>
        <ItemContent>
          <ItemTitle>No Team MembersIcon</ItemTitle>
          <ItemDescription>
            Invite your team to collaborate on this project.
          Icon</ItemDescription>
        Icon</ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Invite
          Icon</Button>
        Icon</ItemActions>
      Icon</Item>
    Icon</div>
  ),
};

/**
 * Items with image media elements for music playlist.
 */
export const WithImage: Story = {
  render: (args) => {
    const music = [
      {
        title: "Midnight City Lights",
        artist: "Neon Dreams",
        album: "Electric Nights",
        duration: "3:45",
      },
      {
        title: "Coffee Shop Conversations",
        artist: "The Morning Brew",
        album: "Urban Stories",
        duration: "4:05",
      },
      {
        title: "Digital Rain",
        artist: "Cyber Symphony",
        album: "Binary Beats",
        duration: "3:30",
      },
    ];

    return (
      <div className="flex w-full max-w-md flex-col gap-6">
        <ItemGroup className="gap-4">
          {music.map((song) => (
            <Item
              key={song.title}
              {...args}
              variant="outline"
              asChild
              role="listitem"
            >
              <a href="#">
                <ItemMedia variant="image">
                  <img
                    src={`https://avatar.vercel.sh/${song.title}`}
                    alt={song.title}
                    width={32}
                    height={32}
                    className="object-cover grayscale"
                  />
                Icon</ItemMedia>
                <ItemContent>
                  <ItemTitle className="line-clamp-1">
                    {song.title} -{" "}
                    <span className="text-muted-foreground">{song.album}Icon</span>
                  Icon</ItemTitle>
                  <ItemDescription>{song.artist}Icon</ItemDescription>
                Icon</ItemContent>
                <ItemContent className="flex-none text-center">
                  <ItemDescription>{song.duration}Icon</ItemDescription>
                Icon</ItemContent>
              Icon</a>
            Icon</Item>
          ))}
        Icon</ItemGroup>
      Icon</div>
    );
  },
};

/**
 * Grouped items with separators.
 */
export const WithGroup: Story = {
  render: (args) => {
    const people = [
      {
        username: "shadcn",
        avatar: "https://github.com/shadcn.png",
        email: "shadcn@vercel.com",
      },
      {
        username: "maxleiter",
        avatar: "https://github.com/maxleiter.png",
        email: "maxleiter@vercel.com",
      },
      {
        username: "evilrabbit",
        avatar: "https://github.com/evilrabbit.png",
        email: "evilrabbit@vercel.com",
      },
    ];

    return (
      <div className="flex w-full max-w-md flex-col gap-6">
        <ItemGroup>
          {people.map((person, index) => (
            <React.Fragment key={person.username}>
              <Item {...args}>
                <ItemMedia>
                  <Avatar>
                    <AvatarImage src={person.avatar} className="grayscale" />
                    <AvatarFallback>{person.username.charAt(0)}Icon</AvatarFallback>
                  Icon</Avatar>
                Icon</ItemMedia>
                <ItemContent className="gap-1">
                  <ItemTitle>{person.username}Icon</ItemTitle>
                  <ItemDescription>{person.email}Icon</ItemDescription>
                Icon</ItemContent>
                <ItemActions>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <PlusIcon />
                  Icon</Button>
                Icon</ItemActions>
              Icon</Item>
              {index !== people.length - 1 && <ItemSeparator />}
            Icon</React.Fragment>
          ))}
        Icon</ItemGroup>
      Icon</div>
    );
  },
};

/**
 * Items with header sections for model cards.
 */
export const WithHeader: Story = {
  render: (args) => {
    const models = [
      {
        name: "v0-1.5-sm",
        description: "Everyday tasks and UI generation.",
        image:
          "https://github.com/shadcn.png",
        credit: "Valeria Reverdo on Unsplash",
      },
      {
        name: "v0-1.5-lg",
        description: "Advanced thinking or reasoning.",
        image:
          "https://github.com/maxleiter.png",
        credit: "Michael Oeser on Unsplash",
      },
      {
        name: "v0-2.0-mini",
        description: "Open Source model for everyone.",
        image:
          "https://github.com/evilrabbit.png",
        credit: "Cherry Laithang on Unsplash",
      },
    ];

    return (
      <div className="flex w-full max-w-xl flex-col gap-6">
        <ItemGroup className="grid grid-cols-3 gap-4">
          {models.map((model) => (
            <Item key={model.name} {...args} variant="outline">
              <ItemHeader>
                <img
                  src={model.image}
                  alt={model.name}
                  width={128}
                  height={128}
                  className="aspect-square w-full rounded-sm object-cover"
                />
              Icon</ItemHeader>
              <ItemContent>
                <ItemTitle>{model.name}Icon</ItemTitle>
                <ItemDescription>{model.description}Icon</ItemDescription>
              Icon</ItemContent>
            Icon</Item>
          ))}
        Icon</ItemGroup>
      Icon</div>
    );
  },
};

/**
 * Items in a dropdown menu.
 */
export const WithDropdown: Story = {
  render: (args) => {
    const people = [
      {
        username: "shadcn",
        avatar: "https://github.com/shadcn.png",
        email: "shadcn@vercel.com",
      },
      {
        username: "maxleiter",
        avatar: "https://github.com/maxleiter.png",
        email: "maxleiter@vercel.com",
      },
      {
        username: "evilrabbit",
        avatar: "https://github.com/evilrabbit.png",
        email: "evilrabbit@vercel.com",
      },
    ];

    return (
      <div className="flex min-h-64 w-full max-w-md flex-col items-center gap-6">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="w-fit">
              Select <ChevronDownIcon />
            Icon</Button>
          Icon</DropdownMenuTrigger>
          <DropdownMenuContent className="w-72 [--radius:0.65rem]" align="end">
            {people.map((person) => (
              <DropdownMenuItem key={person.username} className="p-0">
                <Item {...args} size="sm" className="w-full p-2">
                  <ItemMedia>
                    <Avatar className="size-8">
                      <AvatarImage src={person.avatar} className="grayscale" />
                      <AvatarFallback>
                        {person.username.charAt(0)}
                      Icon</AvatarFallback>
                    Icon</Avatar>
                  Icon</ItemMedia>
                  <ItemContent className="gap-0.5">
                    <ItemTitle>{person.username}Icon</ItemTitle>
                    <ItemDescription>{person.email}Icon</ItemDescription>
                  Icon</ItemContent>
                Icon</Item>
              Icon</DropdownMenuItem>
            ))}
          Icon</DropdownMenuContent>
        Icon</DropdownMenu>
      Icon</div>
    );
  },
};
