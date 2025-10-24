import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Input } from "../../../components/ui/Input";
import { Input as ExtendedInput } from "../../../components/extended/Input";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Label } from "../../../components/ui/label";
import { Badge } from "../../../components/ui/badge";

interface InputPlaygroundProps {
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time' | 'file' | 'color';
  size: 'sm' | 'md' | 'lg';
  placeholder: string;
  disabled: boolean;
  required: boolean;
  readOnly: boolean;
  filled: boolean;
  pill: boolean;
  error: boolean;
  errorMessage: string;
  withLabel: boolean;
  labelText: string;
  value: string;
  maxLength: number;
  minLength: number;
  autoComplete: string;
  autoFocus: boolean;
}

const meta: Meta<InputPlaygroundProps> = {
  title: 'Components/Basic/Input',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays a form input field or a component that looks like an input field. Built with native HTML input element with enhanced styling and accessibility features.'
      }
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search', 'date', 'time', 'file', 'color'],
      description: 'Input type - determines input behavior and validation',
      name: 'Type',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Input size variant',
      name: 'Size',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text shown when input is empty',
      name: 'Placeholder',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the input field',
      name: 'Disabled',
    },
    required: {
      control: 'boolean',
      description: 'Mark input as required for forms',
      name: 'Required',
    },
    readOnly: {
      control: 'boolean',
      description: 'Make input read-only (not editable)',
      name: 'Read Only',
    },
    filled: {
      control: 'boolean',
      description: 'Use filled background style',
      name: 'Filled Background',
    },
    pill: {
      control: 'boolean',
      description: 'Use rounded pill shape',
      name: 'Pill Shape',
    },
    error: {
      control: 'boolean',
      description: 'Show error state styling',
      name: 'Error State',
    },
    errorMessage: {
      control: 'text',
      description: 'Error message to display',
      name: 'Error Message',
    },
    withLabel: {
      control: 'boolean',
      description: 'Show label with input',
      name: 'With Label',
    },
    labelText: {
      control: 'text',
      description: 'Label text content',
      name: 'Label Text',
    },
    value: {
      control: 'text',
      description: 'Input value (controlled)',
      name: 'Value',
    },
    maxLength: {
      control: { type: 'number', min: 0, max: 500 },
      description: 'Maximum number of characters',
      name: 'Max Length',
    },
    minLength: {
      control: { type: 'number', min: 0, max: 100 },
      description: 'Minimum number of characters',
      name: 'Min Length',
    },
    autoComplete: {
      control: { type: 'select' },
      options: ['off', 'on', 'name', 'email', 'username', 'current-password', 'new-password', 'tel', 'url'],
      description: 'Browser autocomplete behavior',
      name: 'Auto Complete',
    },
    autoFocus: {
      control: 'boolean',
      description: 'Automatically focus input on mount',
      name: 'Auto Focus',
    },
  },
  args: {
    type: 'text',
    size: 'md',
    placeholder: 'Enter text...',
    disabled: false,
    required: false,
    readOnly: false,
    filled: false,
    pill: false,
    error: false,
    errorMessage: 'This field is required',
    withLabel: false,
    labelText: 'Label',
    value: '',
    maxLength: 100,
    minLength: 0,
    autoComplete: 'off',
    autoFocus: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.value);
    
    React.useEffect(() => {
      setValue(args.value);
    }, [args.value]);

    const inputProps = {
      type: args.type,
      placeholder: args.placeholder,
      disabled: args.disabled,
      required: args.required,
      readOnly: args.readOnly,
      value: value,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value),
      maxLength: args.maxLength || undefined,
      minLength: args.minLength || undefined,
      autoComplete: args.autoComplete,
      autoFocus: args.autoFocus,
      size: args.size,
      filled: args.filled,
      pill: args.pill,
      error: args.error ? args.errorMessage : undefined,
    };

    return (
      <div className="w-80 space-y-4">
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Type: {args.type} | Size: {args.size}</p>
          <p>States: {[
            args.disabled && 'disabled',
            args.required && 'required', 
            args.readOnly && 'readonly',
            args.error && 'error',
            args.autoFocus && 'autofocus'
          ].filter(Boolean).join(', ') || 'normal'}</p>
        </div>

        <div className="space-y-2">
          {args.withLabel && (
            <Label htmlFor="playground-input" className="text-sm font-medium">
              {args.labelText}
              {args.required && <span className="text-destructive ml-1">*</span>}
            </Label>
          )}
          
          <ExtendedInput
            key={args.autoFocus ? 'autofocus' : 'no-autofocus'}
            id="playground-input"
            {...inputProps}
          />
        </div>

        {value && (
          <div className="text-xs text-muted-foreground">
            Value: "{value}" ({value.length} characters)
          </div>
        )}
      </div>
    );
  },
};

