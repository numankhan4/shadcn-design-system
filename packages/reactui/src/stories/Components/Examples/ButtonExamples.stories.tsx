import type { Meta, StoryObj } from '@storybook/react-vite'
import { AsyncButton, ExtendedButton, LoadingButton } from '../../../components/extended'
import { Button } from '../../../components/ui/Button'

const meta: Meta = {
  title: 'Components/Examples/Button Examples',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Side-by-side comparison of all button types to help choose the right component for your use case.'
      }
    }
  },
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

export const ComponentComparison: Story = {
  render: () => (
    <div className="space-y-8 max-w-4xl">
      <h2 className="text-2xl font-bold">Button Component Architecture</h2>
      
      {/* Base Button */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold border-b pb-2">
          🏗️ Base Button (shadcn/ui)
        </h3>
        <p className="text-sm text-gray-600">
          Pure shadcn/ui component. Keep unchanged for easy CLI updates.
        </p>
        <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="text-xs text-gray-500 font-mono">
          import {'{ Button }'} from '@c4/reactui'
        </div>
      </div>

      {/* Extended Button */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold border-b pb-2">
          🔧 Extended Button
        </h3>
        <p className="text-sm text-gray-600">
          Enhanced with loading states, icons, and success feedback.
        </p>
        <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
          <ExtendedButton loading>Loading</ExtendedButton>
          <ExtendedButton success>Success!</ExtendedButton>
          <ExtendedButton icon={<span>🚀</span>}>With Icon</ExtendedButton>
          <ExtendedButton loading loadingText="Processing...">Custom Text</ExtendedButton>
        </div>
        <div className="text-xs text-gray-500 font-mono">
          import {'{ ExtendedButton }'} from '@c4/reactui'
        </div>
      </div>

      {/* Loading Button */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold border-b pb-2">
          ⚡ Loading Button
        </h3>
        <p className="text-sm text-gray-600">
          Auto-manages loading state based on async onClick promises.
        </p>
        <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
          <LoadingButton 
            onClick={async () => await new Promise(r => setTimeout(r, 2000))}
            loadingText="Saving..."
          >
            Save Data
          </LoadingButton>
          <LoadingButton 
            onClick={async () => await new Promise(r => setTimeout(r, 1500))}
            variant="secondary"
          >
            Quick Action
          </LoadingButton>
        </div>
        <div className="text-xs text-gray-500 font-mono">
          import {'{ LoadingButton }'} from '@c4/reactui'
        </div>
      </div>

      {/* Async Button */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold border-b pb-2">
          🎯 Async Button
        </h3>
        <p className="text-sm text-gray-600">
          Advanced async handling with success/error states, timeouts, and callbacks.
        </p>
        <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
          <AsyncButton
            onAsyncClick={async () => await new Promise(r => setTimeout(r, 1500))}
            successText="Completed!"
          >
            Success Flow
          </AsyncButton>
          <AsyncButton
            onAsyncClick={async () => { throw new Error('Oops!') }}
            errorText="Failed!"
            variant="destructive"
          >
            Error Flow
          </AsyncButton>
        </div>
        <div className="text-xs text-gray-500 font-mono">
          import {'{ AsyncButton }'} from '@c4/reactui'
        </div>
      </div>

      {/* Decision Guide */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold border-b pb-2">
          🤔 When to Use Which?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold text-green-700">✅ Use Button when:</h4>
            <ul className="text-sm text-gray-600 mt-2 space-y-1">
              <li>• Simple click actions</li>
              <li>• Navigation buttons</li>
              <li>• No async operations</li>
              <li>• Following shadcn patterns</li>
            </ul>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold text-blue-700">🔧 Use ExtendedButton when:</h4>
            <ul className="text-sm text-gray-600 mt-2 space-y-1">
              <li>• Need loading states</li>
              <li>• Want success feedback</li>
              <li>• Adding icons to buttons</li>
              <li>• Fine-grained control</li>
            </ul>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold text-orange-700">⚡ Use LoadingButton when:</h4>
            <ul className="text-sm text-gray-600 mt-2 space-y-1">
              <li>• Simple async operations</li>
              <li>• Auto loading management</li>
              <li>• Promise-based actions</li>
              <li>• Form submissions</li>
            </ul>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold text-purple-700">🎯 Use AsyncButton when:</h4>
            <ul className="text-sm text-gray-600 mt-2 space-y-1">
              <li>• Complex async flows</li>
              <li>• Need error handling</li>
              <li>• Timeout requirements</li>
              <li>• Success/error callbacks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  ),
  name: '📊 Component Comparison'
}

export const UsagePatterns: Story = {
  render: () => (
    <div className="space-y-8 max-w-4xl">
      <h2 className="text-2xl font-bold">Common Usage Patterns</h2>
      
      <div className="space-y-6">
        <div className="p-6 border rounded-lg">
          <h3 className="font-semibold mb-4">🏪 E-commerce Cart</h3>
          <div className="flex gap-2 mb-4">
            <LoadingButton 
              onClick={async () => await new Promise(r => setTimeout(r, 1000))}
              loadingText="Adding..."
              variant="outline"
            >
              Add to Cart
            </LoadingButton>
            <AsyncButton
              onAsyncClick={async () => await new Promise(r => setTimeout(r, 2000))}
              successText="Order placed!"
              variant="default"
            >
              Buy Now
            </AsyncButton>
          </div>
          <p className="text-sm text-gray-600">
            LoadingButton for cart actions, AsyncButton for checkout with success feedback
          </p>
        </div>

        <div className="p-6 border rounded-lg">
          <h3 className="font-semibold mb-4">📝 Form Submission</h3>
          <div className="flex gap-2 mb-4">
            <Button variant="ghost">Cancel</Button>
            <Button variant="outline">Save Draft</Button>
            <AsyncButton
              onAsyncClick={async () => await new Promise(r => setTimeout(r, 1500))}
              successText="Saved!"
              errorText="Save failed"
            >
              Submit Form
            </AsyncButton>
          </div>
          <p className="text-sm text-gray-600">
            Mixed approach: Regular buttons for simple actions, AsyncButton for form submission
          </p>
        </div>

        <div className="p-6 border rounded-lg">
          <h3 className="font-semibold mb-4">🔄 Data Operations</h3>
          <div className="flex gap-2 mb-4">
            <LoadingButton 
              onClick={async () => await new Promise(r => setTimeout(r, 800))}
              loadingText="Refreshing..."
              variant="outline"
            >
              Refresh Data
            </LoadingButton>
            <AsyncButton
              onAsyncClick={async () => { throw new Error('Export failed') }}
              errorText="Export failed!"
              timeout={5000}
            >
              Export CSV
            </AsyncButton>
            <ExtendedButton 
              loading={false}
              icon={<span>⬇️</span>}
              variant="secondary"
            >
              Download
            </ExtendedButton>
          </div>
          <p className="text-sm text-gray-600">
            Different button types for different operation complexities
          </p>
        </div>
      </div>
    </div>
  ),
  name: '🎨 Usage Patterns'
}
