import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer } from "recharts";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../../components/ui/drawer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../components/ui/Dialog";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Label } from "../../../components/ui/label";
import { useMediaQuery } from "../../../hooks/use-media-query";
import { cn } from "../../../utils/cn";
import { expect, fn, userEvent, within } from "@storybook/test";

const goalData = [
  { goal: 400 },
  { goal: 300 },
  { goal: 200 },
  { goal: 300 },
  { goal: 200 },
  { goal: 278 },
  { goal: 189 },
  { goal: 239 },
  { goal: 300 },
  { goal: 200 },
  { goal: 278 },
  { goal: 189 },
  { goal: 349 },
];

/**
 * A drawer component for React.
 */
const meta = {
  title: "Components/Basic/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Drawer>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default drawer variant with interactive goal setting and chart visualization.
 */
export const Default: Story = {
  render: () => {
    const [goal, setGoal] = React.useState(350);

    function onClick(adjustment: number) {
      setGoal(Math.max(200, Math.min(400, goal + adjustment)));
    }

    return (
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="outline">Open Drawer</Button>
        </DrawerTrigger>
        <DrawerContent className="!rounded-t-none mb-0 [&>div:first-child]:!h-1.5 [&>div:first-child]:!w-[50px] md:[&>div:first-child]:!h-2 md:[&>div:first-child]:!w-[100px]">
          <div className="mx-auto w-full max-w-sm">
            <DrawerHeader className="!text-left !gap-[6px] md:gap-[6px] pt-6">
              <DrawerTitle className="text-card-foreground">Move Goal</DrawerTitle>
              <DrawerDescription>Set your daily activity goal.</DrawerDescription>
            </DrawerHeader>
            <div className="p-4 pb-0">
              <div className="flex items-center justify-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 shrink-0 rounded-full border-input shadow-[var(--shadow-default-sm)]"
                  onClick={() => onClick(-10)}
                  disabled={goal <= 200}
                >
                  <Minus className="h-4 w-4 text-card-foreground" />
                  <span className="sr-only">Decrease</span>
                </Button>
                <div className="flex-1 text-center">
                  <div className="text-7xl font-bold tracking-tighter text-card-foreground">
                    {goal}
                  </div>
                  <div className="text-muted-foreground text-xs uppercase">
                    Calories/day
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 shrink-0 rounded-full border-input shadow-[var(--shadow-default-sm)]"
                  onClick={() => onClick(10)}
                  disabled={goal >= 400}
                >
                  <Plus className="h-4 w-4 text-card-foreground" />
                  <span className="sr-only">Increase</span>
                </Button>
              </div>
              <div className="mt-3 h-[120px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={goalData}>
                    <Bar
                      dataKey="goal"
                      style={
                        {
                          fill: "var(--foreground)",
                          opacity: 1,
                        } as React.CSSProperties
                      }
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <DrawerFooter>
              <Button className="!rounded-[10px]">Save Changes</Button>
              <DrawerClose asChild>
                <Button variant="outline" className="!rounded-[10px] !border-input">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    );
  },
};

/**
 * Drawer with detailed content and close button, opens from bottom.
 */
export const WithCloseButton: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <Drawer open={open} onOpenChange={setOpen} dismissible={false} onClose={() => setOpen(false)}>
        <DrawerTrigger asChild>
          <Button variant="outline">Open Drawer</Button>
        </DrawerTrigger>
        <DrawerContent className="!rounded-t-none mb-0 [&>div:first-child]:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="ring-offset-background focus:ring-ring absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none text-card-foreground [&_svg]:text-card-foreground"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 7L7 17M7 7L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <span className="sr-only">Close</span>
          </button>
          <div className="p-4 overflow-y-auto">
            <div className="mb-2">
              <h2 className="text-card-foreground text-xl md:text-2xl font-semibold">Edit profile</h2>
              <p className="text-muted-foreground text-sm md:text-base mt-2">
                Make changes to your profile here. Click save when you&apos;re done.
              </p>
            </div>
            
            <div className="mt-8">
              <h3 className="text-card-foreground text-base md:text-lg font-semibold mb-4">Lorem Ipsum</h3>
              <div className="space-y-4 text-card-foreground text-sm md:text-base">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-6">
              <Button className="!rounded-[10px] mt-5" onClick={() => setOpen(false)}>Save Changes</Button>
              <Button variant="outline" className="!rounded-[10px] !border-input" onClick={() => setOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    );
  },
};