export const Default: Story = {
  render: () => (
    <div className="w-80">
      <Input placeholder="Enter text..." />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The default input field with basic styling and placeholder text.'
      }
    }
  }
};

export const Sizes: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <Label className="text-sm">Small</Label>
        <ExtendedInput size="sm" placeholder="Small input..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Medium (Default)</Label>
        <ExtendedInput size="md" placeholder="Medium input..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Large</Label>
        <ExtendedInput size="lg" placeholder="Large input..." />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input fields in different sizes: small, medium (default), and large.'
      }
    }
  }
};

export const InputTypes: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <Label className="text-sm">Text</Label>
        <Input type="text" placeholder="Enter text..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Email</Label>
        <Input type="email" placeholder="Enter email..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Password</Label>
        <Input type="password" placeholder="Enter password..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Number</Label>
        <Input type="number" placeholder="Enter number..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Tel</Label>
        <Input type="tel" placeholder="Enter phone..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Search</Label>
        <Input type="search" placeholder="Search..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Date</Label>
        <Input type="date" />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">File</Label>
        <Input type="file" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different input types with appropriate behaviors and validation.'
      }
    }
  }
};

export const States: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <Label className="text-sm">Normal</Label>
        <Input placeholder="Normal state..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Disabled</Label>
        <Input placeholder="Disabled state..." disabled />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Read Only</Label>
        <Input value="Read only value" readOnly />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Required</Label>
        <Input placeholder="Required field..." required />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Error State</Label>
        <ExtendedInput 
          placeholder="Error state..." 
          error="This field is required"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input fields in different states: normal, disabled, read-only, required, and error.'
      }
    }
  }
};

export const Variants: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <Label className="text-sm">Default</Label>
        <ExtendedInput placeholder="Default style..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Filled</Label>
        <ExtendedInput placeholder="Filled background..." filled />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Pill Shape</Label>
        <ExtendedInput placeholder="Pill shape..." pill />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Filled + Pill</Label>
        <ExtendedInput placeholder="Filled pill..." filled pill />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input style variants: default, filled background, pill shape, and combinations.'
      }
    }
  }
};

export const WithLabels: Story = {
  render: () => (
    <div className="w-80 space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Enter your name..." />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="email">Email <span className="text-destructive">*</span></Label>
        <Input id="email" type="email" placeholder="Enter your email..." required />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="bio">Bio</Label>
        <Input id="bio" placeholder="Tell us about yourself..." />
        <p className="text-sm text-muted-foreground">
          This will be displayed on your public profile.
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input fields with labels, required indicators, and helper text.'
      }
    }
  }
};

export const WithButtons: Story = {
  render: () => (
    <div className="w-96 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Newsletter Subscription</CardTitle>
          <CardDescription>Subscribe to our newsletter for updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-2">
            <Input 
              type="email" 
              placeholder="Enter your email..." 
              className="flex-1"
            />
            <Button type="submit" size="sm">
              Subscribe
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>File Upload</CardTitle>
          <CardDescription>Upload your documents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Input type="file" className="flex-1" />
            <Button variant="outline" size="sm">
              Upload
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Price Calculator</CardTitle>
          <CardDescription>Enter amount to calculate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Input 
              type="number" 
              placeholder="0.00" 
              className="flex-1"
              step="0.01"
              min="0"
            />
            <Button variant="secondary" size="sm">
              Calculate
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input fields combined with buttons for common interaction patterns.'
      }
    }
  }
};

