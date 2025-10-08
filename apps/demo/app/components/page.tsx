import { PageHeader, Section } from '../../src/shared/components';
import { ComponentBrowser, ComponentPlayground } from '../../src/features/components';

export default function ComponentsPage() {
  return (
    <div>
      <PageHeader
        title="Components"
        description="Interactive playground for ReactUI components with live examples and documentation."
        badge="Interactive"
      />
      
      <Section
        title="Interactive Playground"
        description="Experiment with component props and see changes in real-time."
      >
        <ComponentPlayground />
      </Section>
      
      <Section
        title="Component Browser"
        description="Explore all available ReactUI components with live examples and code snippets."
      >
        <ComponentBrowser />
      </Section>
      
      <Section
        title="Usage Guidelines"
        description="Best practices for using components in your applications."
      >
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                🎯 Development Tips
              </h3>
              <ul className="space-y-1 text-green-800 dark:text-green-200 text-sm">
                <li>• Import components individually for better tree-shaking</li>
                <li>• Use TypeScript for better development experience</li>
                <li>• Follow the established design patterns</li>
                <li>• Test components in different states and screen sizes</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                ♿ Accessibility
              </h3>
              <ul className="space-y-1 text-green-800 dark:text-green-200 text-sm">
                <li>• Components include ARIA attributes by default</li>
                <li>• Ensure proper keyboard navigation</li>
                <li>• Test with screen readers</li>
                <li>• Maintain sufficient color contrast ratios</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}