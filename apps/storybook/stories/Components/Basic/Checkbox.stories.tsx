import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from "@c4/reactui/components/ui/checkbox";
import { Label } from "@c4/reactui/components/ui/label";
import { Button } from "@c4/reactui/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@c4/reactui/components/ui/card";
import { Separator } from "@c4/reactui/components/ui/separator";

interface CheckboxPlaygroundProps {
  checked: boolean | 'indeterminate';
  disabled: boolean;
  required: boolean;
  size: 'sm' | 'md' | 'lg';
  variant: 'default' | 'destructive' | 'outline';
  labelText: string;
  showLabel: boolean;
  labelPosition: 'left' | 'right' | 'top' | 'bottom';
  description: string;
  showDescription: boolean;
}

const meta: Meta<CheckboxPlaygroundProps> = {
  title: 'Components/Basic/Checkbox',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A control that allows the user to toggle between checked and not checked. Built on Radix UI Checkbox primitive with three states: checked, unchecked, and indeterminate.'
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
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: { type: 'select' },
      options: [false, true, 'indeterminate'],
      description: 'The checked state of the checkbox',
      name: 'Checked State',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox is disabled',
      name: 'Disabled',
    },
    required: {
      control: 'boolean',
      description: 'Whether the checkbox is required for form validation',
      name: 'Required',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the checkbox',
      name: 'Size',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline'],
      description: 'Visual style variant of the checkbox',
      name: 'Variant',
    },
    labelText: {
      control: 'text',
      description: 'Text for the checkbox label',
      name: 'Label Text',
    },
    showLabel: {
      control: 'boolean',
      description: 'Show or hide the label',
      name: 'Show Label',
    },
    labelPosition: {
      control: { type: 'select' },
      options: ['left', 'right', 'top', 'bottom'],
      description: 'Position of the label relative to checkbox',
      name: 'Label Position',
    },
    description: {
      control: 'text',
      description: 'Description text below the label',
      name: 'Description',
    },
    showDescription: {
      control: 'boolean',
      description: 'Show or hide the description',
      name: 'Show Description',
    },
  },
  args: {
    checked: false,
    disabled: false,
    required: false,
    size: 'md',
    variant: 'default',
    labelText: 'Accept terms and conditions',
    showLabel: true,
    labelPosition: 'right',
    description: 'By checking this box, you agree to our terms and conditions.',
    showDescription: true,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [checkedState, setCheckedState] = React.useState<boolean | 'indeterminate'>(args.checked);

    React.useEffect(() => {
      setCheckedState(args.checked);
    }, [args.checked]);

    const getSizeClasses = () => {
      switch (args.size) {
        case 'sm':
          return 'h-3 w-3 [&>span>svg]:h-2.5 [&>span>svg]:w-2.5';
        case 'lg':
          return 'h-5 w-5 [&>span>svg]:h-4 [&>span>svg]:w-4';
        default:
          return 'h-4 w-4 [&>span>svg]:h-4 [&>span>svg]:w-4';
      }
    };

    const getVariantClasses = () => {
      switch (args.variant) {
        case 'destructive':
          return 'border-destructive data-[state=checked]:bg-destructive data-[state=checked]:text-destructive-foreground';
        case 'outline':
          return 'border-2 border-muted-foreground data-[state=checked]:bg-transparent data-[state=checked]:text-primary';
        default:
          return '';
      }
    };

    const getLabelSizeClasses = () => {
      switch (args.size) {
        case 'sm':
          return 'text-xs';
        case 'lg':
          return 'text-base';
        default:
          return 'text-sm';
      }
    };

    const getDescriptionSizeClasses = () => {
      switch (args.size) {
        case 'sm':
          return 'text-xs';
        case 'lg':
          return 'text-sm';
        default:
          return 'text-xs';
      }
    };

    const renderCheckboxWithLabel = () => {
      const checkbox = (
        <Checkbox
          checked={checkedState}
          onCheckedChange={setCheckedState}
          disabled={args.disabled}
          required={args.required}
          className={`${getSizeClasses()} ${getVariantClasses()}`}
          id="playground-checkbox"
        />
      );

      if (!args.showLabel) {
        return checkbox;
      }

      const label = (
        <Label 
          htmlFor="playground-checkbox" 
          className={`${getLabelSizeClasses()} ${args.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
        >
          {args.labelText}
        </Label>
      );

      const description = args.showDescription && (
        <p className={`${getDescriptionSizeClasses()} text-muted-foreground mt-1`}>
          {args.description}
        </p>
      );

      switch (args.labelPosition) {
        case 'left':
          return (
            <div className="flex items-center space-x-2">
              {label}
              {checkbox}
            </div>
          );
        case 'top':
          return (
            <div className="space-y-2">
              {label}
              {checkbox}
              {description}
            </div>
          );
        case 'bottom':
          return (
            <div className="space-y-2">
              {checkbox}
              {label}
              {description}
            </div>
          );
        default: // right
          return (
            <div className="flex items-start gap-2">
              {checkbox}
              <div className="grid gap-0.5 leading-none">
                {label}
                {description}
              </div>
            </div>
          );
      }
    };

    return (
      <div className="space-y-4">
        {renderCheckboxWithLabel()}
        
        <div className="text-xs text-muted-foreground">
          Current state: {checkedState === 'indeterminate' ? 'indeterminate' : checkedState ? 'checked' : 'unchecked'}
        </div>
      </div>
    );
  },
};

// Default checkbox
  export const Default: Story = {
    render: () => (
      <div className="flex items-center space-x-2">
        <Checkbox id="terms" className='dark:data-[state=unchecked]:!bg-background' />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
    ),
    parameters: {
      docs: {
        description: {
          story: 'The default checkbox with a label.'
        }
      }
    }
  };

// With text
export const WithText: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-start gap-2">
        <Checkbox id="terms1" />
        <div className="grid gap-0.5 leading-none">
          <Label htmlFor="terms1">
            Accept terms and conditions
          </Label>
          <p className="text-xs text-muted-foreground">
            By checking this box, you agree to our terms and conditions.
          </p>
        </div>
      </div>

      <Separator />

      <div className="flex items-start gap-2">
        <Checkbox id="notifications" />
        <div className="grid gap-0.5 leading-none">
          <Label htmlFor="notifications">
            Enable notifications
          </Label>
          <p className="text-xs text-muted-foreground">
            You can enable or disable notifications at any time.
          </p>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Checkboxes with descriptive text below the labels.'
      }
    }
  }
};

// Disabled state
export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Checkbox id="disabled" disabled />
        <Label htmlFor="disabled">Disabled checkbox (unchecked)</Label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="disabled-checked" disabled checked />
        <Label htmlFor="disabled-checked">Disabled checkbox (checked)</Label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="disabled-indeterminate" disabled checked="indeterminate" />
        <Label htmlFor="disabled-indeterminate">Disabled checkbox (indeterminate)</Label>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Disabled checkboxes in all three states: unchecked, checked, and indeterminate.'
      }
    }
  }
};

// Indeterminate state
export const Indeterminate: Story = {
  render: () => {
    const [parentChecked, setParentChecked] = React.useState<boolean | 'indeterminate'>('indeterminate');
    const [child1Checked, setChild1Checked] = React.useState(false);
    const [child2Checked, setChild2Checked] = React.useState(true);
    const [child3Checked, setChild3Checked] = React.useState(false);

    React.useEffect(() => {
      const checkedChildren = [child1Checked, child2Checked, child3Checked].filter(Boolean);
      if (checkedChildren.length === 0) {
        setParentChecked(false);
      } else if (checkedChildren.length === 3) {
        setParentChecked(true);
      } else {
        setParentChecked('indeterminate');
      }
    }, [child1Checked, child2Checked, child3Checked]);

    const handleParentChange = (checked: boolean | 'indeterminate') => {
      const newState = checked === true;
      setChild1Checked(newState);
      setChild2Checked(newState);
      setChild3Checked(newState);
    };

    return (
      <div className="space-y-4">
        <div className="flex items-start gap-2">
          <Checkbox 
            id="parent" 
            checked={parentChecked}
            onCheckedChange={handleParentChange}
          />
          <div className="grid gap-1.5 leading-none">
            <Label htmlFor="parent" className="font-medium">Select all features</Label>
            <p className="text-xs text-muted-foreground">
              Parent checkbox showing indeterminate state when some children are selected.
            </p>
          </div>
        </div>

        <div className="ml-6 space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="feature1" 
              checked={child1Checked}
              onCheckedChange={(checked) => setChild1Checked(checked === true)}
            />
            <Label htmlFor="feature1">Analytics Dashboard</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox 
              id="feature2" 
              checked={child2Checked}
              onCheckedChange={(checked) => setChild2Checked(checked === true)}
            />
            <Label htmlFor="feature2">Real-time Notifications</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox 
              id="feature3" 
              checked={child3Checked}
              onCheckedChange={(checked) => setChild3Checked(checked === true)}
            />
            <Label htmlFor="feature3">Advanced Reporting</Label>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Indeterminate state example with parent/child relationship. The parent checkbox shows indeterminate state when some children are selected.'
      }
    }
  }
};

// Multiple selections
export const MultipleSelections: Story = {
  render: () => {
    const [selectedItems, setSelectedItems] = React.useState<string[]>(['notifications']);

    const items = [
      { id: 'notifications', label: 'Email notifications', description: 'Receive email updates about your account' },
      { id: 'marketing', label: 'Marketing emails', description: 'Receive emails about new features and promotions' },
      { id: 'security', label: 'Security alerts', description: 'Get notified about security events' },
      { id: 'updates', label: 'Product updates', description: 'Receive notifications about product changes' },
    ];

    const handleItemToggle = (itemId: string, checked: boolean | 'indeterminate') => {
      if (checked) {
        setSelectedItems(prev => [...prev, itemId]);
      } else {
        setSelectedItems(prev => prev.filter(id => id !== itemId));
      }
    };

    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-4">Notification Preferences</h3>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-start gap-2">
                <Checkbox 
                  id={item.id}
                  checked={selectedItems.includes(item.id)}
                  onCheckedChange={(checked) => handleItemToggle(item.id, checked)}
                />
                <div className="grid gap-0.5 leading-none">
                  <Label htmlFor={item.id}>{item.label}</Label>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <p className="text-sm font-medium">Selected items:</p>
          <p className="text-sm text-muted-foreground">
            {selectedItems.length > 0 
              ? selectedItems.map(id => items.find(item => item.id === id)?.label).join(', ')
              : 'None selected'
            }
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Multiple checkbox selections for filtering, preferences, or bulk actions.'
      }
    }
  }
};

// Controlled state
export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(false);
    const [secondChecked, setSecondChecked] = React.useState(true);

    return (
      <div className="space-y-6">
        <div className="space-y-4">
          <h4 className="text-sm font-medium">External Controls</h4>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setChecked(!checked)}>
              Toggle First
            </Button>
            <Button size="sm" onClick={() => setSecondChecked(!secondChecked)}>
              Toggle Second
            </Button>
            <Button size="sm" variant="outline" onClick={() => {
              setChecked(false);
              setSecondChecked(false);
            }}>
              Uncheck All
            </Button>
            <Button size="sm" variant="outline" onClick={() => {
              setChecked(true);
              setSecondChecked(true);
            }}>
              Check All
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-2">
            <Checkbox 
              id="controlled1"
              checked={checked}
              onCheckedChange={(checked) => setChecked(checked === true)}
            />
            <div className="grid gap-0.5 leading-none">
              <Label htmlFor="controlled1">Controlled checkbox 1</Label>
              <p className="text-xs text-muted-foreground">
                State: {checked ? 'checked' : 'unchecked'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Checkbox 
              id="controlled2"
              checked={secondChecked}
              onCheckedChange={(checked) => setSecondChecked(checked === true)}
            />
            <div className="grid gap-0.5 leading-none">
              <Label htmlFor="controlled2">Controlled checkbox 2</Label>
              <p className="text-xs text-muted-foreground">
                State: {secondChecked ? 'checked' : 'unchecked'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Controlled checkboxes with external state management for programmatic control.'
      }
    }
  }
};

// With cards
export const WithCards: Story = {
  render: () => {
    const [selectedPlans, setSelectedPlans] = React.useState<string[]>(['basic']);

    const plans = [
      {
        id: 'basic',
        name: 'Basic Plan',
        price: '$9/month',
        features: ['Up to 5 projects', '1GB storage', 'Email support']
      },
      {
        id: 'pro',
        name: 'Pro Plan',
        price: '$29/month',
        features: ['Unlimited projects', '50GB storage', 'Priority support', 'Advanced analytics']
      },
      {
        id: 'enterprise',
        name: 'Enterprise Plan',
        price: '$99/month',
        features: ['Everything in Pro', 'Custom integrations', 'Dedicated support', 'SLA guarantee']
      }
    ];

    const handlePlanToggle = (planId: string, checked: boolean | 'indeterminate') => {
      if (checked) {
        setSelectedPlans(prev => [...prev, planId]);
      } else {
        setSelectedPlans(prev => prev.filter(id => id !== planId));
      }
    };

    return (
      <div className="space-y-4 w-full max-w-5xl">
        <h3 className="text-lg font-medium">Select Plans</h3>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          {plans.map((plan) => (
            <Card 
              key={plan.id} 
              className={`cursor-pointer transition-all ${
                selectedPlans.includes(plan.id) ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => handlePlanToggle(plan.id, !selectedPlans.includes(plan.id))}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg" id={`plan-label-${plan.id}`}>{plan.name}</CardTitle>
                  <Checkbox 
                    checked={selectedPlans.includes(plan.id)}
                    onCheckedChange={(checked) => handlePlanToggle(plan.id, checked)}
                    onClick={(e) => e.stopPropagation()}
                    aria-labelledby={`plan-label-${plan.id}`}
                  />
                </div>
                <CardDescription className="text-2xl font-bold">
                  {plan.price}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <span className="mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-4 p-4 bg-muted rounded-lg">
          <p className="text-sm font-medium">
            Selected plans: {selectedPlans.length > 0 
              ? selectedPlans.map(id => plans.find(p => p.id === id)?.name).join(', ')
              : 'None'
            }
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Checkboxes integrated with card components for plan selection.'
      }
    }
  }
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-medium mb-3">Small</h4>
        <div className="flex items-center space-x-2">
          <Checkbox id="small" className="h-3 w-3 [&>span>svg]:h-2.5 [&>span>svg]:w-2.5" />
          <Label htmlFor="small" className="text-xs">Small checkbox</Label>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3">Medium (Default)</h4>
        <div className="flex items-center space-x-2">
          <Checkbox id="medium" />
          <Label htmlFor="medium" className="text-sm">Medium checkbox</Label>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3">Large</h4>
        <div className="flex items-center space-x-2">
          <Checkbox id="large" className="h-5 w-5 [&>span>svg]:h-4 [&>span>svg]:w-4" />
          <Label htmlFor="large" className="text-base">Large checkbox</Label>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Checkboxes in different sizes: small, medium (default), and large.'
      }
    }
  }
};

