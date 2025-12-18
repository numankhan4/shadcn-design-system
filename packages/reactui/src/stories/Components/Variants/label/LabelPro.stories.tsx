/**
 * Label Pro Component Stories
 *
 * Enhanced label component that extends shadcn Label with required indicator support and error handling.
 *
 * Features Covered:
 * - Required indicator: Configurable SVG dots with customizable count, color, and position
 * - Error state: Built-in error message display with accessibility
 * - Flexible positioning: Place required indicators at start or end of label text
 * - Color variants: Multiple color options (destructive, primary, muted, accent)
 * - Accessibility: Full ARIA support and screen reader compatibility
 * - Form integration: Works seamlessly with input fields via htmlFor
 *
 * Controls Available:
 * - required: boolean
 * - requiredCount: 1-5
 * - requiredPosition: 'start' | 'end'
 * - requiredColor: 'destructive' | 'primary' | 'muted' | 'accent'
 * - size: 'xs' | 'sm' | 'md' | 'lg'
 * - error: string
 */

import type {Meta, StoryObj} from '@storybook/react';
import {LabelPro} from '../../../../components/variants/label/label-pro';
import {
    Button,
    Checkbox,
    Field,
    FieldDescription,
    FieldGroup, FieldLabel,
    FieldLegend, FieldSeparator,
    FieldSet,
    Input,
    Select, SelectContent, SelectItem,
    SelectTrigger, SelectValue, Textarea
} from "../../../../components";

interface LabelProStoryProps {
    children: string;
    required?: boolean;
    requiredCount?: number;
    requiredPosition?: 'start' | 'end';
    requiredColor?: 'destructive' | 'primary' | 'muted' | 'accent';
    size?: 'xs' | 'sm' | 'md' | 'lg';
    error?: string;
    htmlFor?: string;
}

const meta: Meta<LabelProStoryProps> = {
    title: 'Variants/Label Pro',
    component: LabelPro,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Enhanced label component with required indicator support, error handling, and flexible positioning. Built on shadcn/ui Label with additional features for form field validation and customization.'
            }
        }
    },
    tags: ['autodocs'],
    args: {
        children: 'Label',
        required: false,
        requiredCount: 1,
        requiredPosition: 'end',
        requiredColor: 'destructive',
        size: 'sm',
    },
    argTypes: {
        children: {
            control: {type: 'text'},
            description: 'Label text content',
        },
        required: {
            control: {type: 'boolean'},
            description: 'Show required indicator',
            defaultValue: false,
        },
        requiredCount: {
            control: {type: 'number', min: 1, max: 5},
            description: 'Number of asterisks to display',
            defaultValue: 1,
        },
        requiredPosition: {
            control: {type: 'select'},
            options: ['start', 'end'],
            description: 'Position of required indicator relative to label text',
            defaultValue: 'end',
        },
        requiredColor: {
            control: {type: 'select'},
            options: ['destructive', 'primary', 'muted', 'accent'],
            description: 'Color of required indicator',
            defaultValue: 'destructive',
        },
        size: {
            control: {type: 'select'},
            options: ['xs', 'sm', 'md', 'lg'],
            description: 'Size/font-size of the label',
            defaultValue: 'sm',
        },
        error: {
            control: {type: 'text'},
            description: 'Error message to display',
        },
        htmlFor: {
            control: {type: 'text'},
            description: 'ID of associated form element',
        },
    },
    decorators: [
        (Story) => (
            <div style={{padding: '2rem', maxWidth: '600px'}}>
                <Story/>
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive Playground
export const Playground: Story = {
    render: (args) => (
        <div className="space-y-4">
            <div>
                <h3 className="text-lg font-semibold mb-2">Label Pro Playground</h3>
                <p className="text-sm text-muted-foreground mb-4">
                    Experiment with different label configurations using the controls below.
                </p>
            </div>

            <LabelPro
                {...args}
            />

            <div className="text-xs text-muted-foreground">
                <p className="font-medium mb-1">Current Configuration:</p>
                <ul className="space-y-0.5">
                    <li>Required: <span className="font-medium">{args.required ? 'Yes' : 'No'}</span></li>
                    {args.required && (
                        <>
                            <li>Required Count: <span className="font-medium">{args.requiredCount}</span></li>
                            <li>Position: <span className="font-medium">{args.requiredPosition}</span></li>
                            <li>Color: <span className="font-medium">{args.requiredColor}</span></li>
                        </>
                    )}
                    <li>Size: <span className="font-medium">{args.size}</span></li>
                    {args.error && <li>Error: <span className="font-medium">{args.error}</span></li>}
                </ul>
            </div>
        </div>
    ),
    args: {
        children: 'Label',
        required: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Interactive playground to experiment with all LabelPro features and customization options.'
            },
            source: {
                code: `import { LabelPro } from '@c4/reactui';

function App() {
  return (
    <LabelPro 
      required
      requiredCount={1}
      requiredPosition="end"
      requiredColor="destructive"
      size="sm"
    >
      Label
    </LabelPro>
  );
}`,
            },
        },
    },
};

// Basic label without required indicator
export const Default: Story = {
    args: {
        children: 'Label',
        required: false,
    },
    parameters: {
        docs: {
            source: {
                code: `<LabelPro>Label</LabelPro>`,
            },
            description: {
                story: 'Basic label without any required indicator or styling.'
            }
        }
    }
};

// Required label with default settings
export const Required: Story = {
    args: {
        children: 'Label',
        required: true,
    },
    parameters: {
        docs: {
            source: {
                code: `<LabelPro required>Label</LabelPro>`,
            },
            description: {
                story: 'Label with required indicator using default settings (single asterisk at the end).'
            }
        }
    }
};

