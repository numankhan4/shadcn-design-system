
import Link from 'next/link';
import { PageHeader, Section, Grid } from '../src/shared/components';
import { mainNavigation } from '../src/shared/utils/navigation';
import { 
  Component, 
  Star, 
  Colorssquare, 
  Book,
  Arrowright,
  Eye,
  Setting,
  Code
} from '@c4/icons/react/components';

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
  features: string[];
}

function FeatureCard({ title, description, href, icon, badge, features }: FeatureCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="relative p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors">
        {badge && (
          <span className="absolute -top-2 -right-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
            {badge}
          </span>
        )}
        
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400">
            {icon}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h3>
        </div>
        
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {description}
        </p>
        
        <ul className="space-y-1 text-sm text-gray-500 dark:text-gray-400 mb-4">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <div className="w-1 h-1 bg-blue-500 rounded-full" />
              {feature}
            </li>
          ))}
        </ul>
        
        <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300">
          Explore {title.toLowerCase()}
          <Arrowright className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const features: FeatureCardProps[] = [
    {
      title: 'Components',
      description: 'Interactive playground for ReactUI components with live examples and documentation.',
      href: '/components',
      icon: <Component className="w-5 h-5" />,
      badge: 'Interactive',
      features: [
        'Live component preview',
        'Props documentation',
        'Usage examples',
        'Customization guide'
      ]
    },
    {
      title: 'Icons',
      description: 'Comprehensive icon system with search, categories, and usage examples.',
      href: '/icons',
      icon: <Star className="w-5 h-5" />,
      badge: '990+ Icons',
      features: [
        'Searchable icon library',
        'Multiple variants',
        'Performance optimized',
        'Copy-paste code'
      ]
    },
    {
      title: 'Themes',
      description: 'Theme customization tools with live preview and design token management.',
      href: '/themes',
      icon: <Colorssquare className="w-5 h-5" />,
      badge: 'Customizable',
      features: [
        'Live theme preview',
        'Color customization',
        'Design tokens',
        'Dark mode support'
      ]
    },
    {
      title: 'Documentation',
      description: 'Developer guidelines, API reference, and best practices for the design system.',
      href: '/docs',
      icon: <Book className="w-5 h-5" />,
      features: [
        'API documentation',
        'Best practices',
        'Migration guides',
        'Architecture notes'
      ]
    }
  ];

  return (
    <div>
      <PageHeader
        title="C4 Design System"
        description="A modular, developer-friendly design system with React components, icons, and themes."
        badge="v1.0.0"
      />

      {/* Hero Stats */}
      <Section title="System Overview">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">35+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Components</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">990+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Icons</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">5+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Themes</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">100%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">TypeScript</div>
          </div>
        </div>
      </Section>

      <Section title="Explore Features" description="Choose an area to explore in depth">
        <Grid cols={2}>
          {features.map((feature) => (
            <FeatureCard key={feature.href} {...feature} />
          ))}
        </Grid>
      </Section>

      <Section title="Quick Links" description="Jump to specific areas of the design system">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                <Code className="w-5 h-5" />
                For Developers
              </h3>
              <div className="space-y-2">
                <Link href="/docs/getting-started" className="block text-blue-600 dark:text-blue-400 hover:underline">
                  → Getting Started Guide
                </Link>
                <Link href="/docs/architecture" className="block text-blue-600 dark:text-blue-400 hover:underline">
                  → Architecture Overview
                </Link>
                <Link href="/docs/api" className="block text-blue-600 dark:text-blue-400 hover:underline">
                  → API Reference
                </Link>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                <Eye className="w-5 h-5" />
                For Designers
              </h3>
              <div className="space-y-2">
                <Link href="/themes/tokens" className="block text-blue-600 dark:text-blue-400 hover:underline">
                  → Design Tokens
                </Link>
                <Link href="/themes/colors" className="block text-blue-600 dark:text-blue-400 hover:underline">
                  → Color Palette
                </Link>
                <Link href="/components/layout" className="block text-blue-600 dark:text-blue-400 hover:underline">
                  → Layout Components
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
