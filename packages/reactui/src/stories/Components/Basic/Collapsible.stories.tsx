import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { 
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../components/ui/collapsible";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";

interface CollapsiblePlaygroundProps {
  defaultOpen: boolean;
  disabled: boolean;
  animationDuration: 'fast' | 'normal' | 'slow';
  variant: 'default' | 'card' | 'outline' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  triggerContent: string;
  showIcon: boolean;
  iconPosition: 'left' | 'right';
  contentPadding: 'none' | 'sm' | 'md' | 'lg';
}

const meta: Meta<CollapsiblePlaygroundProps> = {
  title: 'Components/Basic/Collapsible',
  parameters: {
    layout: 'centered',
    docs: {
      disable: true,
      description: {
        component: 'An interactive component which expands/collapses a panel. Built on Radix UI Collapsible primitive with smooth animations and TypeScript support.'
      }
    },
    // Visual testing configuration
    visualTest: {
      disable: false,
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01, // Allow 1% visual difference
    },
  },
  tags: ['!autodocs', '!dev'],
  argTypes: {
    defaultOpen: {
      control: 'boolean',
      description: 'Whether the collapsible is open by default',
      name: 'Default Open',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the collapsible trigger',
      name: 'Disabled',
    },
    animationDuration: {
      control: { type: 'select' },
      options: ['fast', 'normal', 'slow'],
      description: 'Speed of the expand/collapse animation',
      name: 'Animation Speed',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'card', 'outline', 'ghost'],
      description: 'Visual style variant of the collapsible',
      name: 'Variant',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the collapsible trigger and content',
      name: 'Size',
    },
    triggerContent: {
      control: 'text',
      description: 'Content displayed on the trigger button',
      name: 'Trigger Content',
    },
    showIcon: {
      control: 'boolean',
      description: 'Show chevron icon in trigger',
      name: 'Show Icon',
    },
    iconPosition: {
      control: { type: 'select' },
      options: ['left', 'right'],
      description: 'Position of the chevron icon',
      name: 'Icon Position',
    },
    contentPadding: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Padding around the collapsible content',
      name: 'Content Padding',
    },
  },
  args: {
    defaultOpen: false,
    disabled: false,
    animationDuration: 'normal',
    variant: 'default',
    size: 'md',
    triggerContent: 'Can I use this in my project?',
    showIcon: true,
    iconPosition: 'right',
    contentPadding: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = React.useState(args.defaultOpen);

    React.useEffect(() => {
      setIsOpen(args.defaultOpen);
    }, [args.defaultOpen]);

    const getAnimationClasses = () => {
      switch (args.animationDuration) {
        case 'fast':
          return 'transition-all duration-150 ease-in-out';
        case 'slow':
          return 'transition-all duration-500 ease-in-out';
        default:
          return 'transition-all duration-300 ease-in-out';
      }
    };

    const getVariantClasses = () => {
      switch (args.variant) {
        case 'card':
          return 'bg-card border rounded-lg shadow-sm';
        case 'outline':
          return 'border rounded-md';
        case 'ghost':
          return 'hover:bg-accent/50';
        default:
          return '';
      }
    };

    const getSizeClasses = () => {
      switch (args.size) {
        case 'sm':
          return {
            trigger: 'text-sm px-2 py-1',
            content: 'text-sm',
            icon: 'w-3 h-3'
          };
        case 'lg':
          return {
            trigger: 'text-lg px-6 py-3',
            content: 'text-base',
            icon: 'w-5 h-5'
          };
        default:
          return {
            trigger: 'text-base px-4 py-2',
            content: 'text-sm',
            icon: 'w-4 h-4'
          };
      }
    };

    const getContentPaddingClasses = () => {
      switch (args.contentPadding) {
        case 'none':
          return 'p-0';
        case 'sm':
          return 'p-2';
        case 'lg':
          return 'p-6';
        default:
          return 'p-4';
      }
    };

    const sizeClasses = getSizeClasses();

    const ChevronIcon = ({ className }: { className?: string }) => (
      <svg 
        className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${className}`}
        fill="none" 
        height="24" 
        stroke="currentColor" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth="2" 
        viewBox="0 0 24 24" 
        width="24"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    );

    return (
      <div className={`w-96 ${getVariantClasses()}`}>
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className={`w-full justify-between font-normal ${sizeClasses.trigger}`}
              disabled={args.disabled}
            >
              <span className="flex items-center gap-2">
                {args.showIcon && args.iconPosition === 'left' && (
                  <ChevronIcon className={sizeClasses.icon} />
                )}
                {args.triggerContent}
              </span>
              {args.showIcon && args.iconPosition === 'right' && (
                <ChevronIcon className={sizeClasses.icon} />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className={`${getAnimationClasses()} data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden`}>
            <div className={`${getContentPaddingClasses()} ${sizeClasses.content} text-muted-foreground`}>
              Yes. Free to use for personal and commercial projects. No attribution required. The component is built with Radix UI primitives and styled with Tailwind CSS.
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    );
  },
};

// Default collapsible
export const Default: Story = {
  render: () => (
    <Collapsible className="w-96">
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="w-full justify-between font-normal">
          Can I use this in my project?
          <svg 
            className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180"
            fill="none" 
            height="24" 
            stroke="currentColor" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            width="24"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
        <div className="p-4 text-sm text-muted-foreground">
          Yes. Free to use for personal and commercial projects. No attribution required.
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The default collapsible with a simple question and answer format.'
      }
    }
  }
};

// FAQ sections
export const FAQ: Story = {
  render: () => {
    const faqs = [
      {
        question: "Is it accessible?",
        answer: "Yes. It adheres to the WAI-ARIA design pattern and uses Radix UI primitives for proper keyboard navigation and screen reader support."
      },
      {
        question: "Is it styled?",
        answer: "Yes. It comes with default styles that matches the other components' aesthetic. You can customize it by modifying the CSS classes."
      },
      {
        question: "Is it animated?",
        answer: "Yes. It includes smooth expand/collapse animations powered by CSS transitions and Radix UI's animation capabilities."
      },
      {
        question: "Can I disable it?",
        answer: "Yes. You can disable the collapsible by passing the disabled prop to the CollapsibleTrigger component."
      }
    ];

    return (
      <div className="w-96 space-y-2">
        <h3 className="text-lg font-semibold mb-4">Frequently Asked Questions</h3>
        {faqs.map((faq, index) => (
          <Collapsible key={index} className="border rounded-lg">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between font-normal p-4 h-auto text-left">
                <span>{faq.question}</span>
                <svg 
                  className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180 flex-shrink-0 ml-2"
                  fill="none" 
                  height="24" 
                  stroke="currentColor" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24" 
                  width="24"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
              <div className="px-4 pb-4 text-sm text-muted-foreground">
                {faq.answer}
              </div>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'FAQ section with multiple collapsible questions and answers.'
      }
    }
  }
};

// Controlled state
export const Controlled: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isSecondOpen, setIsSecondOpen] = React.useState(true);

    return (
      <div className="w-96 space-y-6">
        <div className="space-y-2">
          <h4 className="text-sm font-medium">External Controls</h4>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => setIsOpen(!isOpen)}>
              Toggle First
            </Button>
            <Button size="sm" onClick={() => setIsSecondOpen(!isSecondOpen)}>
              Toggle Second
            </Button>
            <Button size="sm" variant="outline" onClick={() => {
              setIsOpen(false);
              setIsSecondOpen(false);
            }}>
              Close All
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <Collapsible open={isOpen} onOpenChange={setIsOpen} className="border rounded-lg">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between font-normal p-4">
                Controlled Collapsible 1
                <svg 
                  className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  height="24" 
                  stroke="currentColor" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24" 
                  width="24"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
              <div className="p-4 text-sm text-muted-foreground">
                This collapsible's state is controlled externally. The open state is managed by React state and can be toggled programmatically.
              </div>
            </CollapsibleContent>
          </Collapsible>

          <Collapsible open={isSecondOpen} onOpenChange={setIsSecondOpen} className="border rounded-lg">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between font-normal p-4">
                Controlled Collapsible 2
                <svg 
                  className={`w-4 h-4 transition-transform ${isSecondOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  height="24" 
                  stroke="currentColor" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24" 
                  width="24"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
              <div className="p-4 text-sm text-muted-foreground">
                This second collapsible starts open by default and can also be controlled externally. Perfect for complex state management scenarios.
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Collapsibles with controlled state that can be managed programmatically.'
      }
    }
  }
};

