import type { Meta, StoryObj } from '@storybook/react-vite';
import componentStats from './component-stats.json';

const meta = {
  title: 'Components/Overview',
  parameters: {
    layout: 'centered',
    viewport: {
      defaultViewport: 'responsive',
    },

  },
  tags: ['autodocs'],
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
    <div className="text-lg font-semibold text-[var(--foreground)]">{label}</div>
    <div className="text-sm text-[var(--muted-foreground)] mt-2">{description}</div>
  </div>
);

// Helper function to group variant components
const groupVariantComponents = (variants: string[]) => {
  const groups: { [key: string]: string[] } = {};
  
  variants.forEach(variant => {
    // Convert camelCase to kebab-case first (e.g., colorPicker-pro -> color-picker-pro)
    const normalized = variant.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    
    // Remove suffixes like -field, -canvas, -root, -tabs, -toolbar, -upload, etc.
    const baseName = normalized
      .replace(/-field-pro|-canvas-pro|-root-pro|-tabs-pro|-toolbar-pro|-upload-pro/i, '-pro')
      .replace(/-field|-canvas|-root|-tabs|-toolbar|-upload/i, '');
    
    if (!groups[baseName]) {
      groups[baseName] = [];
    }
    groups[baseName].push(variant);
  });
  
  return groups;
};

