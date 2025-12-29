import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { TourPro, TourStep, SimpleTour, SimpleTourStep, DefaultIllustration } from '../../../../components/variants/tour/tour-pro';
import { Button } from '@c4/reactui';
import Illustrate from "./Illustration";
import TourSvg from "./Tour";
import Illustration2 from './Illustration2';


const meta: Meta<typeof TourPro> = {
  title: 'Components/Variants/TourPro',
  component: TourPro,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# TourPro Component

An advanced, flexible tour component system for creating interactive product tours and onboarding experiences in your React applications.

## Features

### 🎯 TourPro (Directive Tour)
- **Element-based guidance**: Attach tour steps to specific DOM elements
- **Spotlight effect**: Highlight target elements with customizable overlay
- **Smart positioning**: Automatic positioning with collision detection (top, bottom, left, right)
- **Multiple targeting methods**: CSS selectors, React refs, or element-returning functions
- **Interaction control**: Optionally disable interaction with highlighted elements
- **Customizable actions**: Configure skip, back, next, and finish buttons per step
- **Controlled/Uncontrolled modes**: Full control over tour state or let the component manage it
- **Custom illustrations**: Add visual elements to enhance each step

### 📢 SimpleTour (Non-Directive Tour)
- **Centered modal presentation**: Perfect for announcements and feature releases
- **Content flexibility**: Support for badges, titles, descriptions, illustrations, and custom content
- **Multiple layouts**: With/without illustrations, progress bars, or pagination dots
- **Auto-slide capability**: Automatically advance through steps with configurable intervals
- **Snooze functionality**: Let users dismiss and return later
- **Customizable actions**: Show/hide action buttons, customize labels and styles

## Use Cases

### TourPro - Best for:
- **Onboarding flows**: Guide new users through your application's key features
- **Feature announcements**: Highlight new functionality in specific UI areas
- **Complex workflows**: Step-by-step guidance for multi-step processes
- **Contextual help**: Provide in-context assistance for specific features

### SimpleTour - Best for:
- **Product updates**: Announce new features without element-specific guidance
- **Welcome messages**: Greet users with important information
- **Quick tips**: Share best practices or shortcuts
- **Multi-step announcements**: Present information in digestible chunks
- **Getting started guides**: Provide overview before directive tours

## API Overview

### TourPro Props
- \`steps\`: Array of tour steps with target elements and content
- \`open\`: Controls tour visibility
- \`showSpotlight\`: Enable/disable spotlight overlay effect
- \`size\`: Content size variant (sm, md, lg)
- \`currentStep\`: Controlled current step index
- \`onStepChange\`: Callback when step changes
- \`onComplete\`: Callback when tour completes
- \`onOpenChange\`: Callback when tour opens/closes

### SimpleTour Props
- \`steps\`: Array of content-only tour steps
- \`open\`: Controls tour visibility
- \`isPaginationDots\`: Show/hide pagination dots
- \`isProgressBar\`: Show linear progress bar
- \`isActionButtons\`: Show/hide action buttons
- \`isShowIllustration\`: Show/hide illustrations
- \`autoSlide\`: Enable automatic slide advancement
- \`autoSlideInterval\`: Interval for auto-slide (ms)
- \`dotsInline\`: Position dots inline with actions
- \`snoozeLabel\`: Customize snooze button text
- \`onSnooze\`: Callback when user snoozes
- \`onComplete\`: Callback when tour completes

## Accessibility

Both components are built with accessibility in mind:
- Keyboard navigation support (Arrow keys, Esc to close)
- Focus management
- ARIA labels and roles
- Screen reader friendly
- Reduced motion support

## Performance

- Efficient rendering with React optimization
- Smooth animations using CSS transforms
- Lightweight bundle size
- Portal-based rendering to avoid z-index conflicts
      `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    steps: {
      control: 'object',
      description: 'Array of tour steps to display. Each step can target a DOM element (TourPro) or be content-only (SimpleTour)',
      table: {
        type: { summary: 'TourStep[] | SimpleTourStep[]' }
      }
    },
    open: {
      control: 'boolean',
      description: 'Controls whether the tour is currently active and visible',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' }
      }
    },
    showSpotlight: {
      control: 'boolean',
      description: 'Show spotlight overlay effect that highlights the target element (TourPro only)',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' }
      }
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant for the tour content card',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' }
      }
    },
    currentStep: {
      control: 'number',
      description: 'Currently active step index (controlled mode)',
      table: {
        type: { summary: 'number' }
      }
    },
    onStepChange: {
      description: 'Callback fired when the current step changes',
      table: {
        type: { summary: '(step: number) => void' }
      }
    },
    onComplete: {
      description: 'Callback fired when the tour is completed',
      table: {
        type: { summary: '() => void' }
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof TourPro>;

/**
 * Complete Tour Example
 * 
 * Demonstrates a comprehensive product tour implementation with all key features:
 * 
 * **Features Demonstrated:**
 * - Multi-step tour with 4 distinct steps
 * - Spotlight effect highlighting target elements
 * - Various positioning strategies (bottom, right, left)
 * - Custom illustrations for visual enhancement
 * - Progressive disclosure of UI elements
 * - State persistence using localStorage
 * - Controlled tour state management
 * 
 * **Behavior:**
 * 1. **Step Navigation**: Users can move forward/backward through steps
 * 2. **Skip Functionality**: Users can skip the entire tour at any time
 * 3. **Spotlight Effect**: Each targeted element is highlighted with a spotlight overlay
 * 4. **Responsive Positioning**: Tour content automatically positions to avoid screen edges
 * 5. **Custom Actions per Step**: Last step shows "Finish" instead of "Next"
 * 6. **Completion Callback**: Tour completion is logged and saved to localStorage
 * 
 * **User Interactions:**
 * - Click "Start Tour" to begin the guided experience
 * - Use "Next" button or arrow keys to advance
 * - Use "Back" button to review previous steps
 * - Click "Skip" to exit the tour early
 * - Click outside or press Esc to close
 * - Click "Stop Tour" to manually close the tour
 * - Click "Reset Tour Status" to clear localStorage flag
 * 
 * **Implementation Notes:**
 * - Tour state is managed with React useState
 * - Current step is tracked separately for external control
 * - Each step has customizable spacing (spotlightPadding)
 * - The tour uses CSS selectors to target elements
 * - Size variant is set to 'lg' for larger content display
 */
export const CompleteTour: Story = {
  render: () => {
    const [tourOpen, setTourOpen] = React.useState(true);
    const [currentStep, setCurrentStep] = React.useState(0);

    const tourSteps: TourStep[] = [
      {
        target: '#welcome-section',
        title: 'Welcome to Our App! 👋',
        description: 'This is the main dashboard where you can see all your important information at a glance.',
        position: 'bottom',
        spotlightPadding: 16,
        illustration: <TourSvg width={"100%"} />
      },
      {
        target: '#navigation-menu',
        title: 'Navigation Menu',
        description: 'Use this menu to navigate between different sections of the application.',
        position: 'right',
        spotlightPadding: 12,
        illustration: <TourSvg width={"100%"} />
      },
      {
        target: '#search-bar',
        title: 'Search Functionality',
        description: 'Quickly find what you need using our powerful search feature.',
        position: 'left',
        illustration: <TourSvg width={"100%"} />
      },
      {
        target: '#user-profile',
        title: 'Your Profile',
        description: 'Access your account settings and preferences here.',
        position: 'left',
        illustration: <TourSvg width={"100%"} />,
        actions: {
          skip: true,
          back: true,
          next: false,
          finish: true,
        },
      },
    ];

    const handleTourComplete = () => {
      console.log('Tour completed!');
      localStorage.setItem('tourCompleted', 'true');
    };

    const startTour = () => {
      setCurrentStep(currentStep || 0);
      setTourOpen(true);
    };

    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div id="welcome-section" className="bg-card p-8 rounded-lg [box-shadow:var(--shadow-default-md)] border">
            <h1 className="text-4xl font-bold mb-2">Welcome Dashboard</h1>
            <p className="text-muted-foreground">
              Your central hub for all activities
            </p>
          </div>

          {/* Navigation Menu */}
          <div className="flex gap-4">
            <div id="navigation-menu" className="bg-card p-6 rounded-lg [box-shadow:var(--shadow-default-md)] border flex-1">
              <h2 className="text-xl font-semibold mb-4">Navigation</h2>
              <ul className="space-y-2">
                <li className="p-2 hover:bg-accent rounded cursor-pointer">Home</li>
                <li className="p-2 hover:bg-accent rounded cursor-pointer">Projects</li>
                <li className="p-2 hover:bg-accent rounded cursor-pointer">Tasks</li>
                <li className="p-2 hover:bg-accent rounded cursor-pointer">Reports</li>
              </ul>
            </div>

            {/* Main Content */}
            <div className="flex-[2] space-y-4">
              {/* Search Bar */}
              <div id="search-bar" className="bg-card p-4 rounded-lg [box-shadow:var(--shadow-default-md)] border">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full p-2 border rounded"
                />
              </div>

              {/* User Profile */}
              <div id="user-profile" className="bg-card p-6 rounded-lg [box-shadow:var(--shadow-default-md)] border">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold">
                    U
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">User Name</h3>
                    <p className="text-sm text-muted-foreground">user@example.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tour Controls */}
          <div className="bg-card p-6 rounded-lg [box-shadow:var(--shadow-default-md)] border">
            <h2 className="text-xl font-semibold mb-4">Product Tour Controls</h2>
            <div className="flex gap-4">
              <Button onClick={startTour}>
                Start Tour
              </Button>
              <Button
                variant="outline"
                onClick={() => setTourOpen(false)}
              >
                Stop Tour
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentStep(0);
                  localStorage.removeItem('tourCompleted')
                }
                }
              >
                Reset Tour Status
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Current Step: {currentStep + 1} of {tourSteps.length}
            </p>
          </div>
        </div>

        {/* Tour Component */}


        <TourPro
          steps={tourSteps}
          open={tourOpen}
          onOpenChange={setTourOpen}
          currentStep={currentStep}
          onStepChange={setCurrentStep}
          showSpotlight={true}
          size="lg"
          titleClassName='text-card-foreground text-lg'
          descriptionClassName='text-sm text-muted-foreground font-normal leading-5'
          onComplete={handleTourComplete}
          className='w-[300px] sm:w-[375px] [box-shadow:var(--shadow-default-md)] gap-0'
        />

      </div>
    );
  },
};

