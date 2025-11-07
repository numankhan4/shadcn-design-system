import type { Meta, StoryObj } from '@storybook/react';
import componentStats from './component-stats.json';

const meta = {
  title: 'Components/Overview',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

interface ComponentStats {
  basic: number;
  extended: number;
  custom: number;
  hooks: number;
  totalComponents: number;
  totalAll: number;
  generatedAt: string;
}

const StatCard = ({
  count,
  label,
  description,
  bgColor,
  textColor,
}: {
  count: number;
  label: string;
  description: string;
  bgColor: string;
  textColor: string;
}) => (
  <div className={`${bgColor} rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow`}>
    <div className={`text-4xl font-bold ${textColor} mb-2`}>{count}</div>
    <div className="text-lg font-semibold text-gray-800">{label}</div>
    <div className="text-sm text-gray-600 mt-2">{description}</div>
  </div>
);

export const Overview: Story = {
  render: () => {
    const stats = componentStats as ComponentStats;

    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Component Library Overview</h1>
            <p className="text-xl text-gray-700">
              Welcome to the <span className="font-semibold text-blue-600">i2c Design System</span> component library.
              This page provides an overview of all available components organized by category.
            </p>
          </div>

          {/* Component Statistics Cards */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Component Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <StatCard
                count={stats.basic}
                label="Basic Components"
                description="Core shadcn/ui components"
                bgColor="bg-blue-50"
                textColor="text-blue-600"
              />
              <StatCard
                count={stats.extended}
                label="Extended Components"
                description="Enhanced components with features"
                bgColor="bg-emerald-50"
                textColor="text-emerald-600"
              />
              <StatCard
                count={stats.custom}
                label="Custom Components"
                description="Complex custom-built components"
                bgColor="bg-purple-50"
                textColor="text-purple-600"
              />
              <StatCard
                count={stats.hooks}
                label="Custom Hooks"
                description="Reusable React hooks"
                bgColor="bg-amber-50"
                textColor="text-amber-600"
              />
              <StatCard
                count={stats.totalComponents}
                label="Total Components"
                description="All UI components (basic + extended + custom)"
                bgColor="bg-indigo-50"
                textColor="text-indigo-600"
              />
            </div>
          </div>

          {/* Component Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
            {/* Basic Components */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🎨 Basic Components</h3>
              <p className="text-gray-700 mb-4">
                <span className="font-semibold text-blue-600">{stats.basic} components</span> - Core building blocks from shadcn/ui
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <span className="font-semibold">Buttons & Controls:</span> Button, Toggle, Checkbox, Radio, Switch
                </li>
                <li>
                  <span className="font-semibold">Input Fields:</span> Input, Textarea, Select, Combobox
                </li>
                <li>
                  <span className="font-semibold">Navigation:</span> Pagination, Breadcrumb, Sidebar
                </li>
                <li>
                  <span className="font-semibold">Data Display:</span> Table, Card, Badge, Avatar
                </li>
                <li>
                  <span className="font-semibold">Feedback:</span> Alert, Toast, Progress, Spinner
                </li>
                <li>
                  <span className="font-semibold">Overlays:</span> Dialog, Drawer, Sheet, Popover
                </li>
                <li>
                  <span className="font-semibold">Layout:</span> Tabs, Accordion, Separator
                </li>
              </ul>
            </div>

            {/* Extended Components */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">✨ Extended Components</h3>
              <p className="text-gray-700 mb-4">
                <span className="font-semibold text-emerald-600">{stats.extended} components</span> - Enhanced with additional features
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <span className="font-semibold">AvatarEX</span> - Extended Avatar component</li>
                <li>• <span className="font-semibold">ButtonAsyncEX</span> - Async-aware button</li>
                <li>• <span className="font-semibold">FieldEX</span> - Enhanced form field wrapper</li>
                <li>• <span className="font-semibold">InputEX</span> - Extended input component</li>
                <li>• <span className="font-semibold">PaginationEX</span> - Extended pagination</li>
                <li>• <span className="font-semibold">RadioGroupEX</span> - Enhanced radio group</li>
                <li>• <span className="font-semibold">SelectEX</span> - Extended select component</li>
              </ul>
            </div>

            {/* Custom Components */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🚀 Custom Components</h3>
              <p className="text-gray-700 mb-4">
                <span className="font-semibold text-purple-600">{stats.custom} components</span> - Complex custom-built components
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  • <span className="font-semibold">Multi-Step</span> - Complete multi-step form component with:
                  <ul className="ml-4 mt-1 space-y-1 text-xs text-gray-600">
                    <li>• Multi-step context management</li>
                    <li>• Step routing integration</li>
                    <li>• Mobile stepper variant</li>
                  </ul>
                </li>
                <li>
                  • <span className="font-semibold">Phone Input</span> - International phone input component
                </li>
              </ul>
            </div>
          </div>

          {/* Custom Hooks */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🪝 Custom Hooks</h3>
            <p className="text-gray-700 mb-6">
              <span className="font-semibold text-amber-600">{stats.hooks} hooks</span> - Reusable React hooks for common patterns
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-amber-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">useFileUpload</h4>
                <p className="text-sm text-gray-700">Handle file uploads</p>
              </div>
              <div className="p-4 bg-amber-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">useMediaQuery</h4>
                <p className="text-sm text-gray-700">Responsive design queries</p>
              </div>
              <div className="p-4 bg-amber-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">useMobile</h4>
                <p className="text-sm text-gray-700">Mobile device detection</p>
              </div>
              <div className="p-4 bg-amber-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">useTheme</h4>
                <p className="text-sm text-gray-700">Theme management</p>
              </div>
            </div>
          </div>

          {/* Usage Section */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Usage</h3>
            <p className="text-gray-700 mb-6">All components are available for import from the main package:</p>
            <div className="bg-gray-900 rounded-lg p-6 text-gray-100 font-mono text-sm overflow-x-auto">
              <pre>{`// Basic components
import { Button, Input, Dialog } from '@c4/reactui';

// Extended components
import { ButtonAsyncEX, SelectEX, FieldEX } from '@c4/reactui';

// Custom components
import { MultiStep, PhoneInput } from '@c4/reactui';

// Hooks
import { useTheme, useMobile, useFileUpload } from '@c4/reactui';`}</pre>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 border-t border-gray-200 pt-6">
            <p>
              Last Updated: <span className="font-semibold">{new Date(stats.generatedAt).toLocaleDateString()}</span>
            </p>
            <p className="mt-2">Components and hooks are automatically counted and updated</p>
          </div>
        </div>
      </div>
    );
  },
};
