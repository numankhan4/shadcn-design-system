import type { Meta, StoryObj } from '@storybook/react-vite'
import { AsyncButton } from '../../../components/extended/AsyncButton'

const meta: Meta<typeof AsyncButton> = {
  title: 'Components/Extended/AsyncButton',
  component: AsyncButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Advanced button for complex async operations with success states, error handling, timeout management, and automatic state transitions.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    successDuration: {
      control: { type: 'number' }
    },
    errorDuration: {
      control: { type: 'number' }
    },
    timeout: {
      control: { type: 'number' }
    }
  },
  args: {
    children: 'Async Button',
    successDuration: 2000,
    errorDuration: 3000,
    timeout: 30000
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onAsyncClick: async () => {
      await new Promise(resolve => setTimeout(resolve, 2000))
    },
    children: 'Save Changes'
  }
}

export const WithSuccess: Story = {
  args: {
    onAsyncClick: async () => {
      await new Promise(resolve => setTimeout(resolve, 1500))
    },
    successText: 'Saved Successfully!',
    children: 'Save Document'
  }
}

export const WithError: Story = {
  args: {
    onAsyncClick: async () => {
      await new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Network error')), 1000)
      )
    },
    errorText: 'Save Failed!',
    children: 'Save (Will Fail)'
  }
}

export const CustomDurations: Story = {
  args: {
    onAsyncClick: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
    },
    successText: 'Quick success!',
    successDuration: 1000,
    errorDuration: 5000,
    children: 'Quick Success'
  }
}

export const WithTimeout: Story = {
  args: {
    onAsyncClick: async () => {
      await new Promise(resolve => setTimeout(resolve, 4000))
    },
    timeout: 3000,
    errorText: 'Request timed out!',
    children: 'Timeout Test'
  }
}

// Comprehensive interactive demo
export const InteractiveDemo: Story = {
  render: () => {
    const scenarios = [
      {
        label: 'Success Flow',
        action: (): Promise<void> => new Promise(resolve => setTimeout(() => resolve(), 2000)),
        successText: 'Operation completed!',
        variant: 'default' as const
      },
      {
        label: 'Quick Success',
        action: (): Promise<void> => new Promise(resolve => setTimeout(() => resolve(), 500)),
        successText: 'Done!',
        successDuration: 1000,
        variant: 'secondary' as const
      },
      {
        label: 'Network Error',
        action: (): Promise<void> => new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Connection failed')), 1000)
        ),
        errorText: 'Network Error!',
        variant: 'outline' as const
      },
      {
        label: 'Timeout Test',
        action: (): Promise<void> => new Promise(resolve => setTimeout(() => resolve(), 4000)),
        timeout: 2000,
        errorText: 'Timed out!',
        variant: 'destructive' as const
      },
      {
        label: 'Validation Error', 
        action: (): Promise<void> => new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Invalid data provided')), 800)
        ),
        errorText: 'Validation failed!',
        errorDuration: 4000,
        variant: 'ghost' as const
      }
    ]

    return (
      <div className="flex flex-col gap-6">
        <h3 className="text-lg font-semibold">Async Button Scenarios</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scenarios.map((scenario, index) => (
            <div key={index} className="flex flex-col gap-2 p-4 border rounded-lg">
              <h4 className="font-medium">{scenario.label}</h4>
              <AsyncButton
                onAsyncClick={scenario.action}
                successText={scenario.successText || 'Success!'}
                errorText={scenario.errorText || 'Error occurred!'}
                successDuration={scenario.successDuration}
                errorDuration={scenario.errorDuration}
                timeout={scenario.timeout}
                variant={scenario.variant}
                onSuccess={() => console.log(`${scenario.label} succeeded`)}
                onError={(error) => console.log(`${scenario.label} failed:`, error)}
              >
                {scenario.label}
              </AsyncButton>
            </div>
          ))}
        </div>
        
        <div className="text-sm text-gray-600 space-y-1">
          <p>• Success Flow: Shows loading → success → auto-reset</p>
          <p>• Quick Success: Faster success state with shorter duration</p>
          <p>• Network Error: Simulates API failure with error state</p>
          <p>• Timeout Test: Operation exceeds timeout limit</p>
          <p>• Validation Error: Custom error with extended display time</p>
        </div>
      </div>
    )
  },
  name: '🎯 Advanced Demo'
}