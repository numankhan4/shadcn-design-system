import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { 
  PasswordPro, 
  PasswordProGroup, 
  PasswordProInput, 
  PasswordProToggle, 
  PasswordProStrength 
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
        component: 'Enhanced password input with composite pattern supporting visibility toggle, strength meter, and flexible layout composition. Provides both convenience and compositional usage patterns.',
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
          <PasswordProGroup 
            value={formData.currentPassword} 
            onChange={(value) => setFormData(prev => ({ ...prev, currentPassword: value }))}
          >
            <PasswordProInput placeholder="Enter current password" />
            <PasswordProToggle />
          </PasswordProGroup>
        </Field>
        
        <Field>
          <FieldLabel>New Password</FieldLabel>
          <PasswordProGroup 
            value={formData.newPassword} 
            onChange={(value) => setFormData(prev => ({ ...prev, newPassword: value }))}
          >
            <PasswordProInput placeholder="Enter new password" />
            <PasswordProToggle />
            <div className="mt-2">
              <PasswordProStrength />
            </div>
          </PasswordProGroup>
          <FieldDescription>Choose a strong password with at least 8 characters.</FieldDescription>
        </Field>
        
        <Field>
          <FieldLabel>Confirm New Password</FieldLabel>
          <PasswordProGroup 
            value={formData.confirmPassword} 
            onChange={(value) => setFormData(prev => ({ ...prev, confirmPassword: value }))}
          >
            <PasswordProInput placeholder="Confirm new password" />
            <PasswordProToggle />
          </PasswordProGroup>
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
        story: 'Complete form integration example showing how to use PasswordPro in real-world forms.',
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
        <PasswordProGroup value={password} onChange={setPassword}>
          <PasswordProInput placeholder="Enter your password" />
          <PasswordProToggle />
        </PasswordProGroup>
        <FieldDescription>Use at least 8 characters with mixed case letters, numbers and symbols.</FieldDescription>
      </Field>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic composite pattern with Field components for better form integration.',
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
      
      if (password.length < 8) {
        newErrors.push('Password must be at least 8 characters');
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
          <PasswordProGroup value={password} onChange={setPassword}>
            <PasswordProInput 
              placeholder="Enter a strong password"
              className={errors.length > 0 ? 'border-destructive' : ''}
            />
            <PasswordProToggle />
          </PasswordProGroup>
          <PasswordProGroup value={password} onChange={setPassword}>
            <PasswordProStrength />
          </PasswordProGroup>
          <FieldDescription>Password must be at least 8 characters with mixed case, numbers, and symbols.</FieldDescription>
        </Field>
        
        <Field>
          <FieldLabel>Confirm Password</FieldLabel>
          <PasswordProGroup value={confirmPassword} onChange={setConfirmPassword}>
            <PasswordProInput 
              placeholder="Confirm your password"
              className={errors.some(e => e.includes('match')) ? 'border-destructive' : ''}
            />
            <PasswordProToggle />
          </PasswordProGroup>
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
        story: 'Advanced composite pattern with password confirmation and validation.',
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
        <PasswordProGroup value={password} onChange={setPassword}>
          <PasswordProInput 
            placeholder="Enter password"
            size="lg"
            filled
            pill
            className="pr-12"
          />
          <PasswordProToggle className="right-2" />
        </PasswordProGroup>
        <div className="mt-2">
          <PasswordProGroup value={password} onChange={setPassword}>
            <PasswordProStrength showChecks={false} />
          </PasswordProGroup>
        </div>
        <FieldDescription>Custom styled password input with pill shape and filled variant.</FieldDescription>
      </Field>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display combined with strength meter.',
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
