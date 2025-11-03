import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import { ExtendedRadioGroupItem } from "../../../components/extended/radio-group-extended";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Label } from "../../../components/ui/label";
import { Separator } from "../../../components/ui/separator";
import { Badge } from "../../../components/ui/badge";
import { AlertCircleIcon, CreditCardIcon, WalletIcon, AppleIcon, CheckCircleIcon } from "@c4/shad-icons";

interface RadioGroupPlaygroundProps {
  orientation: 'vertical' | 'horizontal';
  disabled: boolean;
  size: 'sm' | 'md' | 'lg';
  variant: 'default' | 'card' | 'button';
  showLabels: boolean;
  showDescriptions: boolean;
  required: boolean;
  defaultValue: string;
  gap: 'sm' | 'md' | 'lg';
}

const meta: Meta<RadioGroupPlaygroundProps> = {
  title: 'Components/Basic/RadioGroup',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time. Built on Radix UI Radio Group primitive with proper keyboard navigation and accessibility.'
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
    orientation: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal'],
      description: 'Layout direction for radio group items',
      name: 'Orientation',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the entire radio group',
      name: 'Disabled',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the radio buttons',
      name: 'Size',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'card', 'button'],
      description: 'Visual style variant of the radio group',
      name: 'Variant',
    },
    showLabels: {
      control: 'boolean',
      description: 'Show labels for each option',
      name: 'Show Labels',
    },
    showDescriptions: {
      control: 'boolean',
      description: 'Show descriptions for each option',
      name: 'Show Descriptions',
    },
    required: {
      control: 'boolean',
      description: 'Mark the radio group as required',
      name: 'Required',
    },
    defaultValue: {
      control: { type: 'select' },
      options: ['option-1', 'option-2', 'option-3', 'none'],
      description: 'Default selected value',
      name: 'Default Value',
    },
    gap: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Gap between radio group items',
      name: 'Gap',
    },
  },
  args: {
    orientation: 'vertical',
    disabled: false,
    size: 'md',
    variant: 'default',
    showLabels: true,
    showDescriptions: false,
    required: false,
    defaultValue: 'option-1',
    gap: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.defaultValue === 'none' ? undefined : args.defaultValue);

    React.useEffect(() => {
      setValue(args.defaultValue === 'none' ? undefined : args.defaultValue);
    }, [args.defaultValue]);

    const getSizeClasses = () => {
      switch (args.size) {
        case 'sm':
          return 'size-3';
        case 'lg':
          return 'size-6';
        default:
          return 'size-4';
      }
    };

    const getIndicatorSizeStyle = () => {
      switch (args.size) {
        case 'sm':
          return { '--indicator-size': '0.375rem' } as React.CSSProperties;
        case 'lg':
          return { '--indicator-size': '0.79rem' } as React.CSSProperties;
        default:
          return { '--indicator-size': '0.5rem' } as React.CSSProperties;
      }
    };

    const getGapClasses = () => {
      switch (args.gap) {
        case 'sm':
          return 'gap-2';
        case 'lg':
          return 'gap-6';
        default:
          return 'gap-3';
      }
    };

    const getOrientationClasses = () => {
      return args.orientation === 'horizontal' 
        ? `flex flex-row ${getGapClasses()}` 
        : `grid ${getGapClasses()}`;
    };

    const options = [
      {
        value: 'option-1',
        label: 'Default Option',
        description: 'This is the default choice for most users',
      },
      {
        value: 'option-2',
        label: 'Alternative Option',
        description: 'An alternative choice with different benefits',
      },
      {
        value: 'option-3',
        label: 'Premium Option',
        description: 'The premium choice with additional features',
      },
    ];

    if (args.variant === 'card') {
      return (
        <>
          <style>{`
            [data-slot="radio-group-item"][style*="--indicator-size"] svg {
              width: var(--indicator-size) !important;
              height: var(--indicator-size) !important;
            }
          `}</style>
          <div className="w-96 space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              Choose your plan {args.required && <span className="text-red-500">*</span>}
            </Label>
            {args.showDescriptions && (
              <p className="text-sm text-muted-foreground">
                Select the plan that best fits your needs
              </p>
            )}
          </div>

          <RadioGroup
            value={value}
            onValueChange={setValue}
            disabled={args.disabled}
            className={getOrientationClasses()}
          >
            {options.map((option) => (
              <div key={option.value} className="relative">
                <Label
                  htmlFor={option.value}
                  className={`flex items-start space-x-3 space-y-0 rounded-md border p-4 cursor-pointer transition-colors ${
                    value === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  } ${args.disabled ? 'cursor-not-allowed opacity-50' : ''}`}
                >
                  <RadioGroupItem
                    value={option.value}
                    id={option.value}
                    className={getSizeClasses()}
                    style={getIndicatorSizeStyle()}
                  />
                  <div className="space-y-1 leading-none">
                    <p className="font-medium text-sm">{option.label}</p>
                    {args.showDescriptions && (
                      <p className="text-xs text-muted-foreground">
                        {option.description}
                      </p>
                    )}
                  </div>
                </Label>
              </div>
            ))}
          </RadioGroup>

          <div className="text-xs text-muted-foreground">
            Selected: {value || 'None'}
          </div>
        </div>
        </>
      );
    }

    if (args.variant === 'button') {
      return (
        <div className="w-96 space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              Select size {args.required && <span className="text-red-500">*</span>}
            </Label>
            {args.showDescriptions && (
              <p className="text-sm text-muted-foreground">
                Choose your preferred size option
              </p>
            )}
          </div>

          <RadioGroup
            value={value}
            onValueChange={setValue}
            disabled={args.disabled}
            className={getOrientationClasses()}
          >
            {options.map((option) => (
              <div key={option.value}>
                <Label
                  htmlFor={option.value}
                  className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors px-4 py-2 cursor-pointer border ${
                    value === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border bg-background hover:bg-accent hover:text-accent-foreground'
                  } ${args.disabled ? 'cursor-not-allowed opacity-50' : ''}`}
                >
                  <RadioGroupItem
                    value={option.value}
                    id={option.value}
                    className="sr-only"
                  />
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>

          <div className="text-xs text-muted-foreground">
            Selected: {value || 'None'}
          </div>
        </div>
      );
    }

    return (
      <>
        <style>{`
          [data-slot="radio-group-item"][style*="--indicator-size"] svg {
            width: var(--indicator-size) !important;
            height: var(--indicator-size) !important;
          }
        `}</style>
        <div className="w-96 space-y-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium">
            Select an option {args.required && <span className="text-red-500">*</span>}
          </Label>
          {args.showDescriptions && (
            <p className="text-sm text-muted-foreground">
              Choose one of the available options below
            </p>
          )}
        </div>

        <RadioGroup
          value={value}
          onValueChange={setValue}
          disabled={args.disabled}
          className={getOrientationClasses()}
        >
          {options.map((option) => (
            <div key={option.value} className="flex items-start space-x-2">
              <RadioGroupItem
                value={option.value}
                id={option.value}
                className={getSizeClasses()}
                style={getIndicatorSizeStyle()}
              />
              {args.showLabels && (
                <div className="space-y-1 leading-none">
                  <Label
                    htmlFor={option.value}
                    className="text-sm font-medium cursor-pointer"
                  >
                    {option.label}
                  </Label>
                  {args.showDescriptions && (
                    <p className="text-xs text-muted-foreground">
                      {option.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </RadioGroup>

        <div className="text-xs text-muted-foreground">
          Selected: {value || 'None'}
        </div>
      </div>
      </>
    );
  },
};

// Default radio group
export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option-one">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-one" id="option-one" />
        <Label htmlFor="option-one">Option One</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-two" id="option-two" />
        <Label htmlFor="option-two">Option Two</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-three" id="option-three" />
        <Label htmlFor="option-three">Option Three</Label>
      </div>
    </RadioGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The default radio group with vertical layout and standard options.'
      }
    }
  }
};

// Settings and preferences
export const SettingsPreferences: Story = {
  render: () => {
    const [theme, setTheme] = React.useState('system');
    const [notifications, setNotifications] = React.useState('all');
    const [privacy, setPrivacy] = React.useState('friends');

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>
            Customize your app settings and preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label className="text-sm font-medium">Theme</Label>
            <RadioGroup value={theme} onValueChange={setTheme}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="light" id="light" />
                <Label htmlFor="light">Light</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dark" id="dark" />
                <Label htmlFor="dark">Dark</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="system" id="system" />
                <Label htmlFor="system">System</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label className="text-sm font-medium">Notifications</Label>
            <RadioGroup value={notifications} onValueChange={setNotifications}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all">All notifications</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="important" id="important" />
                <Label htmlFor="important">Important only</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="none" id="none" />
                <Label htmlFor="none">None</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label className="text-sm font-medium">Privacy</Label>
            <RadioGroup value={privacy} onValueChange={setPrivacy}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="public" id="public" />
                <Label htmlFor="public">Public</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="friends" id="friends" />
                <Label htmlFor="friends">Friends only</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="private" id="private" />
                <Label htmlFor="private">Private</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Settings and preferences panel with multiple radio groups for different options.'
      }
    }
  }
};

// Form with validation
export const FormWithValidation: Story = {
  render: () => {
    const [shipping, setShipping] = React.useState('');
    const [errors, setErrors] = React.useState<string[]>([]);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const newErrors: string[] = [];
      
      if (!shipping) {
        newErrors.push('Please select a shipping method');
      }
      
      setErrors(newErrors);
      
      if (newErrors.length === 0) {
        alert('Form submitted successfully!');
      }
    };

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
          <CardDescription>
            Complete your order by selecting shipping options
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium">
                Shipping Method <span className="text-red-500">*</span>
              </Label>
              <RadioGroup value={shipping} onValueChange={setShipping}>
                <div className="flex items-center justify-between space-x-2 rounded-md border p-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="standard" id="standard" />
                    <Label htmlFor="standard" className="flex-1">
                      <div className="font-medium">Standard Shipping</div>
                      <div className="text-xs text-muted-foreground">5-7 business days</div>
                    </Label>
                  </div>
                  <span className="text-sm font-medium">Free</span>
                </div>
                <div className="flex items-center justify-between space-x-2 rounded-md border p-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="express" id="express" />
                    <Label htmlFor="express" className="flex-1">
                      <div className="font-medium">Express Shipping</div>
                      <div className="text-xs text-muted-foreground">2-3 business days</div>
                    </Label>
                  </div>
                  <span className="text-sm font-medium">$9.99</span>
                </div>
                <div className="flex items-center justify-between space-x-2 rounded-md border p-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="overnight" id="overnight" />
                    <Label htmlFor="overnight" className="flex-1">
                      <div className="font-medium">Overnight Shipping</div>
                      <div className="text-xs text-muted-foreground">Next business day</div>
                    </Label>
                  </div>
                  <span className="text-sm font-medium">$24.99</span>
                </div>
              </RadioGroup>
              {errors.length > 0 && (
                <div className="flex items-center space-x-2 text-sm text-red-600">
                  <AlertCircleIcon className="size-4" />
                  <span>{errors[0]}</span>
                </div>
              )}
            </div>

            <Button type="submit" className="w-full">
              Continue to Payment
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Form with validation that shows selection requirements and error states.'
      }
    }
  }
};

// Card-style selection
export const CardStyleSelection: Story = {
  render: () => {
    const [plan, setPlan] = React.useState('pro');

    const plans = [
      {
        value: 'basic',
        name: 'Basic',
        price: '$9',
        period: '/month',
        description: 'Perfect for individuals getting started',
        features: ['5 projects', '10GB storage', 'Email support'],
      },
      {
        value: 'pro',
        name: 'Pro',
        price: '$29',
        period: '/month',
        description: 'Best for growing teams and businesses',
        features: ['Unlimited projects', '100GB storage', 'Priority support', 'Advanced analytics'],
        popular: true,
      },
      {
        value: 'enterprise',
        name: 'Enterprise',
        price: '$99',
        period: '/month',
        description: 'For large organizations with custom needs',
        features: ['Everything in Pro', 'Custom integrations', 'Dedicated support', 'SLA guarantee'],
      },
    ];

    return (
      <div className="w-full max-w-4xl">
        <div className="text-center space-y-2 mb-8">
          <h2 className="text-2xl font-bold">Choose Your Plan</h2>
          <p className="text-muted-foreground">
            Select the plan that best fits your needs
          </p>
        </div>

        <RadioGroup value={plan} onValueChange={setPlan} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((planOption) => (
            <Label
              key={planOption.value}
              htmlFor={planOption.value}
              className="relative cursor-pointer"
            >
              <div className={`rounded-lg border-2 p-6 transition-all ${
                plan === planOption.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}>
                {planOption.popular && (
                  <Badge className="absolute -top-2 left-4">Most Popular</Badge>
                )}
                
                <RadioGroupItem
                  value={planOption.value}
                  id={planOption.value}
                  className="absolute top-4 right-4"
                />
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">{planOption.name}</h3>
                    <p className="text-sm text-muted-foreground">{planOption.description}</p>
                  </div>
                  
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-bold">{planOption.price}</span>
                    <span className="text-muted-foreground">{planOption.period}</span>
                  </div>
                  
                  <ul className="space-y-2">
                    {planOption.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <CheckCircleIcon className="size-4 text-green-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Label>
          ))}
        </RadioGroup>

        <div className="mt-8 text-center">
          <Button size="lg" className="px-12">
            Get Started with {plans.find(p => p.value === plan)?.name}
          </Button>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Visual card-style selection for pricing plans with features and popular badges.'
      }
    }
  }
};