/**
 * Drawer with detailed content and close button, opens from top.
 */
export const FromTop: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <Drawer open={open} onOpenChange={setOpen} direction="top" dismissible={false} onClose={() => setOpen(false)}>
        <DrawerTrigger asChild>
          <Button variant="outline">Open Drawer from Top</Button>
        </DrawerTrigger>
        <DrawerContent className="!rounded-b-none mt-6 overflow-y-auto [&>div:first-child]:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="ring-offset-background focus:ring-ring absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none text-card-foreground"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 7L7 17M7 7L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <span className="sr-only">Close</span>
          </button>
          <div className="p-4">
            <div className="mb-2">
              <h2 className="text-card-foreground text-xl md:text-2xl font-semibold">Edit profile</h2>
              <p className="text-muted-foreground text-sm md:text-base mt-2">
                Make changes to your profile here. Click save when you&apos;re done.
              </p>
            </div>
            
            <div className="mt-8">
              <h3 className="text-card-foreground text-base md:text-lg font-semibold mb-4">Lorem Ipsum</h3>
              <div className="space-y-4 text-card-foreground text-sm md:text-base">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-6">
              <Button className="!rounded-[10px] mt-5" onClick={() => setOpen(false)}>Save Changes</Button>
              <Button variant="outline" className="!rounded-[10px] !border-input" onClick={() => setOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    );
  },
};

/**
 * Drawer that opens from the left side with detailed content.
 */
export const FromLeft: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <Drawer open={open} onOpenChange={setOpen} direction="left" dismissible={false} onClose={() => setOpen(false)}>
        <DrawerTrigger asChild>
          <Button variant="outline">Open Drawer from Left</Button>
        </DrawerTrigger>
        <DrawerContent className="mb-0 !w-[812px] overflow-y-auto max-w-full overflow-x-hidden md:overflow-x-auto [&>div:first-child]:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="ring-offset-background focus:ring-ring absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-card-foreground">
              <path d="M17 7L7 17M7 7L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <span className="sr-only">Close</span>
          </button>
          <div className="p-4 h-full flex flex-col justify-between">
            <div className="mb-2">
              <h2 className="text-card-foreground text-2xl font-semibold">Edit profile</h2>
              <p className="text-muted-foreground text-base mt-2">
                Make changes to your profile here. Click save when you&apos;re done.
              </p>
            </div>
            
            <div className="mt-8">
              <h3 className="text-card-foreground text-lg font-semibold mb-4">Lorem Ipsum</h3>
              <div className="space-y-4 text-card-foreground">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
              <Button className="!rounded-[10px] mt-5" onClick={() => setOpen(false)}>Save Changes</Button>
              <Button variant="outline" className="!rounded-[10px] !border-input mb-3.5" onClick={() => setOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    );
  },
};

/**
 * Drawer that opens from the right side with detailed content.
 */
export const FromRight: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <Drawer open={open} onOpenChange={setOpen} direction="right" dismissible={false} onClose={() => setOpen(false)}>
        <DrawerTrigger asChild>
          <Button variant="outline">Open Drawer from Right</Button>
        </DrawerTrigger>
        <DrawerContent className="mb-0 !w-[812px] overflow-y-auto max-w-full overflow-x-hidden md:overflow-x-auto after:hidden [&>div:first-child]:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="ring-offset-background focus:ring-ring absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none text-card-foreground"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 7L7 17M7 7L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <span className="sr-only">Close</span>
          </button>
          <div className="p-4 h-full flex flex-col justify-between">
            <div className="mb-2">
              <h2 className="text-card-foreground text-xl md:text-2xl font-semibold">Edit profile</h2>
              <p className="text-muted-foreground text-sm md:text-base mt-2">
                Make changes to your profile here. Click save when you&apos;re done.
              </p>
            </div>
            
            <div className="mt-8">
              <h3 className="text-card-foreground text-base md:text-lg font-semibold mb-4">Lorem Ipsum</h3>
              <div className="space-y-4 text-card-foreground text-sm md:text-base">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
              <Button className="!rounded-[10px] mt-5" onClick={() => setOpen(false)}>Save Changes</Button>
              <Button variant="outline" className="!rounded-[10px] !border-input mb-3.5" onClick={() => setOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    );
  },
};

/**
 * Responsive dialog that renders as a Dialog on desktop and Drawer on mobile.
 */