// Form integration
export const FormIntegration: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      terms: false,
      newsletter: true,
      privacy: false,
      marketing: false,
    });

    const [errors, setErrors] = React.useState<string[]>([]);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const newErrors: string[] = [];
      
      if (!formData.terms) {
        newErrors.push('You must accept the terms and conditions');
      }
      if (!formData.privacy) {
        newErrors.push('You must accept the privacy policy');
      }

      setErrors(newErrors);

      if (newErrors.length === 0) {
        alert('Form submitted successfully!');
      }
    };

    const handleCheckboxChange = (name: keyof typeof formData, checked: boolean | 'indeterminate') => {
      setFormData(prev => ({
        ...prev,
        [name]: checked === true
      }));
      // Clear errors when user starts fixing them
      setErrors(prev => prev.filter(error => 
        !(name === 'terms' && error.includes('terms')) &&
        !(name === 'privacy' && error.includes('privacy'))
      ));
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
        <div>
          <h3 className="text-lg font-medium mb-4">Account Registration</h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="terms"
                  name="terms"
                  required
                  checked={formData.terms}
                  onCheckedChange={(checked) => handleCheckboxChange('terms', checked)}
                />
                <Label htmlFor="terms">
                  I accept the <a href="#" className="text-primary-alt underline">terms and conditions</a> *
                </Label>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="privacy"
                  name="privacy"
                  required
                  checked={formData.privacy}
                  onCheckedChange={(checked) => handleCheckboxChange('privacy', checked)}
                />
                <Label htmlFor="privacy">
                  I accept the <a href="#" className="text-primary-alt underline">privacy policy</a> *
                </Label>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-2">
              <Checkbox 
                id="newsletter"
                name="newsletter"
                checked={formData.newsletter}
                onCheckedChange={(checked) => handleCheckboxChange('newsletter', checked)}
              />
              <div className="grid gap-0.5 leading-none">
                <Label htmlFor="newsletter">Subscribe to newsletter</Label>
                <p className="text-xs text-muted-foreground">
                  Get updates about new features and promotions
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Checkbox 
                id="marketing"
                name="marketing"
                checked={formData.marketing}
                onCheckedChange={(checked) => handleCheckboxChange('marketing', checked)}
              />
              <div className="grid gap-0.5 leading-none">
                <Label htmlFor="marketing">Receive marketing communications</Label>
                <p className="text-xs text-muted-foreground">
                  Allow us to contact you about special offers
                </p>
              </div>
            </div>
          </div>

          {errors.length > 0 && (
            <div className="mt-4 p-3 bg-destructive/10 border border-destructive rounded-md">
              <ul className="text-sm text-destructive space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <Button type="submit" className="w-full">
          Create Account
        </Button>
      </form>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox integration in forms with validation, required fields, and error handling.'
      }
    }
  }
};