// Payment method selection
export const PaymentMethodSelection: Story = {
  render: () => {
    const [paymentMethod, setPaymentMethod] = React.useState('card');

    const paymentMethods = [
      {
        value: 'card',
        name: 'Credit Card',
        description: 'Pay with your credit or debit card',
        icon: CreditCardIcon,
      },
      {
        value: 'paypal',
        name: 'PayPal',
        description: 'Pay with your PayPal account',
        icon: WalletIcon,
      },
      {
        value: 'apple',
        name: 'Apple Pay',
        description: 'Pay with Touch ID or Face ID',
        icon: AppleIcon,
      },
    ];

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>
            Choose how you'd like to pay for your order
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
            {paymentMethods.map((method) => (
              <Label
                key={method.value}
                htmlFor={method.value}
                className={`flex items-center space-x-3 rounded-md border p-4 cursor-pointer transition-colors ${
                  paymentMethod === method.value
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <RadioGroupItem value={method.value} id={method.value} />
                <method.icon className="size-6 text-muted-foreground" />
                <div className="flex-1">
                  <div className="font-medium text-sm">{method.name}</div>
                  <div className="text-xs text-muted-foreground">{method.description}</div>
                </div>
              </Label>
            ))}
          </RadioGroup>

          <Separator />

          <div className="space-y-4">
            <h4 className="font-medium text-sm">Order Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>$99.00</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>$8.91</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <Separator />
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>$107.91</span>
              </div>
            </div>
          </div>

          <Button className="w-full">
            Pay with {paymentMethods.find(m => m.value === paymentMethod)?.name}
          </Button>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'E-commerce checkout with visual payment method options and order summary.'
      }
    }
  }
};

// Survey and quiz questions
export const SurveyQuizQuestions: Story = {
  render: () => {
    const [satisfaction, setSatisfaction] = React.useState('');
    const [frequency, setFrequency] = React.useState('');
    const [recommendation, setRecommendation] = React.useState('');

    const surveyData = {
      satisfaction: [
        { value: 'very-satisfied', label: 'Very Satisfied', emoji: '😊' },
        { value: 'satisfied', label: 'Satisfied', emoji: '🙂' },
        { value: 'neutral', label: 'Neutral', emoji: '😐' },
        { value: 'dissatisfied', label: 'Dissatisfied', emoji: '🙁' },
        { value: 'very-dissatisfied', label: 'Very Dissatisfied', emoji: '😞' },
      ],
      frequency: [
        { value: 'daily', label: 'Daily' },
        { value: 'weekly', label: 'Weekly' },
        { value: 'monthly', label: 'Monthly' },
        { value: 'rarely', label: 'Rarely' },
        { value: 'never', label: 'Never' },
      ],
      recommendation: [
        { value: '10', label: '10 - Extremely likely' },
        { value: '9', label: '9' },
        { value: '8', label: '8' },
        { value: '7', label: '7 - Likely' },
        { value: '6', label: '6' },
        { value: '5', label: '5 - Neutral' },
        { value: '4', label: '4' },
        { value: '3', label: '3' },
        { value: '2', label: '2' },
        { value: '1', label: '1' },
        { value: '0', label: '0 - Not likely at all' },
      ],
    };

    return (
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Customer Satisfaction Survey</CardTitle>
          <CardDescription>
            Help us improve by answering a few quick questions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <Label className="text-sm font-medium">
              1. How satisfied are you with our service?
            </Label>
            <RadioGroup value={satisfaction} onValueChange={setSatisfaction} className="grid grid-cols-1 gap-3">
              {surveyData.satisfaction.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={option.value}
                  className="flex items-center space-x-3 rounded-md border p-3 cursor-pointer hover:bg-accent"
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <span className="text-lg">{option.emoji}</span>
                  <span className="font-medium">{option.label}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-4">
            <Label className="text-sm font-medium">
              2. How often do you use our product?
            </Label>
            <RadioGroup value={frequency} onValueChange={setFrequency} className="grid grid-cols-2 gap-3">
              {surveyData.frequency.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={`freq-${option.value}`}
                  className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-accent"
                >
                  <RadioGroupItem value={option.value} id={`freq-${option.value}`} />
                  <span>{option.label}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-4">
            <Label className="text-sm font-medium">
              3. How likely are you to recommend us to a friend?
            </Label>
            <RadioGroup value={recommendation} onValueChange={setRecommendation} className="grid grid-cols-1 gap-2">
              {surveyData.recommendation.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={`rec-${option.value}`}
                  className="flex items-center space-x-2 rounded-md border p-2 cursor-pointer hover:bg-accent text-sm"
                >
                  <RadioGroupItem value={option.value} id={`rec-${option.value}`} />
                  <span>{option.label}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>

          <Button className="w-full">Submit Survey</Button>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Survey and quiz questions with different response formats and layouts.'
      }
    }
  }
};

// Horizontal layout
export const HorizontalLayout: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-sm font-medium">Horizontal Radio Group</Label>
        <RadioGroup defaultValue="option-one" className="flex space-x-6">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="h-option-one" />
            <Label htmlFor="h-option-one">Option One</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="h-option-two" />
            <Label htmlFor="h-option-two">Option Two</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-three" id="h-option-three" />
            <Label htmlFor="h-option-three">Option Three</Label>
          </div>
        </RadioGroup>
      </div>

      <Separator />

      <div className="space-y-3">
        <Label className="text-sm font-medium">Size Options</Label>
        <RadioGroup defaultValue="medium" className="flex space-x-8">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="small" id="size-small" />
            <Label htmlFor="size-small">Small</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="medium" id="size-medium" />
            <Label htmlFor="size-medium">Medium</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="large" id="size-large" />
            <Label htmlFor="size-large">Large</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="xl" id="size-xl" />
            <Label htmlFor="size-xl">Extra Large</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Radio groups with horizontal layout for compact forms and inline selections.'
      }
    }
  }
};

// Disabled states
export const DisabledStates: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-3">
        <Label className="text-sm font-medium">Fully Disabled Group</Label>
        <RadioGroup defaultValue="option-one" disabled>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="disabled-one" />
            <Label htmlFor="disabled-one">Option One (Selected)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="disabled-two" />
            <Label htmlFor="disabled-two">Option Two</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-three" id="disabled-three" />
            <Label htmlFor="disabled-three">Option Three</Label>
          </div>
        </RadioGroup>
      </div>

      <Separator />

      <div className="space-y-3">
        <Label className="text-sm font-medium">Partially Disabled Items</Label>
        <RadioGroup defaultValue="option-one">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="partial-one" />
            <Label htmlFor="partial-one">Available Option (Selected)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="partial-two" disabled />
            <Label htmlFor="partial-two" className="text-muted-foreground">
              Disabled Option
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-three" id="partial-three" />
            <Label htmlFor="partial-three">Another Available Option</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-four" id="partial-four" disabled />
            <Label htmlFor="partial-four" className="text-muted-foreground">
              Another Disabled Option
            </Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Disabled radio groups and individual disabled radio items with proper visual states.'
      }
    }
  }
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-3">
        <Label className="text-sm font-medium">Small Size</Label>
        <RadioGroup defaultValue="small-one">
          <div className="flex items-center space-x-2">
            <ExtendedRadioGroupItem value="small-one" id="small-one" size="sm" />
            <Label htmlFor="small-one" className="text-sm">Small Option One</Label>
          </div>
          <div className="flex items-center space-x-2">
            <ExtendedRadioGroupItem value="small-two" id="small-two" size="sm" />
            <Label htmlFor="small-two" className="text-sm">Small Option Two</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium">Medium Size (Default)</Label>
        <RadioGroup defaultValue="medium-one">
          <div className="flex items-center space-x-2">
            <ExtendedRadioGroupItem value="medium-one" id="medium-one" size="md" />
            <Label htmlFor="medium-one">Medium Option One</Label>
          </div>
          <div className="flex items-center space-x-2">
            <ExtendedRadioGroupItem value="medium-two" id="medium-two" size="md" />
            <Label htmlFor="medium-two">Medium Option Two</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium">Large Size</Label>
        <RadioGroup defaultValue="large-one">
          <div className="flex items-center space-x-2">
            <ExtendedRadioGroupItem value="large-one" id="large-one" size="lg" />
            <Label htmlFor="large-one" className="text-lg">Large Option One</Label>
          </div>
          <div className="flex items-center space-x-2">
            <ExtendedRadioGroupItem value="large-two" id="large-two" size="lg" />
            <Label htmlFor="large-two" className="text-lg">Large Option Two</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Radio groups in different sizes from small to large with corresponding label sizes.'
      }
    }
  }
};

// Form integration
export const FormIntegration: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      gender: '',
      experience: '',
      interest: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log('Form submitted:', formData);
      alert('Form submitted! Check the console for data.');
    };

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Registration Form</CardTitle>
          <CardDescription>
            Complete your profile with the information below
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Gender</Label>
              <RadioGroup 
                value={formData.gender} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}
                name="gender"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female">Female</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other">Other</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="prefer-not-to-say" id="prefer-not-to-say" />
                  <Label htmlFor="prefer-not-to-say">Prefer not to say</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Experience Level</Label>
              <RadioGroup 
                value={formData.experience} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}
                name="experience"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="beginner" id="beginner" />
                  <Label htmlFor="beginner">Beginner (0-1 years)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="intermediate" id="intermediate" />
                  <Label htmlFor="intermediate">Intermediate (2-5 years)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="advanced" id="advanced" />
                  <Label htmlFor="advanced">Advanced (5+ years)</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Primary Interest</Label>
              <RadioGroup 
                value={formData.interest} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, interest: value }))}
                name="interest"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="frontend" id="frontend" />
                  <Label htmlFor="frontend">Frontend Development</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="backend" id="backend" />
                  <Label htmlFor="backend">Backend Development</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="fullstack" id="fullstack" />
                  <Label htmlFor="fullstack">Full-Stack Development</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="design" id="design" />
                  <Label htmlFor="design">UI/UX Design</Label>
                </div>
              </RadioGroup>
            </div>

            <Button type="submit" className="w-full">
              Complete Registration
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Complete form integration with multiple radio groups and form submission handling.'
      }
    }
  }
};