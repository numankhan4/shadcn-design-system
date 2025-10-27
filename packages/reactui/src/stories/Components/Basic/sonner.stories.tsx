import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { Button } from "../../../components/ui/Button";
import { toast, Toaster } from "sonner";

/**
 * An opinionated toast component for React.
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
  argTypes: {
    position: {
      control: { type: 'select' },
      options: ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right']
    },
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark', 'system']
    },
    richColors: { control: 'boolean' },
    expand: { control: 'boolean' },
    closeButton: { control: 'boolean' },
  },
  args: {
    position: "bottom-right",
    theme: "system",
    richColors: false,
    expand: false,
    closeButton: false,
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Toaster>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the toaster.
 */
export const Default: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center space-x-2">
      <Button
        onClick={() =>
          toast("Event has been created", {
            description: new Date().toLocaleString(),
            action: {
              label: "Undo",
              onClick: () => action("Undo clicked")(),
            },
          })
        }
      >
        Show Toast
      </Button>
    </div>
  ),
};

/**
 * Different toast types with various styling options.
 */
export const ToastTypes: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center">
      <div className="grid grid-cols-2 gap-4">
        <Button onClick={() => toast.success("Success message")}>
          Success
        </Button>
        <Button onClick={() => toast.error("Error message")}>
          Error
        </Button>
        <Button onClick={() => toast.warning("Warning message")}>
          Warning
        </Button>
        <Button onClick={() => toast.info("Info message")}>
          Info
        </Button>
        <Button onClick={() => toast.loading("Loading...")}>
          Loading
        </Button>
        <Button 
          onClick={() => toast("Custom", {
            description: "This is a custom toast",
            duration: 5000,
          })}
        >
          Custom
        </Button>
      </div>
    </div>
  ),
};

/**
 * Toast with action buttons and rich content.
 */
export const WithActions: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center space-x-2">
      <Button
        onClick={() =>
          toast("Event scheduled", {
            description: "Your meeting is scheduled for tomorrow at 10 AM",
            action: {
              label: "View",
              onClick: () => action("View clicked")(),
            },
          })
        }
      >
        Schedule Event
      </Button>
    </div>
  ),
};

/**
 * Promise-based toasts for async operations.
 */
export const PromiseToast: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center space-x-2">
      <Button
        onClick={() => {
          const promise = new Promise((resolve, reject) => {
            setTimeout(() => {
              Math.random() > 0.5 ? resolve("Success!") : reject("Failed!");
            }, 2000);
          });

          toast.promise(promise, {
            loading: 'Saving data...',
            success: 'Data saved successfully!',
            error: 'Failed to save data',
          });
        }}
      >
        Save Data
      </Button>
    </div>
  ),
};