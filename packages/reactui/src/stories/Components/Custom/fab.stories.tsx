import type { Meta, StoryObj } from "@storybook/react"
import React from "react"
import {
  FABRoot,
  FABTrigger,
  FABBadge,
  FABMenu,
  FABItem,
  FABLabel,
} from "../../../components/custom/fab"
import { cn } from "../../../utils/cn"

const meta: Meta<typeof FABRoot> = {
  title: "Components/Custom/FAB",
  component: FABRoot,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "A production-ready Floating Action Button (FAB) component with support for badges, menus, animations, and multiple positioning options. Built with composable architecture for maximum flexibility.",
      },
    },
  },
  argTypes: {
    position: {
      control: "select",
      options: ["bottom-right", "bottom-left", "top-right", "top-left", "bottom-center", "top-center"],
      description: "Position of the FAB on screen",
      table: { defaultValue: { summary: "bottom-right" } },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
      description: "Size variant",
      table: { defaultValue: { summary: "md" } },
    },
    variant: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "destructive", "outline", "ghost"],
      description: "Color variant",
      table: { defaultValue: { summary: "primary" } },
    },
    shape: {
      control: "select",
      options: ["circle", "square", "pill"],
      description: "Button shape",
      table: { defaultValue: { summary: "circle" } },
    },
    menuDirection: {
      control: "select",
      options: ["up", "down", "left", "right"],
      description: "Direction menu items appear",
      table: { defaultValue: { summary: "up" } },
    },
    badgeCount: {
      control: { type: "number", min: 0, max: 999 },
      description: "Notification count",
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all FAB configurations
 */
export const Playground: Story = {
  render: (args) => {
    return (
      <div className="min-h-[500px] bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">FAB Playground</h1>
          <p className="text-gray-600 mb-8">
            The FAB is positioned using the controls below. Try different positions, sizes, and variants.
          </p>
        </div>

        <FABRoot {...args}>
          <FABTrigger icon="Plus">
            <FABBadge />
          </FABTrigger>

          <FABMenu>
            <FABItem id="message" label="Message" icon="MessageCircle">
              <FABLabel>Send Message</FABLabel>
            </FABItem>

            <FABItem id="call" label="Call" icon="Phone">
              <FABLabel>Call</FABLabel>
            </FABItem>

            <FABItem id="email" label="Email" icon="Mail">
              <FABLabel>Email</FABLabel>
            </FABItem>
          </FABMenu>
        </FABRoot>
      </div>
    )
  },
  args: {
    position: "bottom-right",
    size: "md",
    variant: "primary",
    shape: "circle",
    menuDirection: "up",
    badgeCount: 3,
    showBadge: true,
  },
}

/**
 * Basic FAB with simple click action
 */
export const Basic: Story = {
  render: () => {
    return (
      <div className="min-h-[500px] bg-gray-50 relative">
        <FABRoot onClick={() => alert("FAB clicked!")}>
          <FABTrigger icon="Plus" />
        </FABRoot>
      </div>
    )
  },
}

/**
 * FAB with notification badge
 */
export const WithBadge: Story = {
  render: () => {
    const [count, setCount] = React.useState(5)

    return (
      <div className=" bg-gray-50 relative p-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Notification Counter</h2>
          <p className="text-gray-600 mb-4">Badge count: {count}</p>
          <div className="flex gap-2">
            <button
              onClick={() => setCount(c => c + 1)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Increment
            </button>
            <button
              onClick={() => setCount(c => Math.max(0, c - 1))}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              Decrement
            </button>
            <button
              onClick={() => setCount(0)}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Reset
            </button>
          </div>
        </div>

        <FABRoot badgeCount={count} showBadge={true}>
          <FABTrigger icon="Bell">
            <FABBadge />
          </FABTrigger>
        </FABRoot>
      </div>
    )
  },
}

/**
 * FAB with action menu
 */
export const WithMenu: Story = {
  render: () => {
    return (
      <div className="min-h-[500px] bg-gray-50 relative">
        <FABRoot closeOnItemClick onItemClick={(item) => alert(`Clicked: ${item.label}`)}>
          <FABTrigger icon="Plus" rotateOnOpen />

          <FABMenu>
            <FABItem id="edit" label="Edit" icon="Edit">
              <FABLabel>Edit</FABLabel>
            </FABItem>

            <FABItem id="share" label="Share" icon="Share2">
              <FABLabel>Share</FABLabel>
            </FABItem>

            <FABItem id="like" label="Like" icon="Heart">
              <FABLabel>Like</FABLabel>
            </FABItem>
          </FABMenu>
        </FABRoot>
      </div>
    )
  },
}

/**
 * All position variants
 */
export const AllPositions: Story = {
  render: () => {
    return (
      <div className="min-h-[500px] bg-gray-50 relative p-8">
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold">All Positions</h2>
          <p className="text-gray-600">FABs positioned at all corners and centers</p>
        </div>

        {/* Bottom Right */}
        <FABRoot position="bottom-right">
          <FABTrigger icon="Plus" size="sm" />
        </FABRoot>

        {/* Bottom Left */}
        <FABRoot position="bottom-left">
          <FABTrigger icon="Mail" size="sm" variant="secondary" />
        </FABRoot>

        {/* Top Right */}
        <FABRoot position="top-right">
          <FABTrigger icon="Bell" size="sm" variant="success" />
        </FABRoot>

        {/* Top Left */}
        <FABRoot position="top-left">
          <FABTrigger icon="Heart" size="sm" variant="destructive" />
        </FABRoot>

        {/* Bottom Center */}
        <FABRoot position="bottom-center">
          <FABTrigger icon="MessageCircle" size="sm" variant="warning" />
        </FABRoot>

        {/* Top Center */}
        <FABRoot position="top-center">
          <FABTrigger icon="Share2" size="sm" variant="outline" />
        </FABRoot>
      </div>
    )
  },
}

/**
 * Different sizes
 */
export const Sizes: Story = {
  render: () => {
    return (
      <div className="min-h-[500px] bg-gray-50 p-8">
        <div className="">
          <FABRoot position="bottom-center" size="sm" offset={50}>
            <FABTrigger icon="Plus" />
          </FABRoot>
          
          <FABRoot position="bottom-center" size="md" offset={150}>
            <FABTrigger icon="Plus" />
          </FABRoot>

          
          <FABRoot position="bottom-center" size="lg" offset={250}>
            <FABTrigger icon="Plus" />
          </FABRoot>

          
          <FABRoot position="bottom-center" size="xl" offset={350}>
            <FABTrigger icon="Plus" />
          </FABRoot>
        </div>
      </div>
    )
  },
}


/**
 * With backdrop overlay
 */
export const WithBackdrop: Story = {
  render: () => {
    return (
      <div className="min-h-[500px] bg-gray-50 relative p-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Page Content</h2>
          <p className="text-gray-600 mb-4">
            Click the FAB to open the menu. Notice the backdrop overlay that appears.
          </p>
          <div className="prose">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>
        </div>

        <FABRoot showBackdrop backdropOpacity={0.5}>
          <FABTrigger icon="Plus" rotateOnOpen />

          <FABMenu>
            <FABItem id="message" label="Message" icon="MessageCircle">
              <FABLabel>Message</FABLabel>
            </FABItem>

            <FABItem id="call" label="Call" icon="Phone">
              <FABLabel>Call</FABLabel>
            </FABItem>

            <FABItem id="email" label="Email" icon="Mail">
              <FABLabel>Email</FABLabel>
            </FABItem>
          </FABMenu>
        </FABRoot>
      </div>
    )
  },
}

/**
 * Menu directions
 */
export const MenuDirections: Story = {
  render: () => {
    return (
      <div className="min-h-[500px] bg-gray-50 grid grid-cols-2 grid-rows-2 gap-8 p-8">
        {/* Up */}
        <div className="flex flex-col items-center justify-end pb-16">
          <FABRoot position="bottom-center" menuDirection="up" offset={50}>
            <FABTrigger icon="Plus" rotateOnOpen />
            <FABMenu>
              <FABItem id="1" label="Action 1" icon="Edit" />
              <FABItem id="2" label="Action 2" icon="Share2" />
              <FABItem id="3" label="Action 3" icon="Heart" />
            </FABMenu>
          </FABRoot>
        </div>

        {/* Down */}
        <div className="flex flex-col items-center justify-start pt-16">
          <FABRoot position="top-center" menuDirection="down" offset={50}>
            <FABTrigger icon="Plus" rotateOnOpen />
            <FABMenu>
              <FABItem id="1" label="Action 1" icon="Edit" />
              <FABItem id="2" label="Action 2" icon="Share2" />
              <FABItem id="3" label="Action 3" icon="Heart" />
            </FABMenu>
          </FABRoot>
        </div>

        {/* Left */}
        <div className="flex items-center justify-end pr-16">
          <FABRoot position="bottom-right" menuDirection="left" offset={50}>
            <FABTrigger icon="Plus" rotateOnOpen />
            <FABMenu>
              <FABItem id="1" label="Action 1" icon="Edit" />
              <FABItem id="2" label="Action 2" icon="Share2" />
              <FABItem id="3" label="Action 3" icon="Heart" />
            </FABMenu>
          </FABRoot>
        </div>

        {/* Right */}
        <div className="flex items-center justify-start pl-16">
          <FABRoot position="bottom-left" menuDirection="right" offset={50}>
            <FABTrigger icon="Plus" rotateOnOpen />
            <FABMenu>
              <FABItem id="1" label="Action 1" icon="Edit" />
              <FABItem id="2" label="Action 2" icon="Share2" />
              <FABItem id="3" label="Action 3" icon="Heart" />
            </FABMenu>
          </FABRoot>
        </div>
      </div>
    )
  },
}

/**
 * Controlled state example
 */
export const Controlled: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false)
    const [notifications, setNotifications] = React.useState(5)

    return (
      <div className=" bg-gray-50 relative p-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Controlled FAB</h2>
          
          <div className="space-y-4 mb-8">
            <div>
              <p className="text-sm font-medium mb-2">Menu State: {isOpen ? "Open" : "Closed"}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsOpen(true)}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Open Menu
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  Close Menu
                </button>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Notifications: {notifications}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setNotifications(n => n + 1)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Notification
                </button>
                <button
                  onClick={() => setNotifications(0)}
                  className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>
        </div>

        <FABRoot 
          open={isOpen} 
          onOpenChange={setIsOpen}
          badgeCount={notifications}
          showBadge={true}
        >
          <FABTrigger icon="Plus">
            <FABBadge />
          </FABTrigger>

          <FABMenu>
            <FABItem 
              id="message" 
              label="Message" 
              icon="MessageCircle"
              onClick={() => setNotifications(n => Math.max(0, n - 1))}
            />
            <FABItem id="call" label="Call" icon="Phone" />
            <FABItem id="email" label="Email" icon="Mail" />
          </FABMenu>
        </FABRoot>
      </div>
    )
  },
}

