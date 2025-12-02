import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { PasswordPro, PasswordProInput, PasswordProStrength, PasswordProRequirements } from './../../../../components/variants/input/password-pro';
import { Field, FieldLabel, FieldDescription, FieldError } from './../../../../components/ui/field';
import { Button } from './../../../../components/ui/Button';

const meta: Meta<typeof PasswordPro> = {
  title: 'Variants/Password Pro',
  component: PasswordPro,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Enhanced password input with composite pattern supporting visibility toggle, strength meter, and requirements validation. Provides both convenience and compositional usage patterns.'
      }
    },
    visualTest: {
      disable: false,
      viewport: {
        width: 400,
        height: 600,
      },
      threshold: 0.01,
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', defaultValue: 'Password' },
    placeholder: { control: 'text', defaultValue: 'Enter your password' },
    variant: { control: 'select', options: ['box', 'plain'], defaultValue: 'box' },
    showStrength: { control: 'boolean', defaultValue: false },
    size: { control: 'select', options: ['sm', 'md', 'lg'], defaultValue: 'md' },
    // Remove unwanted controls explicitly
    pill: { table: { disable: true } },
    filled: { table: { disable: true } },
    defaultValue: { table: { disable: true } },
    error: { table: { disable: true } },
    className: { table: { disable: true } },
    id: { table: { disable: true } },
  },
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    variant: 'box',
    showStrength: true,
    size: 'md',
  }
};

export default meta;
type Story = StoryObj<typeof PasswordPro>;

const PasswordProDefaultComponent = (args: any) => (
  <div className="w-full max-w-md mx-auto">
    <PasswordPro {...args} />
  </div>
);

export const Default: Story = {
  render: (args) => <PasswordProDefaultComponent {...args} />,
  tags: ['core'],
  parameters: {
    docs: {
      description: {
        story: 'Default PasswordPro with all controls and docs. Use controls to change props.',
      },
      source: {
        code: `import { PasswordPro } from '../../../../components/variants/input/password-pro';

export default function PasswordProDemo() {
  return (
    <PasswordPro label="Password" placeholder="Enter your password" showStrength />
  );
}`,
      },
      stories: [
        'Default',
        'WithStrengthMeter',
        'WithError',
        'FormIntegration',
        'SizeVariants',
        'CompositeBasic',
        'CompositeWithStrength',
        'CompositeCustomized',
        'StrengthMeterOnly',
        'RequirementsOnly'
      ]
    },
  },
};

export const PlainVariant: Story = {
  render: (args) => <PasswordProDefaultComponent {...args} variant="plain" />,
  args: { variant: 'plain', label: 'Plain Variant', placeholder: 'Plain variant', showStrength: true },
  tags: ['edge-cases'],
  parameters: {
    docs: {
      description: {
        story: 'PasswordPro with variant="plain" for minimal layout.',
      },
      source: {
        code: `import { PasswordPro } from '../../../../components/variants/input/password-pro';

export default function PasswordProPlain() {
  return (
    <PasswordPro label="Plain Variant" placeholder="Plain variant" variant="plain" showStrength />
  );
}`,
      },
      stories: [
        'Default',
        'PlainVariant',
        'WithStrengthMeter',
        'WithError',
        'FormIntegration',
        'SizeVariants',
        'CompositeBasic',
        'CompositeWithStrength',
        'CompositeCustomized',
        'StrengthMeterOnly',
        'RequirementsOnly'
      ]
    },
  },
};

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