// Helper function to format component name for display
const formatComponentName = (name: string) => {
  return name
    .replace(/-pro/i, ' Pro')
    .replace(/-/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const Overview: Story = {
  parameters: {
    layout: 'fullscreen'
  },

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
    
    // Group variant components
    const groupedVariants = groupVariantComponents(components.variants);
    const groupedVariantCount = Object.keys(groupedVariants).length;
    const adjustedTotalComponents = summary.ui + groupedVariantCount + summary.custom;

    return (
      <div className="min-h-screen bg-background from-slate-50 to-slate-100 py-8 py-[112px]">
        <div className="max-w-[1184px] w-full px-8 m-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-[var(--foreground)] mb-4">Component Library Overview</h1>
            <p className="text-xl text-[var(--muted-foreground)]">
              Welcome to the <span className="font-semibold text-[var(--info)]">i2c Design System</span> component library.
              This page provides an overview of all available components organized by category.
            </p>
          </div>

          {/* Component Statistics Cards */}
          <div className="mb-12">
            <h2 id="component-statistics" className="text-3xl font-bold text-[var(--foreground)] mb-8">Component Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <StatCard
                count={summary.ui}
                label="UI Components"
                description="shadcn default components"
                bgColor="bg-[var(--opacity-info-10)]"
                textColor="text-[var(--info)]"
              />
              <StatCard
                count={groupedVariantCount}
                label="Variant Components"
                description="Extended from shadcn"
                bgColor="bg-[var(--opacity-success-10)]"
                textColor="text-[var(--success)]"
              />
              <StatCard
                count={summary.custom}
                label="Custom Components"
                description="Built from scratch"
                bgColor="bg-[var(--opacity-secondary-10)]"
                textColor="text-[var(--secondary-foreground)]"
              />
              <StatCard
                count={summary.hooks}
                label="Custom Hooks"
                description="Reusable React hooks"
                bgColor="bg-[var(--opacity-warning-10)]"
                textColor="text-[var(--warning)]"
              />
              <StatCard
                count={adjustedTotalComponents}
                label="Total Components"
                description="All UI + Variants + Custom"
                bgColor="bg-[var(--opacity-primary-10)]"
                textColor="text-[var(--primary)]"
              />
            </div>
          </div>

          {/* Component Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
            {/* UI Components */}
            <div className="bg-background border rounded-lg shadow-md p-8">
              <h3 id="ui-components" className="text-2xl font-bold text-[var(--foreground)] mb-4">🎨 UI Components</h3>
              <p className="text-[var(--muted-foreground)] mb-4">
                <span className="font-semibold text-[var(--info)]">{summary.ui} components</span> - shadcn default components
              </p>
              <div className="space-y-2 text-sm text-[var(--muted-foreground)] max-h-64 overflow-y-auto">
                {components.ui.slice(0, 10).map((comp, idx) => (
                  <div key={idx}>• {comp}</div>
                ))}
                {components.ui.length > 10 && (
                  <div className="text-xs text-[var(--opacity-neutral-50)] font-semibold mt-2 pt-2 border-t">
                    + {components.ui.length - 10} more components
                  </div>
                )}
              </div>
            </div>

            {/* Variant Components */}
            <div className="bg-background border rounded-lg shadow-md p-8">
              <h3 id="variant-components" className="text-2xl font-bold text-[var(--foreground)] mb-4">✨ Variant Components</h3>
              <p className="text-[var(--muted-foreground)] mb-4">
                <span className="font-semibold text-[var(--success)]">{groupedVariantCount} components</span> - Extended from shadcn
              </p>
              <div className="space-y-3 text-sm text-[var(--muted-foreground)]">
                {Object.entries(groupedVariants).map(([baseName, subComponents], idx) => (
                  <div key={idx}>
                    <div className="font-semibold">
                      <span className="capitalize">{idx + 1}.</span> {formatComponentName(baseName)}
                    </div>
                    {subComponents.length > 1 && (
                      <div className="ml-4 text-xs text-[var(--muted-foreground)] mt-1">
                        {subComponents.map((sub, subIdx) => (
                          <div key={subIdx}>→ {sub}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-4 pt-4 border-t">
                Available as CLI-based component variants or installable packages
              </p>
            </div>

            {/* Custom Components */}
            <div className="bg-background border rounded-lg shadow-md p-8">
              <h3 id="custom-components" className="text-2xl font-bold text-[var(--foreground)] mb-4">🚀 Custom Components</h3>
              <p className="text-[var(--muted-foreground)] mb-4">
                <span className="font-semibold text-[var(--theme-purple)]">{summary.custom} components</span> - Built from scratch
              </p>
              <div className="space-y-2 text-sm text-[var(--muted-foreground)]">
                {components.custom.map((comp, idx) => (
                  <div key={idx}>
                    <span className="font-semibold capitalize">{idx + 1}.</span> {comp}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-4 pt-4 border-t">
                Part of the i2c design system using tailwind & shadcn principles
              </p>
            </div>
          </div>

          {/* Custom Hooks */}
          <div className="bg-background border rounded-lg shadow-md p-8 mb-12">
            <h3 id="custom-hooks" className="text-2xl font-bold text-[var(--foreground)] mb-4">🪝 Custom Hooks</h3>
            <p className="text-[var(--muted-foreground)] mb-6">
              <span className="font-semibold text-[var(--warning)]">{summary.hooks} hooks</span> - Reusable React hooks for common patterns
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {hooks.map((hook, idx) => (
                <div key={idx} className="p-4 bg-[var(--opacity-warning-10)] rounded-lg">
                  <h4 className="font-semibold text-[var(--foreground)] mb-1 text-sm">{hook}</h4>
                  <p className="text-xs text-gray-500">Utility hook</p>
                </div>
              ))}
            </div>
          </div>

          {/* Component Details Table */}
          <div className="bg-background border rounded-lg shadow-md p-8 mb-12">
            <h3 id="component-inventory" className="text-2xl font-bold text-[var(--foreground)] mb-6">📋 Component Inventory</h3>
            
            {/* UI Components Table */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-[var(--info)] mb-4">UI Components ({summary.ui})</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[var(--border)] bg-[var(--opacity-info-10)]">
                      <th className="px-4 py-2 text-left font-semibold text-[var(--foreground)] w-12">#</th>
                      <th className="px-4 py-2 text-left font-semibold text-[var(--foreground)]">Component Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {components.ui.map((comp, idx) => (
                      <tr key={idx} className={`border-b border-[var(--border)] ${idx % 2 === 0 ? 'bg-[var(--accent)]' : 'bg-background'}`}>
                        <td className="px-4 py-2 text-gray-500 font-medium">{idx + 1}</td>
                        <td className="px-4 py-2 text-[var(--foreground)]">{comp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Variant Components Table */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-[var(--success)] mb-4">Variant Components ({groupedVariantCount})</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[var(--border)] bg-[var(--opacity-success-10)]">
                      <th className="px-4 py-2 text-left font-semibold text-[var(--foreground)] w-12">#</th>
                      <th className="px-4 py-2 text-left font-semibold text-[var(--foreground)]">Component Name</th>
                      <th className="px-4 py-2 text-left font-semibold text-[var(--foreground)]">Sub-components</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(groupedVariants).map(([baseName, subComponents], idx) => (
                      <tr key={idx} className={`border-b border-[var(--border)] ${idx % 2 === 0 ? 'bg-[var(--accent)]' : 'bg-background'}`}>
                        <td className="px-4 py-2 text-gray-500 font-medium">{idx + 1}</td>
                        <td className="px-4 py-2 text-[var(--foreground)] font-semibold">{formatComponentName(baseName)}</td>
                        <td className="px-4 py-2 text-gray-500 text-xs">
                          {subComponents.length > 1 ? (
                            <div className="space-y-1">
                              {subComponents.map((sub, subIdx) => (
                                <div key={subIdx}>• {sub}</div>
                              ))}
                            </div>
                          ) : (
                            subComponents[0]
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Custom Components Table */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-[var(--theme-purple)] mb-4">Custom Components ({summary.custom})</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[var(--border)] bg-[var(--opacity-secondary-10)]">
                      <th className="px-4 py-2 text-left font-semibold text-[var(--foreground)] w-12">#</th>
                      <th className="px-4 py-2 text-left font-semibold text-[var(--foreground)]">Component Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {components.custom.map((comp, idx) => (
                      <tr key={idx} className={`border-b border-[var(--border)] ${idx % 2 === 0 ? 'bg-[var(--accent)]' : 'bg-background'}`}>
                        <td className="px-4 py-2 text-gray-500 font-medium">{idx + 1}</td>
                        <td className="px-4 py-2 text-[var(--foreground)]">{comp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Usage Section */}
          <div className="bg-background border rounded-lg shadow-md p-8 mb-12">
            <h3 id="usage" className="text-2xl font-bold text-[var(--foreground)] mb-6">Usage</h3>
            <p className="text-[var(--muted-foreground)] mb-6">All components are available for import from the main package:</p>
            <div className="bg-[var(--background)] border rounded-lg p-4 !text-foreground font-mono text-sm overflow-x-auto">
              <pre className="whitespace-pre-wrap p-3 !text-foreground">{`// UI components (shadcn default)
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
          <div className="text-center text-sm text-gray-400 border-t border-[var(--border)] pt-6">
            <p>
              Last Updated: <span className="font-semibold">{new Date(stats.generatedAt).toLocaleDateString()}</span>
            </p>
            <p className="mt-2">Components and hooks are automatically counted and updated</p>
          </div>
        </div>
      </div>
    );
  },

  globals: {
    viewport: {
      value: 'responsive',
      isRotated: false
    }
  }
};