export const FormValidation: Story = {
  render: () => {
    const [values, setValues] = React.useState({
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
    
    const [errors, setErrors] = React.useState<Record<string, string>>({});
    
    const validateField = (name: string, value: string) => {
      switch (name) {
        case 'username':
          if (value.length < 3) return 'Username must be at least 3 characters';
          if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Username can only contain letters, numbers, and underscores';
          break;
        case 'email':
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
          break;
        case 'password':
          if (value.length < 8) return 'Password must be at least 8 characters';
          if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) return 'Password must contain uppercase, lowercase, and number';
          break;
        case 'confirmPassword':
          if (value !== values.password) return 'Passwords do not match';
          break;
      }
      return '';
    };
    
    const handleChange = (name: string, value: string) => {
      setValues(prev => ({ ...prev, [name]: value }));
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    };
    
    return (
      <div className="w-80 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="username">Username <span className="text-destructive">*</span></Label>
          <ExtendedInput
            id="username"
            value={values.username}
            onChange={(e) => handleChange('username', e.target.value)}
            placeholder="Enter username..."
            error={errors.username}
            minLength={3}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">Email <span className="text-destructive">*</span></Label>
          <ExtendedInput
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="Enter email..."
            error={errors.email}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="password">Password <span className="text-destructive">*</span></Label>
          <ExtendedInput
            id="password"
            type="password"
            value={values.password}
            onChange={(e) => handleChange('password', e.target.value)}
            placeholder="Enter password..."
            error={errors.password}
            minLength={8}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm Password <span className="text-destructive">*</span></Label>
          <ExtendedInput
            id="confirmPassword"
            type="password"
            value={values.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            placeholder="Confirm password..."
            error={errors.confirmPassword}
          />
        </div>
        
        <div className="flex justify-between items-center pt-2">
          <Badge variant="outline" className="text-xs">
            {Object.keys(errors).filter(key => !errors[key]).length}/4 valid
          </Badge>
          <Button 
            disabled={Object.values(errors).some(error => error) || Object.values(values).some(value => !value)}
            size="sm"
          >
            Create Account
          </Button>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Input fields with real-time validation, error messages, and form state management.'
      }
    }
  }
};

export const FileInput: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <Label className="text-sm">Single File</Label>
        <Input type="file" />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Multiple Files</Label>
        <Input type="file" multiple />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Image Files Only</Label>
        <Input type="file" accept="image/*" />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Document Files</Label>
        <Input type="file" accept=".pdf,.doc,.docx,.txt" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'File input variants with different accept types and multiple file selection.'
      }
    }
  }
};

export const AutoComplete: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <Label className="text-sm">Name (autocomplete)</Label>
        <Input autoComplete="name" placeholder="Enter your name..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Email (autocomplete)</Label>
        <Input type="email" autoComplete="email" placeholder="Enter your email..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Current Password</Label>
        <Input type="password" autoComplete="current-password" placeholder="Enter current password..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">New Password</Label>
        <Input type="password" autoComplete="new-password" placeholder="Enter new password..." />
      </div>
      
      <div className="space-y-2">
        <Label className="text-sm">Phone (autocomplete)</Label>
        <Input type="tel" autoComplete="tel" placeholder="Enter phone number..." />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Input fields with autocomplete attributes for better browser integration.'
      }
    }
  }
};

