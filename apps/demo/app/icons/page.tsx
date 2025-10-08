import { PageHeader, Section } from '../../src/shared/components';
import { IconBrowser } from '../../src/features/icons';

export default function IconsPage() {
  return (
    <div>
      <PageHeader
        title="Icons"
        description="Comprehensive icon system with search, categories, and usage examples."
        badge="990+ Icons"
      />
      
      <Section
        title="Icon Browser"
        description="Search and explore our complete icon library with instant code examples."
      >
        <IconBrowser />
      </Section>
      
      <Section
        title="Usage Guidelines"
        description="Best practices for using icons in your applications."
      >
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                � Performance Tips
              </h3>
              <ul className="space-y-1 text-blue-800 dark:text-blue-200 text-sm">
                <li>• Import icons individually for optimal tree-shaking</li>
                <li>• Use appropriate sizes (16px, 20px, 24px)</li>
                <li>• Prefer linear variant for most use cases</li>
                <li>• Consider icon loading for large lists</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                ♿ Accessibility
              </h3>
              <ul className="space-y-1 text-blue-800 dark:text-blue-200 text-sm">
                <li>• Add meaningful aria-label for standalone icons</li>
                <li>• Use aria-hidden="true" for decorative icons</li>
                <li>• Ensure sufficient color contrast</li>
                <li>• Provide text alternatives when needed</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}