/**
 * Programmatic control with ref
 */
export const WithRef: Story = {
  render: () => {
    const fabRef = React.useRef<any>(null)

    return (
      <div className="min-h-[500px] bg-gray-50 relative p-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Ref Control</h2>
          <p className="text-gray-600 mb-4">Control FAB programmatically using ref methods</p>
          
          <div className="flex gap-2">
            <button
              onClick={() => fabRef.current?.open()}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Open
            </button>
            <button
              onClick={() => fabRef.current?.close()}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Close
            </button>
            <button
              onClick={() => fabRef.current?.toggle()}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Toggle
            </button>
            <button
              onClick={() => alert(`FAB is ${fabRef.current?.isOpen() ? 'open' : 'closed'}`)}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              Check State
            </button>
          </div>
        </div>

        <FABRoot ref={fabRef}>
          <FABTrigger icon="Plus" rotateOnOpen />
          <FABMenu>
            <FABItem id="edit" label="Edit" icon="Edit" />
            <FABItem id="share" label="Share" icon="Share2" />
            <FABItem id="like" label="Like" icon="Heart" />
          </FABMenu>
        </FABRoot>
      </div>
    )
  },
}

/**
 * Lifecycle events demonstration
 */
export const LifecycleEvents: Story = {
  render: () => {
    const [events, setEvents] = React.useState<string[]>([])
    const [preventClose, setPreventClose] = React.useState(false)

    const addEvent = (event: string) => {
      setEvents(prev => [...prev.slice(-9), `[${new Date().toLocaleTimeString()}] ${event}`])
    }

    return (
      <div className="min-h-[500px] bg-gray-50 relative p-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Lifecycle Events</h2>
          <p className="text-gray-600 mb-4">
            Monitor all FAB lifecycle events. Try preventing close actions!
          </p>

          <div className="mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={preventClose}
                onChange={(e) => setPreventClose(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium">
                Prevent closing (onBeforeClose returns false)
              </span>
            </label>
          </div>

          <div className="bg-white rounded-lg border p-4 max-h-[300px] overflow-auto">
            <h3 className="text-sm font-semibold mb-2">Event Log:</h3>
            {events.length === 0 ? (
              <p className="text-sm text-gray-400">No events yet. Click the FAB to start.</p>
            ) : (
              <div className="space-y-1">
                {events.map((event, i) => (
                  <div key={i} className="text-xs font-mono text-gray-700 py-1 px-2 bg-gray-50 rounded">
                    {event}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <FABRoot 
          showBackdrop
          onOpen={() => addEvent("✅ onOpen() - Menu opened")}
          onClose={() => addEvent("❌ onClose() - Menu closed")}
          onBeforeOpen={() => {
            addEvent("⏳ onBeforeOpen() - About to open")
            return true
          }}
          onBeforeClose={() => {
            addEvent(`⏳ onBeforeClose() - About to close ${preventClose ? "(CANCELLED)" : ""}`)
            return !preventClose
          }}
          onBackdropClick={() => addEvent("🖱️ onBackdropClick() - Backdrop clicked")}
          onItemClick={(item) => addEvent(`🎯 onItemClick() - "${item.label}" clicked`)}
        >
          <FABTrigger 
            icon="Settings" 
            onClick={() => addEvent("👆 onClick() - Trigger clicked")}
          />

          <FABMenu>
            <FABItem id="profile" label="Profile" icon="User">
              <FABLabel>Profile</FABLabel>
            </FABItem>

            <FABItem id="settings" label="Settings" icon="Settings">
              <FABLabel>Settings</FABLabel>
            </FABItem>

            <FABItem id="logout" label="Logout" icon="LogOut">
              <FABLabel>Logout</FABLabel>
            </FABItem>
          </FABMenu>
        </FABRoot>
      </div>
    )
  },
}

/**
 * Async lifecycle events with loading state
 */
export const AsyncLifecycle: Story = {
  render: () => {
    const [isLoading, setIsLoading] = React.useState(false)
    const [message, setMessage] = React.useState("")

    const simulateAsyncCheck = () => {
      return new Promise<boolean>((resolve) => {
        setIsLoading(true)
        setMessage("Checking permissions...")
        setTimeout(() => {
          const canOpen = Math.random() > 0.3 // 70% success rate
          setIsLoading(false)
          setMessage(canOpen ? "✅ Access granted!" : "❌ Access denied!")
          setTimeout(() => setMessage(""), 2000)
          resolve(canOpen)
        }, 1500)
      })
    }

    return (
      <div className="min-h-[500px] bg-gray-50 relative p-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Async Lifecycle Events</h2>
          <p className="text-gray-600 mb-4">
            Demonstrates async validation before opening. The FAB checks permissions asynchronously.
          </p>

          {message && (
            <div className={cn(
              "mb-4 p-4 rounded-lg border text-sm font-medium",
              message.includes("✅") ? "bg-green-50 border-green-200 text-green-800" :
              message.includes("❌") ? "bg-red-50 border-red-200 text-red-800" :
              "bg-blue-50 border-blue-200 text-blue-800"
            )}>
              {isLoading && (
                <div className="inline-block w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-2" />
              )}
              {message}
            </div>
          )}

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-900">
              <strong>Try clicking the FAB:</strong> It will simulate an async permission check (70% chance of success).
              If denied, the menu won't open!
            </p>
          </div>
        </div>

        <FABRoot 
          onBeforeOpen={simulateAsyncCheck}
          onOpen={() => console.log("Menu opened successfully")}
        >
          <FABTrigger 
            icon="Lock" 
            ariaLabel="Secure actions"
            disabled={isLoading}
          >
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-full">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </FABTrigger>

          <FABMenu>
            <FABItem id="admin" label="Admin Panel" icon="Shield">
              <FABLabel>Admin</FABLabel>
            </FABItem>

            <FABItem id="database" label="Database" icon="Database">
              <FABLabel>Database</FABLabel>
            </FABItem>

            <FABItem id="logs" label="View Logs" icon="FileText">
              <FABLabel>Logs</FABLabel>
            </FABItem>
          </FABMenu>
        </FABRoot>
      </div>
    )
  },
}