/**
 * Basic Tour Example
 * 
 * A minimal implementation showing the essential tour functionality with just two steps.
 * 
 * **Features Demonstrated:**
 * - Minimal 2-step tour configuration
 * - Simple element targeting using CSS ID selectors
 * - Basic positioning (bottom and top)
 * - Default action buttons
 * - Uncontrolled mode (component manages its own state)
 * 
 * **Behavior:**
 * 1. **Automatic Step Management**: Component internally handles step progression
 * 2. **Standard Actions**: All steps have default skip, back, and next buttons
 * 3. **Simple Targeting**: Uses straightforward CSS selectors (#demo-button, #demo-input)
 * 4. **Auto-positioning**: Content positions relative to target element
 * 
 * **User Interactions:**
 * - Click "Start Basic Tour" to initiate the tour
 * - Navigate using "Next" and "Back" buttons
 * - Skip at any time to close the tour
 * - Tour automatically closes after last step
 * 
 * **Implementation Notes:**
 * - Minimal props configuration
 * - Only manages open/close state
 * - Step progression handled internally by component
 * - Perfect starting point for simple implementations
 * - No custom illustrations (uses default layout)
 */
export const BasicTour: Story = {
  render: () => {
    const [tourOpen, setTourOpen] = React.useState(false);

    const steps: TourStep[] = [
      {
        target: '#demo-button',
        title: 'Welcome!',
        description: 'Click this button to perform an action',
        position: 'bottom',
        illustration: <TourSvg />
      },
      {
        target: '#demo-input',
        title: 'Input Field',
        description: 'Enter your information here',
        position: 'top',
        illustration: <TourSvg />
      },
    ];

    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="bg-card p-6 rounded-lg border">
            <h2 className="text-2xl font-bold mb-4">Basic Tour Demo</h2>
            <div className="space-y-4">
              <div>
                <button
                  id="demo-button"
                  className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
                >
                  Demo Button
                </button>
              </div>
              <div>
                <input
                  id="demo-input"
                  type="text"
                  placeholder="Demo Input"
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>
          </div>

          <Button onClick={() => setTourOpen(true)}>
            Start Basic Tour
          </Button>
        </div>

        <TourPro
          steps={steps}
          open={tourOpen}
          onOpenChange={setTourOpen}
          titleClassName='text-card-foreground text-lg'
          descriptionClassName='text-base text-muted-foreground font-normal leading-5'
          className='w-[375px] [box-shadow:var(--shadow-default-md)] gap-0'
        />
      </div>
    );
  },
};

/**
 * Advanced Tour with Different Targeting Methods
 * 
 * Showcases the flexibility of element targeting strategies available in TourPro.
 * 
 * **Features Demonstrated:**
 * - **CSS Class Selector**: Target elements using class names (.dynamic-element)
 * - **React Ref**: Direct element reference using useRef hook
 * - **Data Attribute**: Target using custom data attributes ([data-tour="special"])
 * - **Interaction Control**: Demonstrates disableInteraction property
 * - **Spotlight Effect**: Active spotlight highlighting
 * 
 * **Targeting Methods Explained:**
 * 
 * 1. **Class Selector** (`.dynamic-element`):
 *    - Most flexible for multiple or dynamically generated elements
 *    - Targets the first matching element
 *    - Good for components that may re-render
 * 
 * 2. **React Ref** (`() => targetRef.current`):
 *    - Direct, type-safe reference to specific element
 *    - Best performance (no DOM query needed)
 *    - Ideal for controlled, specific targeting
 *    - Most reliable for dynamic content
 * 
 * 3. **Data Attribute** (`[data-tour="special"]`):
 *    - Semantic targeting using custom attributes
 *    - Doesn't pollute CSS classes
 *    - Great for tour-specific element marking
 *    - Easy to add/remove without affecting styles
 * 
 * **Behavior:**
 * 1. **Step 1**: Targets element by class - user can interact normally
 * 2. **Step 2**: Targets element by ref - user can interact normally
 * 3. **Step 3**: Targets by data attribute - interaction disabled
 * 
 * **User Interactions:**
 * - Step 3 demonstrates `disableInteraction: true` - users cannot click the highlighted element
 * - All other interactions follow standard tour navigation
 * - Spotlight clearly shows which element is being targeted
 * 
 * **Implementation Notes:**
 * - Shows three different targeting approaches in one tour
 * - Demonstrates when to use each targeting method
 * - Ref targeting requires function that returns the element
 * - Data attributes provide clean separation of concerns
 */