// Nested hierarchical content
export const Nested: Story = {
  render: () => {
    return (
      <div className="w-96">
        <h4 className="text-sm font-medium mb-4">File Explorer</h4>
        <div className="border rounded-lg p-2">
          <Collapsible defaultOpen>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                </svg>
                📁 src
                <svg 
                  className="w-3 h-3 ml-auto transition-transform group-data-[state=open]:rotate-180"
                  fill="none" 
                  height="24" 
                  stroke="currentColor" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24" 
                  width="24"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
              <div className="ml-4 space-y-1">
                <Collapsible>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                      </svg>
                      📁 components
                      <svg 
                        className="w-3 h-3 ml-auto transition-transform group-data-[state=open]:rotate-180"
                        fill="none" 
                        height="24" 
                        stroke="currentColor" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        viewBox="0 0 24 24" 
                        width="24"
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
                    <div className="ml-4 space-y-1">
                      <div className="py-1 px-2 text-sm text-muted-foreground">📄 Button.tsx</div>
                      <div className="py-1 px-2 text-sm text-muted-foreground">📄 Card.tsx</div>
                      <div className="py-1 px-2 text-sm text-muted-foreground">📄 Collapsible.tsx</div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
                <Collapsible>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                      </svg>
                      📁 utils
                      <svg 
                        className="w-3 h-3 ml-auto transition-transform group-data-[state=open]:rotate-180"
                        fill="none" 
                        height="24" 
                        stroke="currentColor" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        viewBox="0 0 24 24" 
                        width="24"
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
                    <div className="ml-4 space-y-1">
                      <div className="py-1 px-2 text-sm text-muted-foreground">📄 cn.ts</div>
                      <div className="py-1 px-2 text-sm text-muted-foreground">📄 helpers.ts</div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
                <div className="py-1 px-2 text-sm text-muted-foreground">📄 index.ts</div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Nested collapsibles creating a hierarchical file tree structure.'
      }
    }
  }
};