export const DebouncedSearch: Story = {
  render: () => {
    const [searchValue, setSearchValue] = React.useState('');
    const [debouncedValue, setDebouncedValue] = React.useState('');
    const [isSearching, setIsSearching] = React.useState(false);

    React.useEffect(() => {
      setIsSearching(true);
      const timer = setTimeout(() => {
        setDebouncedValue(searchValue);
        setIsSearching(false);
      }, 500);

      return () => {
        clearTimeout(timer);
      };
    }, [searchValue]);

    return (
      <div className="w-96 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Search with Debounce</CardTitle>
            <CardDescription>
              Type to search - API calls are debounced by 500ms
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search Query</Label>
              <Input
                id="search"
                type="search"
                placeholder="Type to search..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Value:</span>
                <span className="font-mono">{searchValue || '(empty)'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Debounced Value:</span>
                <span className="font-mono">{debouncedValue || '(empty)'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <Badge variant={isSearching ? "default" : "outline"} className="text-xs">
                  {isSearching ? 'Waiting...' : 'Ready'}
                </Badge>
              </div>
            </div>

            {debouncedValue && (
              <div className="p-3 bg-muted rounded-md">
                <p className="text-sm text-muted-foreground">
                  API would be called with: <span className="font-semibold text-foreground">"{debouncedValue}"</span>
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Search input with debouncing to optimize performance and reduce API calls. The value is debounced by 500ms before triggering any actions.'
      }
    }
  }
};

export const PatternValidation: Story = {
  render: () => {
    const [values, setValues] = React.useState({
      zipCode: '',
      phone: '',
      creditCard: '',
      hexColor: '',
    });

    const patterns = {
      zipCode: /^\d{5}(-\d{4})?$/,
      phone: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
      creditCard: /^\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}$/,
      hexColor: /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/,
    };

    const validatePattern = (name: string, value: string) => {
      if (!value) return false;
      const pattern = patterns[name as keyof typeof patterns];
      return pattern.test(value);
    };

    const handleChange = (name: string, value: string) => {
      setValues(prev => ({ ...prev, [name]: value }));
    };

    return (
      <div className="w-96 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Pattern Validation</CardTitle>
            <CardDescription>
              Input fields with regex pattern validation for specific formats
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="zipCode">ZIP Code</Label>
                {values.zipCode && (
                  <Badge variant={validatePattern('zipCode', values.zipCode) ? "default" : "destructive"} className="text-xs">
                    {validatePattern('zipCode', values.zipCode) ? '✓ Valid' : '✗ Invalid'}
                  </Badge>
                )}
              </div>
              <Input
                id="zipCode"
                placeholder="12345 or 12345-6789"
                value={values.zipCode}
                onChange={(e) => handleChange('zipCode', e.target.value)}
                pattern="^\d{5}(-\d{4})?$"
              />
              <p className="text-xs text-muted-foreground">Format: 12345 or 12345-6789</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="phone">Phone Number</Label>
                {values.phone && (
                  <Badge variant={validatePattern('phone', values.phone) ? "default" : "destructive"} className="text-xs">
                    {validatePattern('phone', values.phone) ? '✓ Valid' : '✗ Invalid'}
                  </Badge>
                )}
              </div>
              <Input
                id="phone"
                type="tel"
                placeholder="(123) 456-7890"
                value={values.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                pattern="^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$"
              />
              <p className="text-xs text-muted-foreground">Format: (123) 456-7890</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="creditCard">Credit Card</Label>
                {values.creditCard && (
                  <Badge variant={validatePattern('creditCard', values.creditCard) ? "default" : "destructive"} className="text-xs">
                    {validatePattern('creditCard', values.creditCard) ? '✓ Valid' : '✗ Invalid'}
                  </Badge>
                )}
              </div>
              <Input
                id="creditCard"
                placeholder="1234 5678 9012 3456"
                value={values.creditCard}
                onChange={(e) => handleChange('creditCard', e.target.value)}
                pattern="^\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}$"
                maxLength={19}
              />
              <p className="text-xs text-muted-foreground">Format: 1234 5678 9012 3456</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="hexColor">Hex Color</Label>
                {values.hexColor && (
                  <div className="flex items-center gap-2">
                    <Badge variant={validatePattern('hexColor', values.hexColor) ? "default" : "destructive"} className="text-xs">
                      {validatePattern('hexColor', values.hexColor) ? '✓ Valid' : '✗ Invalid'}
                    </Badge>
                    {validatePattern('hexColor', values.hexColor) && (
                      <div 
                        className="w-6 h-6 rounded border border-border"
                        style={{ backgroundColor: values.hexColor.startsWith('#') ? values.hexColor : `#${values.hexColor}` }}
                      />
                    )}
                  </div>
                )}
              </div>
              <Input
                id="hexColor"
                placeholder="#FF5733 or FF5733"
                value={values.hexColor}
                onChange={(e) => handleChange('hexColor', e.target.value)}
                pattern="^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$"
                maxLength={7}
              />
              <p className="text-xs text-muted-foreground">Format: #FF5733 or FF5733</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Input fields with pattern validation for specific formats like ZIP codes, phone numbers, credit cards, and hex colors.'
      }
    }
  }
};

export const InputWithIcons: Story = {
  render: () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    const [amount, setAmount] = React.useState('');

    return (
      <div className="w-96 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Input with Icons</CardTitle>
            <CardDescription>
              Input fields enhanced with prefix and suffix icons for better UX
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="search-icon">Search with Icon</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  🔍
                </span>
                <Input
                  id="search-icon"
                  type="search"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount-icon">Amount with Currency</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                  $
                </span>
                <Input
                  id="amount-icon"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-8"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email-icon">Email with Icon</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  ✉️
                </span>
                <Input
                  id="email-icon"
                  type="email"
                  placeholder="you@example.com"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="url-icon">Website URL</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  https://
                </span>
                <Input
                  id="url-icon"
                  type="url"
                  placeholder="example.com"
                  className="pl-20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="clearable">Clearable Input</Label>
              <div className="relative">
                <Input
                  id="clearable"
                  placeholder="Type something..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Input fields with prefix and suffix icons to provide visual context and enhance user experience. Includes search, currency, email, URL, and clearable inputs.'
      }
    }
  }
};