export const AdvancedTargeting: Story = {
  render: () => {
    const [tourOpen, setTourOpen] = React.useState(false);
    const targetRef = React.useRef<HTMLDivElement>(null);

    const advancedSteps: TourStep[] = [
      {
        target: '.dynamic-element',
        title: 'Dynamic Element',
        description: 'This targets elements by class name',
        position: 'top',
        illustration: <TourSvg />
      },
      {
        target: () => targetRef.current,
        title: 'Referenced Element',
        description: 'This uses a React ref to target the element',
        position: 'bottom',
        illustration: <TourSvg />
      },
      {
        target: '[data-tour="special"]',
        title: 'Special Feature',
        description: 'This targets elements by data attribute',
        position: 'left',
        disableInteraction: true,
        illustration: <TourSvg />
      },
    ];

    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold mb-6">Advanced Targeting Methods</h2>

          <div className="dynamic-element bg-card p-4 rounded border">
            <strong>Dynamic Element</strong> (targeted by class selector)
          </div>

          <div ref={targetRef} className="bg-card p-4 rounded border">
            <strong>Referenced Element</strong> (targeted using React ref)
          </div>

          <div data-tour="special" className="bg-card p-4 rounded border">
            <strong>Special Feature</strong> (targeted by data attribute)
          </div>

          <Button onClick={() => setTourOpen(true)}>
            Start Advanced Tour
          </Button>
        </div>

        <TourPro
          steps={advancedSteps}
          open={tourOpen}
          onOpenChange={setTourOpen}
          showSpotlight={true}
          titleClassName='text-card-foreground text-lg'
          descriptionClassName='text-base text-muted-foreground font-normal leading-5'
          className='w-[375px] [box-shadow:var(--shadow-default-md)] gap-0'
        />
      </div>
    );
  },
};


/**
 * Without Spotlight
 * 
 * Demonstrates tour functionality without the spotlight overlay effect.
 * 
 * **Features Demonstrated:**
 * - Tour without spotlight overlay (`showSpotlight={false}`)
 * - Allows full page interaction during tour
 * - Content positioning still works normally
 * - Less visually intrusive presentation
 * 
 * **Behavior:**
 * 1. **No Overlay**: No dark overlay covering the page
 * 2. **Full Interaction**: Users can click and interact with all page elements
 * 3. **Subtle Guidance**: Tour content appears near target elements without blocking UI
 * 4. **Standard Navigation**: All navigation features remain functional
 * 
 * **Use Cases:**
 * - When spotlight effect is too distracting
 * - For experienced users who need gentle reminders
 * - In dense UIs where overlay would obscure too much content
 * - For secondary or optional feature highlights
 * - When users need to interact with the page during the tour
 * 
 * **User Interactions:**
 * - All page elements remain fully interactive
 * - Users can scroll, click, and type normally
 * - Tour content appears as floating hints
 * - Navigation works the same as spotlighted tours
 * 
 * **Implementation Notes:**
 * - Simply set `showSpotlight={false}` prop
 * - All other tour functionality remains unchanged
 * - Target elements are not highlighted
 * - Consider using for less critical tours or tips
 */
export const WithoutSpotlight: Story = {
  render: () => {
    const [tourOpen, setTourOpen] = React.useState(false);

    const steps: TourStep[] = [
      {
        target: '#element-1',
        title: 'First Step',
        description: 'This tour has no spotlight effect',
        position: 'bottom',
        illustration: <TourSvg />
      },
      {
        target: '#element-2',
        title: 'Second Step',
        description: 'Users can interact normally with the page',
        position: 'bottom',
        illustration: <TourSvg />
      },
    ];

    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold mb-6">Tour Without Spotlight</h2>

          <div id="element-1" className="bg-card p-4 rounded border">
            Element 1
          </div>

          <div id="element-2" className="bg-card p-4 rounded border">
            Element 2
          </div>

          <Button onClick={() => setTourOpen(true)}>
            Start Tour (No Spotlight)
          </Button>
        </div>

        <TourPro
          steps={steps}
          open={tourOpen}
          onOpenChange={setTourOpen}
          showSpotlight={false}
          className='w-[375px] [box-shadow:var(--shadow-default-md)] gap-0'
          titleClassName='text-card-foreground text-lg'
          descriptionClassName='text-base text-muted-foreground font-normal leading-5'
        />
      </div>
    );
  },
};

/**
 * Size Variants
 * 
 * Showcases the three available size variants for tour content cards.
 * 
 * **Features Demonstrated:**
 * - Small (sm): Compact content display
 * - Medium (md): Default, balanced size
 * - Large (lg): Spacious content with more padding
 * - Dynamic size switching
 * - Reactive tour updates
 * 
 * **Size Specifications:**
 * 
 * **Small (sm)**:
 * - Best for: Brief tips, simple messages
 * - Padding: Minimal
 * - Font size: Smaller text
 * - Use case: Quick tooltips, simple instructions
 * 
 * **Medium (md)** - Default:
 * - Best for: Standard tours, balanced content
 * - Padding: Comfortable spacing
 * - Font size: Normal reading size
 * - Use case: Most general-purpose tours
 * 
 * **Large (lg)**:
 * - Best for: Rich content, illustrations, detailed explanations
 * - Padding: Generous spacing
 * - Font size: Comfortable reading
 * - Use case: Onboarding, feature announcements with visuals
 * 
 * **Behavior:**
 * 1. **Dynamic Switching**: Size changes are applied immediately
 * 2. **Tour Restart**: Tour briefly closes and reopens when size changes
 * 3. **Visual Feedback**: Active size button is highlighted
 * 4. **Responsive Content**: Content adjusts to size constraints
 * 
 * **User Interactions:**
 * - Click SM, MD, or LG buttons to switch sizes
 * - Tour automatically restarts with new size
 * - Compare different sizes for your content needs
 * 
 * **Implementation Notes:**
 * - Size prop accepts 'sm', 'md', or 'lg'
 * - Default is 'md' if not specified
 * - Size affects padding, font sizes, and overall dimensions
 * - Choose based on content density and importance
 */
