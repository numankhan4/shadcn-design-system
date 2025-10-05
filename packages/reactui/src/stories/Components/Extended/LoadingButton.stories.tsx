import type { Meta, StoryObj } from '@storybook/react-vite'
import { LoadingButton } from '../../../components/extended/LoadingButton';

const meta: Meta<typeof LoadingButton> = {
  title: 'Components/Extended/LoadingButton',
  component: LoadingButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Specialized button for async operations with automatic loading state management based on Promise resolution.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    loading: {
      control: { type: 'boolean' }
    },
    autoLoading: {
      control: { type: 'boolean' }
    },
    loadingText: {
      control: { type: 'text' }
    }
  },
  args: {
    children: 'Click Me',
    autoLoading: true
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onClick: async () => {
      await new Promise(resolve => setTimeout(resolve, 2000))
      console.log('Action completed!')
    },
    children: 'Async Action'
  }
}

export const CustomLoadingText: Story = {
  args: {
    onClick: async () => {
      await new Promise(resolve => setTimeout(resolve, 2000))
    },
    loadingText: 'Processing your request...',
    children: 'Submit Form'
  }
}

export const ManualLoading: Story = {
  args: {
    loading: true,
    autoLoading: false,
    loadingText: 'Manual Loading...',
    children: 'Manual Control'
  }
}

export const NoAutoLoading: Story = {
  args: {
    onClick: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
    },
    autoLoading: false,
    children: 'No Auto Loading'
  }
}

// Interactive examples
export const InteractiveDemo: Story = {
  render: () => {
    const simulateApiCall = (delay: number, shouldFail = false): Promise<void> => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (shouldFail) {
            reject(new Error('Simulated API Error'))
          } else {
            resolve()
          }
        }, delay)
      })
    }

    return (
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">Try These Actions</h3>
        <div className="flex flex-wrap gap-2">
          <LoadingButton 
            onClick={() => simulateApiCall(2000)}
            loadingText="Saving..."
          >
            Save Data
          </LoadingButton>
          
          <LoadingButton 
            onClick={() => simulateApiCall(3000)}
            loadingText="Uploading..."
            variant="secondary"
          >
            Upload File
          </LoadingButton>
          
          <LoadingButton 
            onClick={() => simulateApiCall(1500)}
            loadingText="Deleting..."
            variant="destructive"
          >
            Delete Item
          </LoadingButton>
          
          <LoadingButton 
            onClick={() => simulateApiCall(2500, true)}
            loadingText="Processing..."
            variant="outline"
          >
            Test Error
          </LoadingButton>
        </div>
        <p className="text-sm text-gray-600">
          Click any button to see automatic loading states in action!
        </p>
      </div>
    )
  },
  name: '🚀 Interactive Demo'
}