export const ResponsiveDialog: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    const isDesktop = useMediaQuery("(min-width: 768px)");

    if (isDesktop) {
      return (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">Edit Profile</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] [&_[data-slot=dialog-close]_svg]:text-card-foreground">
            <DialogHeader>
              <DialogTitle className="text-foreground">Edit profile</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Make changes to your profile here. Click save when you&apos;re
                done.
              </DialogDescription>
            </DialogHeader>
            <ProfileForm onClose={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      );
    }

    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Button variant="outline">Edit Profile</Button>
        </DrawerTrigger>
        <DrawerContent className="mb-4 [&>div:first-child]:!h-1.5 [&>div:first-child]:!w-[50px] md:[&>div:first-child]:!h-2 md:[&>div:first-child]:!w-[100px]">
          <DrawerHeader className="!text-left !text-align-left">
            <DrawerTitle className="text-foreground !text-align-left">Edit profile</DrawerTitle>
            <DrawerDescription className="text-muted-foreground !text-align-left">
              Make changes to your profile here. Click save when you&apos;re done.
            </DrawerDescription>
          </DrawerHeader>
          <ProfileForm className="px-4" onClose={() => setOpen(false)} />
        </DrawerContent>
      </Drawer>
    );
  },
};

function ProfileForm({ className, onClose }: React.ComponentProps<"form"> & { onClose?: () => void }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose?.();
  };

  return (
    <form className={cn("grid items-start gap-6", className)} onSubmit={handleSubmit}>
      <div className="grid gap-3">
        <Label htmlFor="email" className="text-foreground">Email</Label>
        <Input 
          type="email" 
          id="email" 
          defaultValue="shadcn@example.com"
          className="text-foreground placeholder:text-muted-foreground h-8"
        />
      </div>
      <div className="grid gap-3">
        <Label htmlFor="username" className="text-foreground">Username</Label>
        <Input 
          id="username" 
          defaultValue="@shadcn"
          className="text-foreground placeholder:text-muted-foreground h-8"
        />
      </div>
      <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-end gap-2">
        <Button variant="outline" size="sm" type="button" onClick={onClose} className="w-full md:w-auto md:mb-0">Cancel</Button>
        <Button size="sm" type="submit" className="w-full md:w-auto">Save changes</Button>
      </div>
    </form>
  );
}

export const ShouldOpenCloseWithSubmit: Story = {
  name: "when clicking Submit button, should close the drawer",
  tags: ["!dev", "!autodocs"],
  args: {
    onOpenChange: fn(),
    onClose: fn(),
    onAnimationEnd: fn(),
  },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant="outline">Open</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Are you sure absolutely sure?</DrawerTitle>
          <DrawerDescription>This action cannot be undone.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button>Submit</Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("Open the drawer", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      await expect(args.onOpenChange).toHaveBeenCalled();

      const dialog = await canvasBody.findByRole("dialog");
      expect(dialog).toBeInTheDocument();
      expect(dialog).toHaveAttribute("data-state", "open");
    });

    await step("Close the drawer", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /submit/i }),
        { delay: 100 },
      );
      await expect(args.onClose).toHaveBeenCalled();
      expect(await canvasBody.findByRole("dialog")).toHaveAttribute(
        "data-state",
        "closed",
      );
    });
  },
};

export const ShouldOpenCloseWithCancel: Story = {
  name: "when clicking Cancel button, should close the drawer",
  tags: ["!dev", "!autodocs"],
  args: {
    onOpenChange: fn(),
    onClose: fn(),
    onAnimationEnd: fn(),
  },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant="outline">Open</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Are you sure absolutely sure?</DrawerTitle>
          <DrawerDescription>This action cannot be undone.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button>Submit</Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ args, canvasElement, step }) => {
    const canvasBody = within(canvasElement.ownerDocument.body);

    await step("Open the drawer", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /open/i }),
      );
      await expect(args.onOpenChange).toHaveBeenCalled();

      const dialog = await canvasBody.findByRole("dialog");
      expect(dialog).toBeInTheDocument();
      expect(dialog).toHaveAttribute("data-state", "open");
    });

    await step("Close the drawer", async () => {
      await userEvent.click(
        await canvasBody.findByRole("button", { name: /cancel/i }),
        { delay: 100 },
      );
      await expect(args.onClose).toHaveBeenCalled();
      expect(await canvasBody.findByRole("dialog")).toHaveAttribute(
        "data-state",
        "closed",
      );
    });
  },
};
