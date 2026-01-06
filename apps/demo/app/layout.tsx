import './globals.css';
import { MainNavigation } from './ui';
import { ThemeProviderClient } from './ui/ThemeProviderClient';
import { SettingsProvider } from '@c4/internal';

export const metadata = {
  title: 'C4 Design System Demo',
  description: 'Demo app showcasing @c4/reactui components, icons, and themes',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Ensure proper viewport for responsive breakpoints */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Preload critical routes for better navigation performance */}
        <link rel="preload" href="/icons" as="document" />
        <link rel="preload" href="/themes" as="document" />
        <link rel="preload" href="/components" as="document" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body className="bg-gray-50 dark:bg-gray-950 min-h-screen">
        <SettingsProvider settingsCookie={{ mode: 'light' }} mode='light'>
          <ThemeProviderClient>
            <MainNavigation />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>
          </ThemeProviderClient>
        </SettingsProvider>
      </body>
    </html>
  );
}