export const SizeVariants: Story = {
  render: () => {
    const [size, setSize] = React.useState<'sm' | 'md' | 'lg'>('md');
    const [tourOpen, setTourOpen] = React.useState(false);

    const steps: TourStep[] = [
      {
        target: '#size-demo',
        title: `${size.toUpperCase()} Size Tour`,
        description: `This tour uses the ${size} size variant for its content.`,
        position: 'bottom',
        illustration: <TourSvg />
      },
    ];

    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold mb-6">Size Variants</h2>

          <div id="size-demo" className="bg-card p-4 rounded border">
            Target Element
          </div>

          <div className="flex gap-2">
            {(['sm', 'md', 'lg'] as const).map((s) => (
              <Button
                key={s}
                variant={size === s ? 'default' : 'outline'}
                onClick={() => {
                  setSize(s);
                  setTourOpen(false);
                  setTimeout(() => setTourOpen(true), 100);
                }}
              >
                {s.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        <TourPro
          steps={steps}
          open={tourOpen}
          onOpenChange={setTourOpen}
          size={size}
          className='w-[375px] [box-shadow:var(--shadow-default-md)] gap-0'
        />
      </div>
    );
  },
};

/**
 * Custom Actions
 * 
 * Demonstrates per-step customization of action buttons to create tailored navigation experiences.
 * 
 * **Features Demonstrated:**
 * - Default actions configuration (all buttons visible)
 * - Selective button hiding (removing skip button)
 * - Final step configuration (finish instead of next)
 * - Progressive action patterns
 * 
 * **Action Button Types:**
 * 
 * 1. **Skip Button**:
 *    - Allows users to exit tour at any time
 *    - Set `skip: false` to prevent skipping critical steps
 *    - Use when steps must be viewed in sequence
 * 
 * 2. **Back Button**:
 *    - Navigate to previous step
 *    - Automatically hidden on first step
 *    - Set `back: false` to prevent backward navigation
 * 
 * 3. **Next Button**:
 *    - Advance to next step
 *    - Set `next: false` to replace with finish button
 *    - Use for standard progression
 * 
 * 4. **Finish Button**:
 *    - Complete and close the tour
 *    - Set `finish: true` on final step
 *    - Triggers onComplete callback
 * 
 * **Step Configurations:**
 * 
 * **Step 1** - Default Actions:
 * - Skip: ✓ (allow early exit)
 * - Back: ✓ (disabled automatically on first step)
 * - Next: ✓ (advance to next step)
 * 
 * **Step 2** - No Skip:
 * - Skip: ✗ (force viewing)
 * - Back: ✓ (can return to step 1)
 * - Next: ✓ (advance to step 3)
 * 
 * **Step 3** - Final Step:
 * - Skip: ✗ (no need to skip on last step)
 * - Back: ✓ (can review previous)
 * - Next: ✗ (replaced by finish)
 * - Finish: ✓ (complete tour)
 * 
 * **Behavior:**
 * 1. **Action Visibility**: Buttons show/hide based on configuration
 * 2. **Automatic Adjustments**: First step back button auto-disabled
 * 3. **Finish Trigger**: Finish button calls onComplete and closes tour
 * 4. **Flexible Control**: Each step can have unique action set
 * 
 * **Use Cases:**
 * - **Mandatory Steps**: Disable skip for critical information
 * - **Linear Flows**: Remove back button for one-way processes
 * - **Completion Actions**: Use finish button for final confirmation
 * - **Progressive Disclosure**: Guide users through required sequence
 * 
 * **Implementation Notes:**
 * - Actions configured per step via `actions` property
 * - Boolean values control button visibility
 * - Last step typically has finish instead of next
 * - Default behavior is all buttons visible
 */
export const CustomActions: Story = {
  render: () => {
    const [tourOpen, setTourOpen] = React.useState(false);

    const steps: TourStep[] = [
      {
        target: '#step-1',
        title: 'Step 1 - Default Actions',
        description: 'This step has all default action buttons',
        position: 'bottom',
        illustration: <TourSvg />
      },
      {
        target: '#step-2',
        title: 'Step 2 - No Skip',
        description: 'This step has no skip button',
        position: 'bottom',
        illustration: <TourSvg />,
        actions: {
          skip: false,
          back: true,
          next: true,
        },
      },
      {
        target: '#step-3',
        title: 'Step 3 - Finish',
        description: 'This is the final step with a finish button',
        position: 'bottom',
        illustration: <TourSvg />,
        actions: {
          skip: false,
          back: true,
          next: false,
          finish: true,
        },
      },
    ];

    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold mb-6">Custom Actions</h2>

          <div id="step-1" className="bg-card p-4 rounded border">
            Step 1 Element
          </div>
          <div id="step-2" className="bg-card p-4 rounded border">
            Step 2 Element
          </div>
          <div id="step-3" className="bg-card p-4 rounded border">
            Step 3 Element
          </div>

          <Button onClick={() => setTourOpen(true)}>
            Start Tour with Custom Actions
          </Button>
        </div>

        <TourPro
          steps={steps}
          open={tourOpen}
          onOpenChange={setTourOpen}
          titleClassName='text-card-foreground text-lg'
          descriptionClassName='text-base text-muted-foreground font-normal leading-5'
          className='w-[375px] [box-shadow:var(--shadow-default-md)] gap-0'
        />
      </div>
    );
  },
};

/**
 * Controlled Tour
 * 
 * Demonstrates fully controlled tour implementation where parent component manages all state.
 * 
 * **Features Demonstrated:**
 * - External state management using React useState
 * - Programmatic step control
 * - Custom navigation UI
 * - Open/close control
 * - Step change callbacks
 * - Completion handling
 * 
 * **Controlled vs Uncontrolled:**
 * 
 * **Controlled Mode** (This Example):
 * - Parent component manages `currentStep` state
 * - Parent component manages `open` state
 * - Use `onStepChange` callback to sync state
 * - Use `onOpenChange` callback to sync open state
 * - Full programmatic control over tour behavior
 * 
 * **Uncontrolled Mode** (Previous Examples):
 * - Component manages its own internal state
 * - Just provide `open` prop
 * - Component handles step progression
 * - Simpler implementation
 * 
 * **Behavior:**
 * 1. **External Navigation**: Custom buttons control step progression
 * 2. **State Sync**: Component state syncs with tour state via callbacks
 * 3. **Boundary Checks**: Previous/Next buttons disabled at boundaries
 * 4. **Manual Control**: Full control over when and how tour progresses
 * 5. **Custom UI**: Tour state displayed outside tour component
 * 
 * **Control Features:**
 * - **Open/Close Toggle**: Manually show/hide tour
 * - **Previous Step**: Navigate backward programmatically
 * - **Next Step**: Navigate forward programmatically
 * - **Step Counter**: Display current progress externally
 * - **Boundary Prevention**: Buttons disabled at min/max steps
 * 
 * **User Interactions:**
 * - Click "Open/Close Tour" to toggle visibility
 * - Use external "Previous Step" and "Next Step" buttons
 * - Internal tour navigation still works (synchronized)
 * - Step counter updates in real-time
 * 
 * **Use Cases:**
 * - **Complex Tour Logic**: When tour progression depends on external conditions
 * - **Analytics Integration**: Track step changes and completions
 * - **Custom Navigation**: Provide non-standard navigation UI
 * - **Conditional Steps**: Skip steps based on user data or preferences
 * - **Progress Tracking**: Display tour progress in custom UI
 * - **Multi-Component Tours**: Coordinate tour with other components
 * 
 * **Implementation Notes:**
 * - Pass `currentStep` and `onStepChange` props for controlled mode
 * - Pass `open` and `onOpenChange` props for controlled visibility
 * - Use `onComplete` callback to handle tour completion
 * - Parent component is responsible for state management
 * - Provides maximum flexibility for complex scenarios
 * 
 * **Code Pattern:**
 * ```tsx
 * const [tourOpen, setTourOpen] = useState(false);
 * const [currentStep, setCurrentStep] = useState(0);
 * 
 * <TourPro
 *   currentStep={currentStep}
 *   onStepChange={setCurrentStep}
 *   open={tourOpen}
 *   onOpenChange={setTourOpen}
 *   onComplete={() => alert('Tour completed!')}
 * />
 * ```
 */
export const ControlledTour: Story = {
  render: () => {
    const [tourOpen, setTourOpen] = React.useState(false);
    const [currentStep, setCurrentStep] = React.useState(0);

    const steps: TourStep[] = [
      {
        target: '#ctrl-1',
        title: 'Controlled Step 1',
        description: 'This tour is fully controlled by external state',
        position: 'bottom',
        illustration: <TourSvg />
      },
      {
        target: '#ctrl-2',
        title: 'Controlled Step 2',
        description: 'You can control the current step programmatically',
        position: 'bottom',
        illustration: <TourSvg />
      },
      {
        target: '#ctrl-3',
        title: 'Controlled Step 3',
        description: 'Great for complex tour logic',
        position: 'bottom',
        illustration: <TourSvg />
      },
    ];

    return (
      <div className="p-8">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold mb-6">Controlled Tour</h2>

          <div id="ctrl-1" className="bg-card p-4 rounded border">Element 1</div>
          <div id="ctrl-2" className="bg-card p-4 rounded border">Element 2</div>
          <div id="ctrl-3" className="bg-card p-4 rounded border">Element 3</div>

          <div className="space-y-2">
            <div className="flex gap-2">
              <Button onClick={() => setTourOpen(!tourOpen)}>
                {tourOpen ? 'Close' : 'Open'} Tour
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
              >
                Previous Step
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={currentStep === steps.length - 1}
              >
                Next Step
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Current Step: {currentStep + 1} / {steps.length}
            </p>
          </div>
        </div>

        <TourPro
          steps={steps}
          open={tourOpen}
          onOpenChange={setTourOpen}
          currentStep={currentStep}
          onStepChange={setCurrentStep}
          onComplete={() => alert('Tour completed!')}
          descriptionClassName='text-base'
          className='w-[375px] [box-shadow:var(--shadow-default-md)] gap-0'
        />
      </div>
    );
  },
};

/**
 * Simple Tour - Announcement Widget
 * 
 * A non-directive tour that displays as a centered modal - perfect for announcements and feature releases.
 * 
 * **Features Demonstrated:**
 * - Centered modal presentation (no element targeting)
 * - Badge component for categorization
 * - Multi-step announcement flow
 * - Default illustration support
 * - Snooze functionality
 * - Custom snooze button styling
 * - Illustration visibility control
 * 
 * **SimpleTour vs TourPro:**
 * 
 * **SimpleTour** (Non-Directive):
 * - No element targeting
 * - Always centered on screen
 * - Best for announcements and general info
 * - No spotlight effect
 * - Simpler step configuration
 * 
 * **TourPro** (Directive):
 * - Targets specific elements
 * - Positions relative to elements
 * - Best for feature guidance
 * - Spotlight effect available
 * - More complex configuration
 * 
 * **Step Configuration:**
 * Each step includes:
 * - `badge`: Optional category label (e.g., "New updates, DSM 2.0!")
 * - `title`: Main heading for the announcement
 * - `description`: Detailed explanation
 * - `illustration`: Visual component (DefaultIllustration or custom)
 * 
 * **Behavior:**
 * 1. **Modal Display**: Appears centered, overlaying the page
 * 2. **Sequential Steps**: Users progress through announcements
 * 3. **Snooze Option**: Users can dismiss to view later
 * 4. **Completion Tracking**: onComplete callback fires when finished
 * 5. **Illustration Display**: Controlled via isShowIllustration prop
 * 
 * **User Interactions:**
 * - Click "Show Announcement" to display modal
 * - Navigate using Next/Back buttons
 * - Click "Snooze" to dismiss and potentially show later
 * - Click outside or ESC to close (triggers onOpenChange)
 * - Progress through all steps to complete
 * 
 * **Snooze Functionality:**
 * - Custom label via `snoozeLabel` prop
 * - Custom styling via `snoozeButtonClassName` prop
 * - Triggers `onSnooze` callback
 * - Useful for "Show me later" or "Remind me tomorrow" flows
 * 
 * **Illustration Support:**
 * - `isShowIllustration={true}` displays illustrations
 * - DefaultIllustration component provided
 * - Custom illustrations supported
 * - Helps convey information visually
 * 
 * **Use Cases:**
 * - **Product Updates**: Announce new features or changes
 * - **Version Releases**: Highlight what's new in latest version
 * - **System Messages**: Important notifications or alerts
 * - **Getting Started**: Welcome messages for new users
 * - **Tips & Tricks**: Share helpful information
 * - **Maintenance Notices**: Inform about upcoming changes
 * 
 * **Implementation Notes:**
 * - No target elements required
 * - Modal automatically centers
 * - Three-step announcement in this example
 * - Badge provides visual categorization
 * - Snooze button styled to be subtle (transparent hover)
 * - Max width set to 514px for optimal reading
 */
export const SimpleTourAnnouncement: Story = {
  render: () => {
    const [showAnnouncement, setShowAnnouncement] = React.useState(false);

    const announcementSteps: SimpleTourStep[] = [
      {
        badge: "New updates, DSM 2.0!",
        title: "Colors and Typeface have been updated!",
        description: "We have updated our colors, tokens in foundation update. We have also added a new typeface",
        illustration: <DefaultIllustration />
      },
      {
        badge: "Enhanced Performance",
        title: "Faster Load Times!",
        description: "Experience improved performance with our optimized build process and code splitting.",
        illustration: <DefaultIllustration />
      },
      {
        badge: "New Features",
        title: "Powerful New Components",
        description: "Explore our expanded component library with more variants and customization options.",
        illustration: <DefaultIllustration />
      }
    ];

    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-background">
        <div className="space-y-4 text-center">
          <h1 className="text-2xl font-bold">Simple Tour Demo</h1>
          <p className="text-muted-foreground">
            Click the button below to see an announcement modal
          </p>
          <Button onClick={() => setShowAnnouncement(true)} size="lg">
            Show Announcement
          </Button>
        </div>

        <SimpleTour
          className={`max-w-[424px] w-auto [&_button[aria-label^='Go_to_slide']:not(.bg-primary)]:!bg-opacity-secondary-20 [&_button[aria-label^='Go_to_slide']:not(.bg-primary):hover]:!bg-opacity-secondary-40`}
          steps={announcementSteps}
          open={showAnnouncement}
          onOpenChange={setShowAnnouncement}
          onComplete={() => {
            console.log('Announcement completed!');
            setShowAnnouncement(false);
          }}
          onSnooze={() => {
            console.log('Announcement snoozed!');
            setShowAnnouncement(false);
          }}
          badgeClassName="mx-2"
          descriptionClassName='text-md text-muted-foreground font-normal mb-8 px-2'
          snoozeLabel='Snooze'
          titleClassName='text-[1.5rem] font-medium text-card-foreground mb-6 px-2 leading-8'
          snoozeButtonClassName='px-0 text-foreground hover:text-foreground/90 dark:hover:bg-transparent hover:bg-transparent'
          isShowIllustration
          actionButtonsClassName="mx-2"
        />
      </div>
    );
  },
};

/**
 * Simple Tour - Search Template Example
 * 
 * Demonstrates SimpleTour with custom illustrations and specific use case for template search guidance.
 * 
 * **Features Demonstrated:**
 * - Custom illustration component integration
 * - Feature-specific guidance (template management)
 * - Large custom illustrations (490x334px)
 * - "Close" label instead of "Snooze"
 * - Illustration visibility control
 * - Custom illustration with padding
 * 
 * **Custom Illustration:**
 * - TourSvg component with specific dimensions
 * - Wrapped in padding container (p-3)
 * - Object-contain sizing for responsive display
 * - Enhances understanding of feature
 * 
 * **Step Content:**
 * Each step guides users through template management:
 * 1. **Template Search**: How to filter templates
 * 2. **Performance Tips**: Speed and optimization info
 * 3. **Component Library**: Available customization options
 * 
 * **Behavior:**
 * 1. **Visual Learning**: Large illustrations help convey concepts
 * 2. **Close Action**: "Close" button instead of snooze
 * 3. **Feature Training**: Specific to template search workflow
 * 4. **Enhanced Context**: Illustrations show actual UI
 * 
 * **User Interactions:**
 * - View custom illustrations alongside descriptions
 * - Navigate through template management steps
 * - Close when finished learning
 * - Same modal-centered presentation
 * 
 * **Use Cases:**
 * - **Feature-Specific Tutorials**: Teach specific workflows
 * - **UI Walkthroughs**: Show screenshots of features
 * - **Visual Instructions**: When images communicate better than text
 * - **Complex Features**: Break down multi-step processes
 * 
 * **Implementation Notes:**
 * - Custom Illustration component defined inline
 * - Same max-width (514px) for consistency
 * - Badge identifies feature category
 * - Close label more direct than "Snooze"
 * - Transparent hover for subtle button appearance
 */
const Illustration = () => (
  <div className='p-3'>
    <Illustration2 className='object-contain w-full h-fit' />
  </div>
)
export const SimpleTourSearchTemplate: Story = {
  render: () => {
    const [showAnnouncement, setShowAnnouncement] = React.useState(false);

    const announcementSteps: SimpleTourStep[] = [
      {
        badge: "Template Management",
        title: "Search for a Template",
        description: "Use the search bar to filter templates by name or status.",
        illustration: <Illustration />
      },
      {
        badge: "Enhanced Performance",
        title: "Faster Load Times!",
        description: "Experience improved performance with our optimized build process and code splitting.",
        illustration: <Illustration />
      },
      {
        badge: "New Features",
        title: "Powerful New Components",
        description: "Explore our expanded component library with more variants and customization options.",
        illustration: <Illustration />
      }
    ];

    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-background">
        <div className="space-y-4 text-center">
          <h1 className="text-2xl font-bold">Simple Tour Demo</h1>
          <p className="text-muted-foreground">
            Click the button below to see an announcement modal
          </p>
          <Button onClick={() => setShowAnnouncement(true)} size="lg">
            Show Announcement
          </Button>
        </div>

        <SimpleTour
          className={`max-w-[514px]  w-auto [&_button[aria-label^='Go_to_slide']:not(.bg-primary)]:!bg-opacity-secondary-20 [&_button[aria-label^='Go_to_slide']:not(.bg-primary):hover]:!bg-opacity-secondary-40`}
          steps={announcementSteps}
          open={showAnnouncement}
          onOpenChange={setShowAnnouncement}
          onComplete={() => {
            console.log('Announcement completed!');
            setShowAnnouncement(false);
          }}
          onSnooze={() => {
            console.log('Announcement snoozed!');
            setShowAnnouncement(false);
          }}
          snoozeLabel='Close'
          titleClassName='text-[1.5rem] font-bold text-card-foreground mb-4 leading-8'
          descriptionClassName='text-md text-muted-foreground font-normal mb-8'
          cardContentClassName="px-8 pt-4 pb-8"
          badgeClassName="mb-4"
          snoozeButtonClassName='px-0 text-foreground hover:text-foreground/90 dark:hover:bg-transparent hover:bg-transparent'
          isShowIllustration
          isPaginationDots={false}
        />
      </div>
    );
  },
};

