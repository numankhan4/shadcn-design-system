import type { Meta, StoryObj } from '@storybook/react';
import { PasswordStrengthMeter } from '../../../components/extended/strength-meter';
import { useState } from 'react';
import { Button } from '../../../components/ui/Button';

const meta: Meta<typeof PasswordStrengthMeter> = {
  title: 'Components/Extended/Password Strength Meter',
  component: PasswordStrengthMeter,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A customizable password strength meter component that provides real-time visual feedback on password security.'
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
    showText: {
      control: { type: 'boolean' },
      description: 'Whether to show the strength text label'
    },
    showRequirements: {
      control: { type: 'boolean' },
      description: 'Whether to show the password requirements list'
    },
    showPasswordToggle: {
      control: { type: 'boolean' },
      description: 'Whether to show the password visibility toggle'
    },
    segments: {
      control: { type: 'number' },
      description: 'Number of segments in the strength meter'
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text for the password input'
    },
    meterClassName: {
      control: { type: 'text' },
      description: "Additional class names for the meter element"
    },
    inputClassName: {
      control: { type: 'text' },
      description: "Additional class names for the input element"
    },
    enableAutoGenerate: {
      control: { type: 'boolean' },
      description: "Whether to enable auto password generation feature"
    },
    autoGenerateLength: {
      control: { type: 'number' },
      description: 'Length of the auto-generated password'
    }
  },
  args: {
    showText: true,
    value: "",
    showRequirements: true,
    segments: 4,
    strengthThresholds: {
      empty: 0,
      weak: 1,
      fair: 40,
      good: 70,
      strong: 90
    },
    showPasswordToggle: true,
    placeholder: "Enter password",
    autoGenerateLength: 8,
    enableAutoGenerate: false,
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <PasswordStrengthMeter
      placeholder="Type your password"
      className="max-w-md"
      {...args}
    />
  )
};

export const EnableAutoGenerate: Story = {
  render: (args) => (
    <PasswordStrengthMeter
      placeholder="Type your password"
      className="max-w-md"
      enableAutoGenerate
    />
  )
};

export const FormIntegration: Story = {
  render: (args) => {
    const [password, setPassword] = useState<string>("")
    const [isValid, setIsValid] = useState<boolean>(false)

    const handlePasswordChange = (newPassword:string) => {
      setPassword(newPassword)
      setIsValid(newPassword.length >= 8 && /[A-Z]/.test(newPassword))
    }
    const handleSubmit = () => {
      if (isValid) {
        alert('Form submitted with password:'+ password)
      }
    }
    return (
      <div className="space-y-4">
        <PasswordStrengthMeter
          placeholder="Enter password for registration"
          value={password}
          onValueChange={handlePasswordChange}
          enableAutoGenerate={true}
          className="max-w-md"
        />
        <Button
          onClick={handleSubmit}
          disabled={!isValid}
          className="w-full max-w-md"
        >
          Create Account
        </Button>
        {password && (
          <p className="text-sm text-muted-foreground max-w-md">
            Password {isValid ? 'meets' : 'does not meet'} requirements
          </p>
        )}
      </div>
    )
  }
};