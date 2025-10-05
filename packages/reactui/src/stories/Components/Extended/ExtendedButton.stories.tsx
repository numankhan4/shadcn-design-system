import type { Meta, StoryObj } from '@storybook/react-vite'
import { ExtendedButton } from '../../../components/extended/ExtendedButton';

const meta: Meta<typeof ExtendedButton> = {
  title: 'Components/Extended/ExtendedButton',
  component: ExtendedButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Enhanced Button component with loading states, success states, and icon support. Built on top of the base Button component.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link']
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon']
    },
    loading: {
      control: { type: 'boolean' }
    },
    success: {
      control: { type: 'boolean' }
    },
    loadingIconPosition: {
      control: { type: 'select' },
      options: ['left', 'right']
    },
    iconPosition: {
      control: { type: 'select' },
      options: ['left', 'right']
    }
  },
  args: {
    children: 'Extended Button'
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Default Extended Button'
  }
}

export const Loading: Story = {
  args: {
    loading: true,
    children: 'Loading...'
  }
}

export const LoadingWithText: Story = {
  args: {
    loading: true,
    loadingText: 'Please wait...',
    children: 'Submit Form'
  }
}

export const LoadingRightIcon: Story = {
  args: {
    loading: true,
    loadingIconPosition: 'right',
    children: 'Processing'
  }
}

export const Success: Story = {
  args: {
    success: true,
    children: 'Success!'
  }
}

export const WithIcon: Story = {
  args: {
    icon: <span>🚀</span>,
    children: 'Launch'
  }
}

export const IconRight: Story = {
  args: {
    icon: <span>→</span>,
    iconPosition: 'right',
    children: 'Next Step'
  }
}

export const CustomLoadingIcon: Story = {
  args: {
    loading: true,
    loadingIcon: <span className="animate-pulse">⏳</span>,
    children: 'Custom Loading'
  }
}

export const CustomSuccessIcon: Story = {
  args: {
    success: true,
    successIcon: <span>🎉</span>,
    children: 'Party Time!'
  }
}

// Interactive demos
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold">Loading States</h3>
      <div className="flex flex-wrap gap-2">
        <ExtendedButton loading>Loading Default</ExtendedButton>
        <ExtendedButton loading loadingText="Processing...">Submit</ExtendedButton>
        <ExtendedButton loading loadingIconPosition="right">Right Loading</ExtendedButton>
        <ExtendedButton loading variant="secondary">Secondary Loading</ExtendedButton>
      </div>
      
      <h3 className="text-lg font-semibold">Success States</h3>
      <div className="flex flex-wrap gap-2">
        <ExtendedButton success>Success!</ExtendedButton>
        <ExtendedButton success variant="outline">Outline Success</ExtendedButton>
      </div>
      
      <h3 className="text-lg font-semibold">With Icons</h3>
      <div className="flex flex-wrap gap-2">
        <ExtendedButton icon={<span>🚀</span>}>Launch</ExtendedButton>
        <ExtendedButton icon={<span>💾</span>} iconPosition="right">Save</ExtendedButton>
        <ExtendedButton icon={<span>📧</span>} variant="outline">Email</ExtendedButton>
      </div>
    </div>
  ),
  name: '🎨 All States Demo'
}