import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@c4/reactui/components/ui/Button";
import { toast, Toaster } from "sonner";
import { ContrastIcon } from "@c4/shad-icons";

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

/* ---------------------------------- */
/* 🎨 Custom Styled Variants           */
/* ---------------------------------- */
export const CustomStyledVariants: Story = {
  render: () => (
    <div className="flex min-h-96 items-center justify-center p-4">
      <div className="flex flex-col gap-4 w-full max-w-md">
        <Button
          onClick={() =>
            toast.custom(() => (
              <div className="w-full md:w-[495px] h-[72px] bg-background rounded-lg !border !border-opacity-50" style={{ boxShadow: "var(--shadow-default-lg)" }}>
                <div className="flex items-center gap-2 p-3.5 h-full">
                  <ContrastIcon className="size-6 shrink-0 text-foreground" />
                  <div className="flex-1">
                    <h5 className="text-sm font-medium text-foreground">Uh oh! Something went wrong.</h5>
                    <p className="text-xs font-normal text-secondary-foreground">Your message has been sent.</p>
                  </div>
                  <Button variant="secondary" className="h-7 text-xs text-secondary-foreground">
                    Try Again
                  </Button>
                </div>
              </div>
            ))
          }
        >
          Show Secondary
        </Button>

        <Button
          onClick={() =>
            toast.custom(() => (
              <div className="w-full md:w-[495px] h-[72px] bg-background rounded-lg !border !border-opacity-info-10" style={{ boxShadow: "var(--shadow-info-xs)" }}>
                <div className="flex items-center gap-2 p-3.5 h-full bg-opacity-info-20 rounded-md">
                  <ContrastIcon className="size-6 shrink-0 text-info-alt" />
                  <div className="flex-1">
                    <h5 className="text-sm font-medium text-info-alt">Uh oh! Something went wrong.</h5>
                    <p className="text-xs font-normal text-info-alt">Your message has been sent.</p>
                  </div>
                  <Button className="h-7 text-xs bg-info text-white hover:bg-info-alt">
                    Try Again
                  </Button>
                </div>
              </div>
            ))
          }
        >
          Show Info
        </Button>

        <Button
          onClick={() =>
            toast.custom(() => (
              <div className="w-full md:w-[495px] h-[72px] bg-background rounded-lg !border !border-opacity-success-10" style={{ boxShadow: "var(--shadow-success-xs)" }}>
                <div className="flex items-center gap-2 p-3.5 h-full bg-opacity-success-20 rounded-md">
                  <ContrastIcon className="size-6 shrink-0 text-success-alt" />
                  <div className="flex-1">
                    <h5 className="text-sm font-medium text-success-alt">Uh oh! Something went wrong.</h5>
                    <p className="text-xs font-normal text-success-alt">Your message has been sent.</p>
                  </div>
                  <Button className="h-7 text-xs bg-success text-white hover:bg-success-alt">
                    Try Again
                  </Button>
                </div>
              </div>
            ))
          }
        >
          Show Success
        </Button>

        <Button
          onClick={() =>
            toast.custom(() => (
              <div className="w-full md:w-[495px] h-[72px] bg-background rounded-lg !border !border-opacity-warning-10" style={{ boxShadow: "var(--shadow-warning-xs)" }}>
                <div className="flex items-center gap-2 p-3.5 h-full bg-opacity-warning-20 rounded-md">
                  <ContrastIcon className="size-6 shrink-0 text-warning-alt" />
                  <div className="flex-1">
                    <h5 className="text-sm font-medium text-warning-alt">Uh oh! Something went wrong.</h5>
                    <p className="text-xs font-normal text-warning-alt">Your message has been sent.</p>
                  </div>
                  <Button className="h-7 text-xs bg-warning text-white hover:bg-warning-alt">
                    Try Again
                  </Button>
                </div>
              </div>
            ))
          }
        >
          Show Warning
        </Button>

        <Button
          onClick={() =>
            toast.custom(() => (
              <div className="w-full md:w-[495px] h-[72px] bg-background rounded-lg !border !border-opacity-destructive-10" style={{ boxShadow: "var(--shadow-error-xs)" }}>
                <div className="flex items-center gap-2 p-3.5 h-full bg-opacity-destructive-20 rounded-md">
                  <ContrastIcon className="size-6 shrink-0 text-destructive-alt" />
                  <div className="flex-1">
                    <h5 className="text-sm font-medium text-destructive-alt">Uh oh! Something went wrong.</h5>
                    <p className="text-xs font-normal text-destructive-alt">Your message has been sent.</p>
                  </div>
                  <Button variant="destructive" className="h-7 text-xs text-white">
                    Try Again
                  </Button>
                </div>
              </div>
            ))
          }
          variant="destructive"
        >
          Show Destructive
        </Button>
      </div>
    </div>
  ),
};