// Checkbox with card styling
export const CheckboxCard: Story = {
  render: () => {
    const [autoStart, setAutoStart] = React.useState(true);
    const [autoUpdate, setAutoUpdate] = React.useState(false);

    return (
      <div className="space-y-2 max-w-md">
        <Label 
          htmlFor="auto-start"
          className={`flex items-start gap-2 rounded-lg border p-3 cursor-pointer transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] ${
            autoStart 
              ? 'border-blue-500 bg-blue-50 dark:border-blue-600 dark:bg-blue-950' 
              : ''
          }`}
        >
          <Checkbox
            id="auto-start"
            checked={autoStart}
            onCheckedChange={(checked) => setAutoStart(checked === true)}
          />
          <div className="grid gap-1.5 font-normal">
            <p className="text-sm leading-none font-medium">Auto Start</p>
            <p className="text-muted-foreground text-sm">Starting with your OS.</p>
          </div>
        </Label>

        <Label 
          htmlFor="auto-update"
          className={`flex items-start gap-2 rounded-lg border p-3 cursor-pointer transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] ${
            autoUpdate 
              ? 'border-blue-500 bg-blue-50 dark:border-blue-600 dark:bg-blue-950' 
              : ''
          }`}
        >
          <Checkbox 
            id="auto-update"
            checked={autoUpdate}
            onCheckedChange={(checked) => setAutoUpdate(checked === true)}
          />
          <div className="grid gap-1.5 font-normal">
            <p className="text-sm leading-none font-medium">Auto update</p>
            <p className="text-muted-foreground text-sm">Download and install new version</p>
          </div>
        </Label>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkboxes integrated with card-style labels. The label border and background change when the checkbox is checked.'
      }
    }
  }
};