/**
 * Simple Tour - Auto-Slide with Custom Content
 * 
 * Advanced SimpleTour with automatic progression and custom content elements.
 * 
 * **Features Demonstrated:**
 * - Auto-slide functionality with configurable interval
 * - Custom content beyond text (interactive buttons)
 * - Inline pagination dots
 * - Hidden action buttons (auto-navigation only)
 * - Custom interactive content per step
 * - Quick automatic progression
 * 
 * **Auto-Slide Configuration:**
 * - `autoSlide={true}`: Enables automatic progression
 * - `autoSlideInterval={1000}`: 1 second between steps
 * - Automatically advances through all steps
 * - Users can still manually navigate
 * - Pauses on user interaction (hover/focus)
 * 
 * **Custom Content:**
 * Each step includes a SimpleTourSliderContentContainer with:
 * - Heading: "What are you looking for?"
 * - Interactive buttons:
 *   - Design Resources
 *   - Developer's Guide
 *   - Human Interface Guidelines
 * - Accent background for visual separation
 * - Hover effects on buttons
 * 
 * **Configuration Options:**
 * - `isPaginationDots={false}`: Hides pagination dots
 * - `isActionButtons={false}`: Hides Next/Back buttons
 * - `dotsInline={true}`: Positions dots inline with content
 * - `snoozeLabel='Close'`: Custom close button text
 * 
 * **Behavior:**
 * 1. **Automatic Progression**: Steps advance every 1 second
 * 2. **Interactive Content**: Buttons remain clickable during tour
 * 3. **Manual Override**: Users can skip slides manually
 * 4. **Clean UI**: No visible action buttons, relies on auto-advance
 * 5. **Quick Flow**: Fast interval for rapid information display
 * 
 * **User Interactions:**
 * - Watch slides auto-advance
 * - Click custom buttons within content
 * - Manual slide navigation still possible
 * - Click "Close" to dismiss
 * - Slides pause when hovering over buttons
 * 
 * **Use Cases:**
 * - **Quick Tips**: Rapid-fire helpful hints
 * - **Feature Highlights**: Quick showcase of capabilities
 * - **Interactive Menus**: Navigation options within tour
 * - **Teaser Content**: Quick preview before deeper dive
 * - **Onboarding Choices**: Let users select their path
 * - **Carousel Announcements**: Rotating promotional content
 * 
 * **Content Component Structure:**
 * ```tsx
 * const SimpleTourSliderContentContainer = () => (
 *   <div className="p-6 rounded-lg bg-accent/50">
 *     <h2>What are you looking for?</h2>
 *     <div className="flex flex-col gap-3">
 *       <Button>Design Resources</Button>
 *       <Button>Developer's Guide</Button>
 *       <Button>Human Interface Guidelines</Button>
 *     </div>
 *   </div>
 * )
 * ```
 * 
 * **Implementation Notes:**
 * - Auto-slide interval is aggressive (1s) for demo purposes
 * - Typical production intervals: 3-5 seconds
 * - Custom content via `content` property in step
 * - No pagination dots for cleaner presentation
 * - Max width 520px for comfortable viewing
 * - Interactive elements fully functional during tour
 */