// Multiple sections
export const MultipleSections: Story = {
  render: () => {
    const sections = [
      {
        title: "Account Settings",
        content: "Manage your account preferences, profile information, and security settings. Update your email, password, and notification preferences."
      },
      {
        title: "Privacy & Security",
        content: "Configure your privacy settings, two-factor authentication, and data sharing preferences. Review connected applications and devices."
      },
      {
        title: "Notifications",
        content: "Customize your notification preferences for email, push notifications, and in-app alerts. Set your communication frequency and topics."
      },
      {
        title: "Billing & Subscription",
        content: "View your current subscription plan, billing history, and payment methods. Upgrade or downgrade your plan as needed."
      }
    ];

    return (
      <div className="w-96 space-y-2">
        <h3 className="text-lg font-semibold mb-4">Settings</h3>
        {sections.map((section, index) => (
          <div key={index}>
            <Collapsible className="border rounded-lg">
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between font-normal p-4 h-auto text-left">
                  <span className="font-medium">{section.title}</span>
                  <svg 
                    className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180 flex-shrink-0 ml-2"
                    fill="none" 
                    height="24" 
                    stroke="currentColor" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24" 
                    width="24"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
                <div className="px-4 pb-4 text-sm text-muted-foreground">
                  {section.content}
                </div>
              </CollapsibleContent>
            </Collapsible>
            {index < sections.length - 1 && <Separator className="my-2" />}
          </div>
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Multiple collapsible sections grouped together with separators.'
      }
    }
  }
};

// With cards
export const WithCards: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Project Information</CardTitle>
          <CardDescription>
            Basic details about your project
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Collapsible>
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                Advanced Options
                <svg 
                  className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180"
                  fill="none" 
                  height="24" 
                  stroke="currentColor" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24" 
                  width="24"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
              <div className="pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Enable analytics</span>
                  <input type="checkbox" className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Auto-deploy</span>
                  <input type="checkbox" className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Error tracking</span>
                  <input type="checkbox" className="rounded" defaultChecked />
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Collapsible integrated within a card component for progressive disclosure of form options.'
      }
    }
  }
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="w-80">
        <h4 className="text-sm font-medium mb-2">Small</h4>
        <Collapsible className="border rounded-lg">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="w-full justify-between font-normal text-xs p-2">
              Small collapsible trigger
              <svg 
                className="w-3 h-3 transition-transform group-data-[state=open]:rotate-180"
                fill="none" 
                height="24" 
                stroke="currentColor" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                viewBox="0 0 24 24" 
                width="24"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
            <div className="p-2 text-xs text-muted-foreground">
              Small sized collapsible content with reduced padding and text size.
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      <div className="w-96">
        <h4 className="text-sm font-medium mb-2">Medium (Default)</h4>
        <Collapsible className="border rounded-lg">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between font-normal p-4">
              Medium collapsible trigger
              <svg 
                className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180"
                fill="none" 
                height="24" 
                stroke="currentColor" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                viewBox="0 0 24 24" 
                width="24"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
            <div className="p-4 text-sm text-muted-foreground">
              Default medium sized collapsible content with standard padding and text size.
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      <div className="w-[28rem]">
        <h4 className="text-sm font-medium mb-2">Large</h4>
        <Collapsible className="border rounded-lg">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="lg" className="w-full justify-between font-normal text-lg p-6">
              Large collapsible trigger
              <svg 
                className="w-5 h-5 transition-transform group-data-[state=open]:rotate-180"
                fill="none" 
                height="24" 
                stroke="currentColor" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                viewBox="0 0 24 24" 
                width="24"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
            <div className="p-6 text-base text-muted-foreground">
              Large sized collapsible content with increased padding and text size for better visibility and accessibility.
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Collapsibles in different sizes: small, medium (default), and large.'
      }
    }
  }
};

// Disabled state
export const Disabled: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Disabled Collapsible</h4>
        <Collapsible className="border rounded-lg opacity-50">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between font-normal p-4" disabled>
              This collapsible is disabled
              <svg 
                className="w-4 h-4"
                fill="none" 
                height="24" 
                stroke="currentColor" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                viewBox="0 0 24 24" 
                width="24"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
            <div className="p-4 text-sm text-muted-foreground">
              This content cannot be accessed because the trigger is disabled.
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Normal Collapsible (for comparison)</h4>
        <Collapsible className="border rounded-lg">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between font-normal p-4">
              This collapsible is enabled
              <svg 
                className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180"
                fill="none" 
                height="24" 
                stroke="currentColor" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                viewBox="0 0 24 24" 
                width="24"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden">
            <div className="p-4 text-sm text-muted-foreground">
              This content can be accessed by clicking the trigger button above.
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Comparison between disabled and enabled collapsible states.'
      }
    }
  }
};