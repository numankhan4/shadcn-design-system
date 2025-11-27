import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { 
  PasswordPro, 
  PasswordProInput, 
  PasswordProStrength,
  PasswordProRequirements
} from './../../../../components/variants/input/password-pro';
import { Field, FieldLabel, FieldDescription, FieldError } from './../../../../components/ui/field';
import { Button } from './../../../../components/ui/Button';

const meta: Meta<typeof PasswordPro> = {
  title: 'Variants/Password Pro',
  component: PasswordPro,
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: '400px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    viewport: {
      defaultViewport: 'responsive'
    },
    docs: {
      description: {
        component: 'Enhanced password input with composite pattern supporting visibility toggle, strength meter, and requirements validation. Provides both convenience and compositional usage patterns.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant for the input'
    },
    filled: {
      control: 'boolean',
      description: 'Filled variant styling'
    },
    pill: {
      control: 'boolean', 
      description: 'Rounded pill styling'
    },
    showStrength: {
      control: 'boolean',
      description: 'Show password strength meter (convenience pattern only)'
    }
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Convenience pattern - basic usage
export const Basic: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic password field with visibility toggle using the convenience pattern.',
      },
    },
  },
};


// Convenience pattern with strength meter
export const WithStrengthMeter: Story = {
  args: {
    label: 'Create Password',
    placeholder: 'Enter a strong password',
    showStrength: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Password field with strength meter using the convenience pattern.',
      },
    },
  },
};

// Story for PasswordPro with variant 'default' and 'box'
export const VariantExamples: Story = {
  render: () => (
    <div className="space-y-6">
      <PasswordPro label="Default Variant" placeholder="Default variant" variant='box' showStrength/>
      <PasswordPro label="Plain Variant" placeholder="Plain variant" variant='plain' showStrength/>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "PasswordPro with variant='box' and variant='plain'.",
      },
    },
  },
};

// Convenience pattern with error
export const WithError: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    error: 'Password must be at least 8 characters',
    showStrength: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Custom styled password input with pill shape and filled variant.',
      },
    },
  },
};



// Integration with forms
export const FormIntegration: Story = {
  render: () => {
    const [formData, setFormData] = useState({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log('Form submitted:', formData);
    };
    
    return (
      <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
        <Field>
          <FieldLabel>Current Password</FieldLabel>
          <PasswordProInput 
            value={formData.currentPassword} 
            onChange={(e) => setFormData(prev => ({ ...prev, currentPassword: e.target.value }))}
            placeholder="Enter current password"
          />
        </Field>
        
        <Field>
          <FieldLabel>New Password</FieldLabel>
          <PasswordProInput 
            value={formData.newPassword} 
            onChange={(e) => setFormData(prev => ({ ...prev, newPassword: e.target.value }))}
            placeholder="Enter new password"
          />
          <div className="mt-2 space-y-2">
            <PasswordProStrength value={formData.newPassword} />
            <PasswordProRequirements value={formData.newPassword} />
          </div>
          <FieldDescription>Choose a strong password with at least 12 characters.</FieldDescription>
        </Field>
        
        <Field>
          <FieldLabel>Confirm New Password</FieldLabel>
          <PasswordProInput 
            value={formData.confirmPassword} 
            onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
            placeholder="Confirm new password"
          />
        </Field>
        
        <Button type="submit" className="w-full">
          Change Password
        </Button>
      </form>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Complete form integration example showing how to use PasswordPro compositional components in real-world forms.',
      },
    },
  },
};

// Size variants
export const SizeVariants: Story = {
  render: () => (
    <div className="space-y-6">
      <PasswordPro label="Small" placeholder="Small password input" size="sm" showStrength />
      <PasswordPro label="Medium (Default)" placeholder="Medium password input" size="md" showStrength />
      <PasswordPro label="Large" placeholder="Large password input" size="lg" showStrength />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different size variants available for the password input.',
      },
    },
  },
};

// Composite pattern - basic
export const CompositeBasic: Story = {
  render: () => {
    const [password, setPassword] = useState('');
    
    return (
      <Field>
        <FieldLabel>Password</FieldLabel>
        <PasswordProInput 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password" 
        />
        <FieldDescription>Use at least 12 characters with mixed case letters, numbers and symbols.</FieldDescription>
      </Field>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic composite pattern using PasswordProInput with Field components for better form integration.',
      },
    },
  },
};

// Composite pattern with strength meter
export const CompositeWithStrength: Story = {
  render: () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState<string[]>([]);
    
    const validatePasswords = () => {
      const newErrors: string[] = [];
      
      if (password.length < 12) {
        newErrors.push('Password must be at least 12 characters');
      }
      
      if (password && confirmPassword && password !== confirmPassword) {
        newErrors.push('Passwords do not match');
      }
      
      setErrors(newErrors);
    };
    
    React.useEffect(() => {
      if (password || confirmPassword) {
        validatePasswords();
      }
    }, [password, confirmPassword]);
    
    return (
      <div className="space-y-6">
        <Field>
          <FieldLabel>Create Password</FieldLabel>
          <PasswordProInput 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter a strong password"
            error={errors.length > 0}
          />
          {password && (
            <div className="mt-2 space-y-2">
              <PasswordProStrength value={password} />
              <PasswordProRequirements value={password} />
            </div>
          )}
          <FieldDescription>Password must be at least 12 characters with mixed case, numbers, and symbols.</FieldDescription>
        </Field>
        
        <Field>
          <FieldLabel>Confirm Password</FieldLabel>
          <PasswordProInput 
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
            error={errors.some(e => e.includes('match'))}
          />
        </Field>
        
        {errors.length > 0 && (
          <FieldError>
            <ul className="list-disc list-inside space-y-1">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </FieldError>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Advanced composite pattern with password strength meter, requirements validation, and password confirmation.',
      },
    },
  },
};

// Composite pattern - customized
export const CompositeCustomized: Story = {
  render: () => {
    const [password, setPassword] = useState('');
    
    return (
      <Field>
        <FieldLabel>Secure Password</FieldLabel>
        <PasswordProInput 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          size="lg"
          filled
          pill
        />
        {password && (
          <div className="mt-2">
            <PasswordProStrength value={password} />
          </div>
        )}
        <FieldDescription>Custom styled password input with pill shape and filled variant.</FieldDescription>
      </Field>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Custom styled password input demonstrating size, filled, and pill variants with strength meter.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <PasswordPro label="Small" placeholder="Small password field" size="sm" />
      <PasswordPro label="Medium" placeholder="Medium password field" size="md" />
      <PasswordPro label="Large" placeholder="Large password field" size="lg" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes with consistent password functionality.',
      },
    },
  },
};

// Composite - Only strength meter
export const StrengthMeterOnly: Story = {
  render: () => {
    const [password, setPassword] = useState('');
    
    return (
      <div className="space-y-4">
        <Field>
          <FieldLabel>Password</FieldLabel>
          <PasswordProInput 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type to see strength"
          />
        </Field>
        
        {password && (
          <div className="space-y-2">
            <PasswordProStrength value={password} />
          </div>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Using only the PasswordProStrength component to show password strength bars.',
      },
    },
  },
};

// Composite - Only requirements
export const RequirementsOnly: Story = {
  render: () => {
    const [password, setPassword] = useState('');
    
    return (
      <div className="space-y-4">
        <Field>
          <FieldLabel>Password</FieldLabel>
          <PasswordProInput 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type to see requirements"
          />
        </Field>
        
        <PasswordProRequirements value={password} />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Using only the PasswordProRequirements component to show validation requirements.',
      },
    },
  },
};