const SimpleTourSliderContentContainer = () => (
  <div className="p-4 rounded-lg bg-accent/20">
    <h2 className="text-lg font-medium mb-5">
      What are you looking for?
    </h2>

    <div className="flex flex-col gap-5">
      <Button
        size={'sm'}
        variant="secondary"
        className="bg-accent text-xs font-medium text-primary hover:bg-accent/70 rounded-md px-3 py-1 leading-4 h-auto w-fit"
      >
        Design Resources
      </Button>

      <Button
        size={'sm'}
        variant="secondary"
        className="bg-accent text-xs font-medium text-primary hover:bg-accent/70 rounded-md px-3 py-1 leading-4 h-auto w-fit"
      >
        Developer's Guide
      </Button>

      <Button
        variant="secondary"
        size={'sm'}

        className="bg-accent text-xs font-medium text-primary hover:bg-accent/70 rounded-md px-3 py-1 leading-4 h-auto w-fit"
      >
        Human Interface Guidelines
      </Button>
    </div>
  </div>
)
export const SimpleTourAnnouncementSlider: Story = {
  render: () => {
    const [showAnnouncement, setShowAnnouncement] = React.useState(false);

    const announcementSteps: SimpleTourStep[] = [
      {
        title: "Welcome to i2c Design System",
        description: "Tell us about your team so we can direct you to the particular section.",
        content: <SimpleTourSliderContentContainer />
      },
      {
        title: "Faster Load Times!",
        description: "Experience improved performance with our optimized build process and code splitting.",
        content: <SimpleTourSliderContentContainer />
      },
      {
        title: "Powerful New Components",
        description: "Explore our expanded component library with more variants and customization options.",
        content: <SimpleTourSliderContentContainer />
      },
      {
        title: "Welcome to i2c Design System",
        description: "Tell us about your team so we can direct you to the particular section.",
        content: <SimpleTourSliderContentContainer />
      }
    ];

    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-background">
        <div className="space-y-4 text-center">
          <h1 className="text-2xl font-bold">Simple Tour Demo (Sliding without actions)</h1>
          <p className="text-muted-foreground">
            Click the button below to see an announcement modal
          </p>
          <Button onClick={() => setShowAnnouncement(true)} size="lg">
            Show Announcement
          </Button>
        </div>

        <SimpleTour
          className={`w-[520px] max-w-[520px]`}
          steps={announcementSteps}
          open={showAnnouncement}
          onOpenChange={setShowAnnouncement}
          onComplete={() => {
            console.log('Announcement completed!');
            setShowAnnouncement(false);
          }}
          onSnooze={() => {
            console.log('Announcement snoozed!');
            setShowAnnouncement(false);
          }}
          cardContentClassName="px-6 py-6"
          titleClassName='text-xl font-medium leading-7 text-card-foreground'
          snoozeButtonClassName='px-0 text-foreground hover:text-foreground/90 dark:hover:bg-transparent hover:bg-transparent'
          descriptionClassName='text-sm font-normal leading-5 text-muted-foreground mb-5'
          isPaginationDots={false}
          snoozeLabel='Close'
          dotsInline={true}
          isActionButtons={false}
          autoSlide={true}
          autoSlideInterval={1000}

        />
      </div>
    );
  },
};


