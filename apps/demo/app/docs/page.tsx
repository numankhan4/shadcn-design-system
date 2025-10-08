import { PageHeader, Section, CodeBlock } from '../../src/shared/components';

export default function DocsPage() {
  return (
    <div>
      <PageHeader
        title="Documentation"
        description="Developer guidelines, API reference, and best practices for the design system."
      />
      
      <Section title="Architecture Overview" description="Understanding the modular demo app structure">
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p>
            This demo app is built with a modular, feature-based architecture that makes it easy for developers
            to work on specific areas of the design system.
          </p>
          
          <h3>Directory Structure</h3>
          <CodeBlock
            title="Demo App Structure"
            code={`apps/demo/
├── src/
│   ├── features/              # Feature-specific modules
│   │   ├── components/        # ReactUI Components playground
│   │   ├── icons/             # Icon system showcase
│   │   └── themes/            # Theme system and customization
│   ├── shared/                # Shared utilities and components
│   │   ├── components/        # Reusable UI components
│   │   ├── hooks/             # Custom React hooks
│   │   └── utils/             # Utility functions
│   └── app/                   # Next.js App Router
└── [other config files]`}
            language="text"
          />

          <h3>Key Features</h3>
          <ul>
            <li><strong>Feature-Based Organization:</strong> Each major feature has its own directory</li>
            <li><strong>Shared Resources:</strong> Common components and utilities in <code>src/shared/</code></li>
            <li><strong>Type Safety:</strong> Full TypeScript coverage</li>
            <li><strong>Developer Experience:</strong> Clear documentation and examples</li>
          </ul>
        </div>
      </Section>

      <Section title="Getting Started">
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
            📚 Full documentation is coming soon!
          </h3>
          <p className="text-green-700 dark:text-green-300 mb-4">
            We're building comprehensive documentation including:
          </p>
          <ul className="space-y-2 text-green-700 dark:text-green-300">
            <li>• Component API reference</li>
            <li>• Usage examples and best practices</li>
            <li>• Theme customization guide</li>
            <li>• Migration and upgrade guides</li>
          </ul>
        </div>
      </Section>
    </div>
  );
}