import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../../../components/ui/Button";
import { toast, Toaster } from "sonner";

/**
 * An opinionated toast component for React.
 * The Sonner component provides beautiful, accessible toasts
 * with multiple variants and async support.
 */
const meta: Meta<typeof Toaster> = {
  title: "Components/Basic/Sonner",
  component: Toaster,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div>
        <Story />
        <Toaster />
      </div>
    ),
  ],
  argTypes: {},
  args: {},
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ---------------------------------- */
/* 🟢 Default Toast                   */
/* ---------------------------------- */
export const Default: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center">
      <Button
        onClick={() =>
          toast("Event has been created", {
            description: new Date().toLocaleString(),
          })
        }
      >
        Show Toast
      </Button>
    </div>
  ),
};

/* ---------------------------------- */
/* 🟣 Toast Types                      */
/* ---------------------------------- */
export const ToastTypes: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center">
      <div className="grid grid-cols-2 gap-4">
        <Button onClick={() => toast.success("Success message")}>
          Success
        </Button>
        <Button onClick={() => toast.error("Error message")}>Error</Button>
        <Button onClick={() => toast.warning("Warning message")}>
          Warning
        </Button>
        <Button onClick={() => toast.info("Info message")}>Info</Button>
        <Button onClick={() => toast.loading("Loading...")}>Loading</Button>
        <Button
          onClick={() =>
            toast("Custom Toast", {
              description: "This is a custom toast with 5s duration.",
              duration: 5000,
            })
          }
        >
          Custom
        </Button>
      </div>
    </div>
  ),
};

/* ---------------------------------- */
/* 🟡 With Description                 */
/* ---------------------------------- */
export const WithDescription: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center">
      <Button
        onClick={() =>
          toast("New Update Available!", {
            description: "Version 2.1.0 includes bug fixes and new features.",
          })
        }
      >
        Show Update Toast
      </Button>
    </div>
  ),
};

/* ---------------------------------- */
/* 🔵 Promise-based Toasts (Async)     */
/* ---------------------------------- */
export const PromiseToast: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center">
      <Button
        onClick={() => {
          const promise = new Promise((resolve, reject) => {
            setTimeout(() => {
              Math.random() > 0.5 ? resolve("Success!") : reject("Failed!");
            }, 2000);
          });

          toast.promise(promise, {
            loading: "Saving data...",
            success: "Data saved successfully!",
            error: "Failed to save data",
          });
        }}
      >
        Save Data
      </Button>
    </div>
  ),
};

/* ---------------------------------- */
/* 🧡 Custom Duration & Position        */
/* ---------------------------------- */
export const CustomPositionAndDuration: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center">
      <Button
        onClick={() =>
          toast("Top-center Toast", {
            description: "This toast appears at the top center for 8 seconds.",
            position: "top-center",
            duration: 8000,
          })
        }
      >
        Show Custom Toast
      </Button>
    </div>
  ),
};