/**
 * Simple Tour - With Inline Dots and Snooze
 * 
 * SimpleTour variation with inline pagination dots and "Show me later" functionality.
 * 
 * **Features Demonstrated:**
 * - Inline pagination dots (positioned with actions)
 * - Hidden pagination dots (clean header)
 * - Standard action buttons (Next/Back)
 * - "Show me later" snooze option
 * - Text-only content (no illustrations)
 * - Manual navigation focus
 * 
 * **Layout Configuration:**
 * - `isPaginationDots={false}`: No header pagination
 * - `dotsInline={true}`: Dots appear in footer with actions
 * - `snoozeLabel='Show me later'`: Clear postpone option
 * - Standard action buttons visible
 * - Fixed width (488px) for consistent layout
 * 
 * **Step Content:**
 * Each step explains filter functionality:
 * 1. **Set Filters**: How to use filter action button
 * 2. **Apply Results**: See filtered table results
 * 3. **Clear Filters**: Remove chips to reset
 * 
 * **Behavior:**
 * 1. **Manual Navigation**: Users control progression
 * 2. **Inline Progress**: Dots show progress in footer
 * 3. **Snooze Option**: "Show me later" postpones tour
 * 4. **Clean Header**: No pagination in header area
 * 5. **Text Focus**: Content is text-based without distractions
 * 
 * **User Interactions:**
 * - Navigate using Next/Back buttons
 * - View progress via inline dots
 * - Click "Show me later" to snooze
 * - Read detailed text descriptions
 * - Close when ready or finished
 * 
 * **Snooze vs Complete:**
 * - **Snooze**: User postpones (might show again)
 * - **Complete**: User finishes all steps
 * - Both trigger respective callbacks
 * - Implement custom logic in callbacks
 * 
 * **Use Cases:**
 * - **Feature Explanations**: Detailed how-to guides
 * - **Filter Instructions**: Teach data filtering
 * - **UI Walkthroughs**: Step-by-step feature tours
 * - **Optional Learning**: Users can postpone
 * - **Text-Heavy Content**: When illustrations aren't needed
 * 
 * **Implementation Notes:**
 * - Inline dots keep header clean
 * - Fixed width ensures consistent layout
 * - Transparent hover for subtle snooze button
 * - No illustrations - text-focused
 * - Snooze callback for postpone logic
 * - Action buttons provide clear navigation
 * 
 * **Comparison to Previous Stories:**
 * - vs SimpleTourAnnouncement: Has action buttons
 * - vs SimpleTourSlider: No auto-slide
 * - vs SimpleTourAnnouncement: No illustrations
 * - Inline dots instead of header pagination
 */
