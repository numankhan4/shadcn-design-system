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
      table: { defaultValue: { summary: "sm" } },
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
    // FABMenu Popover positioning props
    side: {
      control: "select",
      options: ["top", "right", "bottom", "left"],
      description: "Popover side - auto-adjusts based on available space for collision detection",
      table: { defaultValue: { summary: "auto (based on menuDirection)" } },
    },
    align: {
      control: "select",
      options: ["start", "center", "end"],
      description: "Popover alignment along the side",
      table: { defaultValue: { summary: "center" } },
    },
    sideOffset: {
      control: { type: "number", min: 0, max: 50, step: 1 },
      description: "Distance in pixels between trigger and menu",
      table: { defaultValue: { summary: "4" } },
    },
    collisionPadding: {
      control: { type: "number", min: 0, max: 50, step: 2 },
      description: "Padding from viewport edges for collision detection",
      table: { defaultValue: { summary: "16" } },
    },
    gap: {
      control: "text",
      description: "Gap between menu items (CSS value like '0.5rem', '8px', '1rem')",
      table: { defaultValue: { summary: "0.75rem" } },
    },
    showBackdrop: {
      control: "boolean",
      description: "Show full-screen backdrop overlay when menu is open. Creates a darker background behind the FAB.",
      table: { defaultValue: { summary: "false" } },
    },
    backdropOpacity: {
      control: { type: "number", min: 0, max: 1, step: 0.1 },
      description: "Backdrop overlay opacity (0-1). Only visible when showBackdrop=true. Try 0.5 for subtle, 0.8 for strong.",
      table: { defaultValue: { summary: "0.3" } },
    },
  } as any, 
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all FAB configurations
 */
export const Playground: Story = {
  render: (args) => {
    const {
      // FABMenu props
      side,
      align,
      sideOffset,
      collisionPadding,
      gap,
      loop = true,
      autoFocus = true,
      // FABRoot props
      ...rootProps
    } = args

    return (
      <div className="min-h-[500px] bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">FAB Playground</h1>
          <p className="text-gray-600 mb-4">
            The FAB is positioned using the controls below. Try different positions, sizes, variants, and menu positioning options.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <h3 className="font-semibold text-sm text-blue-900 mb-2">Interactive Controls - Try These!</h3>
            <ul className="text-xs text-blue-800 space-y-1">
              <li><strong>Smart Positioning:</strong> Menu uses Popover for automatic collision detection - it adapts to available space!</li>
              <li><strong>Side Offset:</strong> Adjust distance between trigger button and menu (try 0-20px)</li>
              <li><strong>Collision Padding:</strong> Space from viewport edges (increase to see menu reposition near edges)</li>
              <li><strong>Alignment:</strong> Try "start", "center", or "end" alignment along the menu side</li>
              <li><strong>Backdrop:</strong> Toggle showBackdrop=true with backdropOpacity=0.5+ to darken background</li>
              <li><strong>Keyboard Nav:</strong> Open menu and use arrow keys. Try loop=false to stop at ends</li>
              <li><strong>Edge Testing:</strong> Move FAB to different corners to see collision detection in action</li>
            </ul>
          </div>
        </div>

        <FABRoot {...rootProps}>
          <FABTrigger icon="Plus">
            <FABBadge />
          </FABTrigger>

          <FABMenu
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionPadding={collisionPadding}
            gap={gap}
            loop={loop}
            autoFocus={autoFocus}
          >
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
    // FABRoot props
    position: "bottom-left",
    size: "sm",
    variant: "primary",
    shape: "circle",
    menuDirection: "up",
    showBackdrop: false,
    backdropOpacity: 0.3,
    // FABMenu props
    align: "center",
    sideOffset: 4,
    collisionPadding: 16,
    loop: true,
    autoFocus: true,
  },
}

/**
 * FAB with notification badge and different positions. You can fully customise badge by passing Shadcn default variants and also custom styles.
 */
export const BadgeAndPosition: Story = {
  render: () => {
    return (
      <div className="min-h-[500px] bg-gray-50 relative p-8">
        <div className="max-w-4xl mx-auto">

          <div className="">
            {/* Default Shadcn variants */}
            <div className="space-y-4">
              <div>
                <FABRoot position="top-left">
                  <p className="text-xs text-gray-600 mb-2">Badge variant="destructive" and <br /> position="top-left"</p>
                  <FABTrigger icon="Bell" size="lg">
                    <FABBadge count={5} variant="destructive" />
                  </FABTrigger>
                </FABRoot>
                
              </div>

              <div>
                <FABRoot position="top-center">
                   <p className="text-xs text-gray-600 mb-2">Badge variant="default" and <br /> position="top-center"</p>
                  <FABTrigger icon="Bell" size="lg" variant="secondary">
                    <FABBadge count={3} variant="default" />
                  </FABTrigger>
                </FABRoot>
               
              </div>

              <div>
                <FABRoot position="top-right">
                  <p className="text-xs text-gray-600 mb-2">Badge variant="secondary" and <br /> position="top-right"</p>
                  <FABTrigger icon="Bell" size="lg" variant="success">
                    <FABBadge count={12} variant="secondary" />
                  </FABTrigger>
                </FABRoot>
                
              </div>
            </div>

            {/* Custom styling */}
            <div className="space-y-4">              
              <div>
                <FABRoot position="bottom-left">
                  <p className="text-xs text-gray-600 mb-2">Custom color + pulse animation and <br /> position="bottom-left"</p>
                  <FABTrigger icon="Mail" size="lg">
                    <FABBadge 
                      count={7}
                      color="#10b981"
                      className="animate-pulse"
                    />
                  </FABTrigger>
                </FABRoot>
                
              </div>

              {/* <div>
                <FABRoot position="bottom-center">
                  <p className="text-xs text-gray-600">maxCount=99 (shows 99+) and <br /> position="bottom-center"</p>
                  <FABTrigger icon="MessageCircle" size="lg" variant="secondary">
                    <FABBadge 
                      count={150}
                      maxCount={99}
                      className="scale-110"
                    />
                  </FABTrigger>
                </FABRoot>
                
              </div> */}

              <div>
                <FABRoot position="bottom-right">
                  <p className="text-xs text-gray-600 mb-2">Dot badge + ping animation and <br /> position="bottom-right"</p>
                  <FABTrigger icon="Heart" size="lg" variant="destructive">
                    <FABBadge 
                      dot 
                      className="animate-ping"
                    />
                  </FABTrigger>
                </FABRoot>
                
              </div>

              <div>
                <FABRoot position="bottom-center">
                   <p className="text-xs text-gray-600 mb-2">Custom offset position of badge and <br /> position bottom-center</p>
                  <FABTrigger icon="ShoppingCart" size="lg" variant="warning">
                    <FABBadge 
                      count={25}
                      offset={{ x: -8, y: -8 }}
                    />
                  </FABTrigger>
                </FABRoot>
               
              </div>
            </div>
            
          </div>
        </div>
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
        <FABRoot closeOnItemClick position="bottom-left" onItemClick={(item) => alert(`Clicked: ${item.label}`)}>
          <FABTrigger icon="Plus" rotateOnOpen  />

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
            <span className="mr-2">Up</span>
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
            <span className="mr-2">Down</span>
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
            <span className="mr-2">Left</span> 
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
            <span className="mr-2">Right</span>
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

