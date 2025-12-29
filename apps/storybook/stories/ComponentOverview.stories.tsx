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
  summary: {
    ui: number;
    variants: number;
    custom: number;
    totalComponents: number;
    hooks: number;
  };
  components: {
    ui: string[];
    variants: string[];
    custom: string[];
  };
  hooks: string[];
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
    
    // Defensive checks for data
    if (!stats || !stats.summary) {
      return (
        <div className="p-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h3 className="font-semibold text-red-800">Error loading component stats</h3>
            <p className="text-red-700 text-sm mt-2">component-stats.json data is not available</p>
            <pre className="bg-red-100 p-2 rounded mt-2 text-xs overflow-auto">
              {JSON.stringify(stats, null, 2)}
            </pre>
          </div>
        </div>
      );
    }

    const { summary, components, hooks } = stats;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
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
                count={summary.ui}
                label="UI Components"
                description="shadcn default components"
                bgColor="bg-blue-50"
                textColor="text-blue-600"
              />
              <StatCard
                count={summary.variants}
                label="Variant Components"
                description="Extended from shadcn"
                bgColor="bg-emerald-50"
                textColor="text-emerald-600"
              />
              <StatCard
                count={summary.custom}
                label="Custom Components"
                description="Built from scratch"
                bgColor="bg-purple-50"
                textColor="text-purple-600"
              />
              <StatCard
                count={summary.hooks}
                label="Custom Hooks"
                description="Reusable React hooks"
                bgColor="bg-amber-50"
                textColor="text-amber-600"
              />
              <StatCard
                count={summary.totalComponents}
                label="Total Components"
                description="All UI + Variants + Custom"
                bgColor="bg-indigo-50"
                textColor="text-indigo-600"
              />
            </div>
          </div>

          {/* Component Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
            {/* UI Components */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🎨 UI Components</h3>
              <p className="text-gray-700 mb-4">
                <span className="font-semibold text-blue-600">{summary.ui} components</span> - shadcn default components
              </p>
              <div className="space-y-2 text-sm text-gray-700 max-h-64 overflow-y-auto">
                {components.ui.slice(0, 10).map((comp, idx) => (
                  <div key={idx}>• {comp}</div>
                ))}
                {components.ui.length > 10 && (
                  <div className="text-xs text-gray-500 font-semibold mt-2 pt-2 border-t">
                    + {components.ui.length - 10} more components
                  </div>
                )}
              </div>
            </div>

            {/* Variant Components */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">✨ Variant Components</h3>
              <p className="text-gray-700 mb-4">
                <span className="font-semibold text-emerald-600">{summary.variants} components</span> - Extended from shadcn
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                {components.variants.map((comp, idx) => (
                  <div key={idx}>
                    <span className="font-semibold capitalize">{idx + 1}.</span> {comp}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4 pt-4 border-t">
                Available as CLI-based component variants or installable packages
              </p>
            </div>

            {/* Custom Components */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🚀 Custom Components</h3>
              <p className="text-gray-700 mb-4">
                <span className="font-semibold text-purple-600">{summary.custom} components</span> - Built from scratch
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                {components.custom.map((comp, idx) => (
                  <div key={idx}>
                    <span className="font-semibold capitalize">{idx + 1}.</span> {comp}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4 pt-4 border-t">
                Part of the i2c design system using tailwind & shadcn principles
              </p>
            </div>
          </div>

          {/* Custom Hooks */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🪝 Custom Hooks</h3>
            <p className="text-gray-700 mb-6">
              <span className="font-semibold text-amber-600">{summary.hooks} hooks</span> - Reusable React hooks for common patterns
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {hooks.map((hook, idx) => (
                <div key={idx} className="p-4 bg-amber-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">{hook}</h4>
                  <p className="text-xs text-gray-600">Utility hook</p>
                </div>
              ))}
            </div>
          </div>

          {/* Component Details Table */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">📋 Component Inventory</h3>
            
            {/* UI Components Table */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-blue-600 mb-4">UI Components ({summary.ui})</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-300 bg-blue-50">
                      <th className="px-4 py-2 text-left font-semibold text-gray-900 w-12">#</th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-900">Component Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {components.ui.map((comp, idx) => (
                      <tr key={idx} className={`border-b border-gray-200 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                        <td className="px-4 py-2 text-gray-600 font-medium">{idx + 1}</td>
                        <td className="px-4 py-2 text-gray-900">{comp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Variant Components Table */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-emerald-600 mb-4">Variant Components ({summary.variants})</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-300 bg-emerald-50">
                      <th className="px-4 py-2 text-left font-semibold text-gray-900 w-12">#</th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-900">Component Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {components.variants.map((comp, idx) => (
                      <tr key={idx} className={`border-b border-gray-200 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                        <td className="px-4 py-2 text-gray-600 font-medium">{idx + 1}</td>
                        <td className="px-4 py-2 text-gray-900">{comp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Custom Components Table */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-purple-600 mb-4">Custom Components ({summary.custom})</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-300 bg-purple-50">
                      <th className="px-4 py-2 text-left font-semibold text-gray-900 w-12">#</th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-900">Component Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {components.custom.map((comp, idx) => (
                      <tr key={idx} className={`border-b border-gray-200 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                        <td className="px-4 py-2 text-gray-600 font-medium">{idx + 1}</td>
                        <td className="px-4 py-2 text-gray-900">{comp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Usage Section */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Usage</h3>
            <p className="text-gray-700 mb-6">All components are available for import from the main package:</p>
            <div className="bg-gray-900 rounded-lg p-6 text-gray-100 font-mono text-sm overflow-x-auto">
              <pre>{`// UI components (shadcn default)
import { Button, Input, Dialog, Card } from '@c4/reactui';

// Variant components (extended from shadcn)
import { AvatarEX, BadgeEX, InputEX } from '@c4/reactui';

// Custom components (built from scratch)
import { MultiStep, PhoneInput, ColorPicker, Signature } from '@c4/reactui';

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