// Multiple required indicators
export const MultipleIndicators: Story = {
    args: {
        children: 'Password',
        required: true,
        requiredCount: 3,
    },
    parameters: {
        docs: {
            source: {
                code: `<LabelPro required requiredCount={3}>Password</LabelPro>`,
            },
            description: {
                story: 'Label with multiple required indicators (three asterisks).'
            }
        }
    }
};

// Required indicator at start
export const RequiredAtStart: Story = {
    args: {
        children: 'Full Name',
        required: true,
        requiredPosition: 'start',
    },
    parameters: {
        docs: {
            source: {
                code: `<LabelPro required requiredPosition="start">Full Name</LabelPro>`,
            },
            description: {
                story: 'Label with required indicator positioned at the start of the text.'
            }
        }
    }
};

// Different colors for required indicator
export const ColorVariants: Story = {
    render: () => (
        <div className="space-y-4">
            <LabelPro required requiredColor="destructive">Destructive (Default)</LabelPro>
            <LabelPro required requiredColor="primary">Primary Color</LabelPro>
            <LabelPro required requiredColor="muted">Muted Color</LabelPro>
            <LabelPro required requiredColor="accent">Accent Color</LabelPro>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `<LabelPro required requiredColor="destructive">Destructive</LabelPro>
<LabelPro required requiredColor="primary">Primary</LabelPro>
<LabelPro required requiredColor="muted">Muted</LabelPro>
<LabelPro required requiredColor="accent">Accent</LabelPro>`,
            },
            description: {
                story: 'Different color options for the required indicator: destructive, primary, muted, and accent.'
            }
        }
    }
};

// Different size variants
export const SizeVariants: Story = {
    render: () => (
        <div className="space-y-4">
            <LabelPro required size="xs">Extra Small Size</LabelPro>
            <LabelPro required size="sm">Small Size</LabelPro>
            <LabelPro required size="md">Medium Size</LabelPro>
            <LabelPro required size="lg">Large Size</LabelPro>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `<LabelPro required size="xs">Extra Small Size</LabelPro>
<LabelPro required size="sm">Small Size</LabelPro>
<LabelPro required size="md">Medium Size</LabelPro>
<LabelPro required size="lg">Large Size</LabelPro>`,
            },
            description: {
                story: 'Different size options for the label text font-size.'
            }
        }
    }
};

// With error state
export const WithError: Story = {
    args: {
        children: 'Phone Number',
        required: true,
        error: 'This field is required',
    },
    parameters: {
        docs: {
            source: {
                code: `<LabelPro required error="This field is required">Phone Number</LabelPro>`,
            },
            description: {
                story: 'Label with error state displaying an error message below the label.'
            }
        }
    }
};

// Advanced example with all features
export const AdvancedExample: Story = {
    args: {
        children: 'Confirm Password',
        required: true,
        requiredCount: 2,
        requiredPosition: 'start',
        requiredColor: 'primary',
        size: 'sm',
        error: 'Passwords do not match',
    },
    parameters: {
        docs: {
            source: {
                code: `<LabelPro 
  required 
  requiredCount={2} 
  requiredPosition="start" 
  requiredColor="primary" 
  size="sm"
  error="Passwords do not match"
>
  Confirm Password
</LabelPro>`,
            },
            description: {
                story: 'Example showcasing multiple features: custom count, position, color, size, and error state.'
            }
        }
    }
};

// Form integration example - Real-world usage
export const FormIntegration: Story = {
    args: {
        children: 'Email Address',
        required: true,
        requiredColor: 'destructive',
        size: 'sm',
        htmlFor: 'email',
    },
    render: (args) => (
        <div className="space-y-6 max-w-md">
            <div className="space-y-2">
                <LabelPro 
                    {...args}
                    htmlFor="email"
                >
                    {args.children}
                </LabelPro>
                <input
                    id="email"
                    type="email"
                    className="w-full px-3 py-2 border border-input rounded-md text-sm"
                    placeholder="Enter your email"
                />
            </div>

            <div className="space-y-2">
                <LabelPro 
                    required 
                    requiredCount={2} 
                    requiredColor="primary"
                    size="sm"
                    htmlFor="password"
                >
                    Password
                </LabelPro>
                <input
                    id="password"
                    type="password"
                    className="w-full px-3 py-2 border border-input rounded-md text-sm"
                    placeholder="Enter your password"
                />
            </div>

            <div className="space-y-2">
                <LabelPro 
                    required 
                    error="Invalid phone number format"
                    size="sm"
                    htmlFor="phone"
                >
                    Phone Number
                </LabelPro>
                <input
                    id="phone"
                    type="tel"
                    className="w-full px-3 py-2 border border-destructive rounded-md text-sm"
                    placeholder="Enter your phone"
                />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `<div className="space-y-2">
  <LabelPro required htmlFor="email">Email Address</LabelPro>
  <input 
    id="email" 
    type="email" 
    className="w-full px-3 py-2 border border-input rounded-md" 
    placeholder="Enter your email" 
  />
</div>

<div className="space-y-2">
  <LabelPro required requiredCount={2} requiredColor="primary" htmlFor="password">
    Password
  </LabelPro>
  <input 
    id="password" 
    type="password" 
    className="w-full px-3 py-2 border border-input rounded-md" 
    placeholder="Enter your password" 
  />
</div>

<div className="space-y-2">
  <LabelPro required error="Invalid phone number format" htmlFor="phone">
    Phone Number
  </LabelPro>
  <input 
    id="phone" 
    type="tel" 
    className="w-full px-3 py-2 border border-destructive rounded-md" 
    placeholder="Enter your phone" 
  />
</div>`,
            },
            description: {
                story: 'Real-world form integration example with email, password, and phone fields showing different label configurations and error states.'
            }
        }
    }
};