export const SimpleTourAnnouncementWithActions: Story = {
  render: () => {
    const [showAnnouncement, setShowAnnouncement] = React.useState(false);

    const announcementSteps: SimpleTourStep[] = [
      {
        title: "Set Filters",
        description: `You can filter your content by using this action button,
         apply and see the results in below table. You can remove the chips to cancel or clear the filters.`,

      },
      {
        title: "Faster Load Times!",
        description: `You can filter your content by using this action button,
         apply and see the results in below table. You can remove the chips to cancel or clear the filters.`,

      },
      {
        title: "Powerful New Components",
        description: `You can filter your content by using this action button,
         apply and see the results in below table. You can remove the chips to cancel or clear the filters.`,
      }
    ];

    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-background">
        <div className="space-y-4 text-center">
          <h1 className="text-2xl font-bold">Simple Tour Demo (Sliding without actions)</h1>
          <p className="text-muted-foreground">
            Click the button below to see an announcement modal
          </p>
          <Button onClick={() => setShowAnnouncement(true)} size="lg">
            Show Announcement
          </Button>
        </div>

        <SimpleTour
          className={`w-[488px] max-w-[520px] [&_button[aria-label^='Go_to_slide']:not(.bg-primary)]:!bg-opacity-secondary-20 [&_button[aria-label^='Go_to_slide']:not(.bg-primary):hover]:!bg-opacity-secondary-40`}
          steps={announcementSteps}
          open={showAnnouncement}
          onOpenChange={setShowAnnouncement}
          onComplete={() => {
            console.log('Announcement completed!');
            setShowAnnouncement(false);
          }}
          cardContentClassName="px-6 py-6"
          titleClassName='text-lg font-medium text-card-foreground leading-7'
          descriptionClassName='text-sm font-normal leading-5 text-muted-foreground'
          onSnooze={() => {
            console.log('Announcement snoozed!');
            setShowAnnouncement(false);
          }}
          isPaginationDots={false}
          snoozeLabel='Show me later'
          snoozeButtonClassName='px-0 text-foreground hover:text-foreground/90 dark:hover:bg-transparent hover:bg-transparent'
          dotsInline={true}

        />
      </div>
    );
  },
};

/**
 * Simple Tour - With Progress Bar
 * 
 * SimpleTour variation featuring a linear progress bar instead of pagination dots.
 * 
 * **Features Demonstrated:**
 * - Linear progress bar visualization
 * - Large custom illustrations (334x490px)
 * - Progress bar instead of pagination dots
 * - "Show me later" snooze functionality
 * - Illustration visibility control
 * - Continuous progress indicator
 * - Zero gap spacing (gap-0)
 * 
 * **Progress Bar vs Pagination Dots:**
 * 
 * **Progress Bar**:
 * - Linear visual representation of completion
 * - Shows exact percentage progress
 * - More subtle than dots
 * - Better for many steps
 * - Continuous visual feedback
 * 
 * **Pagination Dots**:
 * - Discrete step indicators
 * - Clear step count
 * - Better for few steps (2-5)
 * - More traditional pattern
 * 
 * **Configuration:**
 * - `isProgressBar={true}`: Enable linear progress bar
 * - `isPaginationDots={false}`: Disable dot pagination
 * - `isShowIllustration={true}`: Show custom illustrations
 * - `className="gap-0"`: Remove spacing between elements
 * - Max width: 512px for optimal display
 * 
 * **Step Content:**
 * User management guidance with illustrations:
 * 1. **Manage Users**: Documentation importance
 * 2. **Load Times**: Performance benefits
 * 3. **New Components**: Feature expansion
 * 
 * **Behavior:**
 * 1. **Progress Tracking**: Bar fills as steps complete
 * 2. **Visual Feedback**: Immediate progress visualization
 * 3. **Illustration Display**: Large images enhance understanding
 * 4. **Snooze Option**: Postpone with "Show me later"
 * 5. **Smooth Transitions**: Animated progress bar
 * 
 * **User Interactions:**
 * - Watch progress bar fill with each step
 * - View detailed illustrations
 * - Navigate using action buttons
 * - Snooze to view later
 * - Visual progress gives sense of completion
 * 
 * **Visual Design:**
 * - Illustrations: 334px × 490px (portrait)
 * - Zero gap for seamless layout
 * - Progress bar provides horizontal line
 * - Clean, modern appearance
 * - Transparent snooze button on hover
 * 
 * **Use Cases:**
 * - **Multi-Step Processes**: Show completion progress
 * - **Onboarding Flows**: Track user progress through setup
 * - **Tutorial Series**: Visual learning with illustrations
 * - **Feature Tours**: Progressive feature introduction
 * - **Long Tours**: Better than dots for 5+ steps
 * - **User Management**: Admin/settings guidance
 * 
 * **Implementation Notes:**
 * - Progress bar auto-calculates based on steps
 * - Illustrations enhance comprehension
 * - Gap-0 creates tight, cohesive layout
 * - Progress bar animates smoothly
 * - Fixed max-width maintains aspect ratio
 * - Snooze enables postponement
 * 
 * **Accessibility:**
 * - Progress bar has ARIA attributes
 * - Current step announced to screen readers
 * - Keyboard navigation fully supported
 * - Focus management maintained
 * 
 * **Comparison to Other Variants:**
 * - vs SimpleTourAnnouncement: Uses progress bar
 * - vs SimpleTourAnnouncementWithActions: Different progress indicator
 * - vs SimpleTourSlider: No auto-slide, has progress bar
 * - More suited for longer sequences
 */
const IllustrationTwo = () => (
  <div >
    <Illustrate className="object-contain w-full h-fit " />
  </div>
)
export const SimpleTourWithProgressBar: Story = {
  render: () => {
    const [showAnnouncement, setShowAnnouncement] = React.useState(false);

    const announcementSteps: SimpleTourStep[] = [
      {
        title: "Manage Users",
        description: `Manage users accordingly, remember to keep everything documented in order to avoid any conflicts.`,
        illustration: <IllustrationTwo />
      },
      {
        title: "Faster Load Times!",
        description: `Manage users accordingly, remember to keep everything documented in order to avoid any conflicts.`,
        illustration: <IllustrationTwo />
      },
      {
        title: "Powerful New Components",
        description: `Manage users accordingly, remember to keep everything documented in order to avoid any conflicts.`,
        illustration: <IllustrationTwo />
      }
    ];

    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-background">
        <div className="space-y-4 text-center">
          <h1 className="text-2xl font-bold">Simple Tour Demo (Sliding without actions)</h1>
          <p className="text-muted-foreground">
            Click the button below to see an announcement modal
          </p>
          <Button onClick={() => setShowAnnouncement(true)} size="lg">
            Show Announcement
          </Button>
        </div>

        <SimpleTour
          className={`w-auto max-w-[412px] gap-0`}
          steps={announcementSteps}
          open={showAnnouncement}
          onOpenChange={setShowAnnouncement}
          onComplete={() => {
            console.log('Announcement completed!');
            setShowAnnouncement(false);
          }}
          onSnooze={() => {
            console.log('Announcement snoozed!');
            setShowAnnouncement(false);
          }}
          cardContentClassName='px-6 py-6'
          titleClassName='text-lg font-bold text-card-foreground leading-7 mb-2'
          snoozeButtonClassName='px-0 text-foreground hover:text-foreground/90 dark:hover:bg-transparent hover:bg-transparent'
          descriptionClassName='text-sm font-normal leading-5 text-muted-foreground'
          isPaginationDots={false}
          snoozeLabel='Show me later'
          isProgressBar
          isShowIllustration
        />
      </div>
    );
  },
};
