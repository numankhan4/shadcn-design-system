'use client';

import {
  Alert,
  AlertDescription,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from '@c4/reactui';
import { useState } from 'react';

export function UsageGuide() {
  const [copiedCode, setCopiedCode] = useState<string>('');

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(id);
      setTimeout(() => setCopiedCode(''), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const CodeBlock = ({ 
    children, 
    language = 'bash', 
    copyId 
  }: { 
    children: string; 
    language?: string; 
    copyId: string;
  }) => (
    <div className="relative">
      <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
        <code>{children}</code>
      </pre>
      <Button
        size="sm"
        variant="ghost"
        className="absolute top-2 right-2 h-8 w-16"
        onClick={() => copyToClipboard(children, copyId)}
      >
        {copiedCode === copyId ? '✓' : 'Copy'}
      </Button>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Usage Guide</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Complete guide for installing, configuring, and using the I2C Design System 
          in your projects.
        </p>
      </div>

      <Tabs defaultValue="installation" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="installation">Installation</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
          <TabsTrigger value="customization">Customization</TabsTrigger>
        </TabsList>

        {/* Installation Tab */}
        <TabsContent value="installation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Package Installation</CardTitle>
              <CardDescription>
                Install the design system package and its dependencies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">1. Install the package</h4>
                <CodeBlock copyId="install-package">
                  {`npm install @c4/reactui
# or with pnpm
pnpm add @c4/reactui
# or with yarn
yarn add @c4/reactui`}
                </CodeBlock>
              </div>

              <div>
                <h4 className="font-medium mb-2">2. Install peer dependencies</h4>
                <CodeBlock copyId="install-deps">
                  {`npm install tailwindcss @tailwindcss/typography class-variance-authority clsx tailwind-merge lucide-react
# or with pnpm
pnpm add tailwindcss @tailwindcss/typography class-variance-authority clsx tailwind-merge lucide-react`}
                </CodeBlock>
              </div>

              <Alert>
                <AlertDescription>
                  <strong>Note:</strong> Make sure you have React 18+ and TypeScript configured in your project.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Framework Integration</CardTitle>
              <CardDescription>
                Quick setup for popular React frameworks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Badge className="mb-2">Next.js</Badge>
                <CodeBlock copyId="nextjs-setup">
                  {`npx create-next-app@latest my-app --typescript --tailwind
cd my-app
npm install @c4/reactui`}
                </CodeBlock>
              </div>

              <div>
                <Badge className="mb-2">Vite</Badge>
                <CodeBlock copyId="vite-setup">
                  {`npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npx tailwindcss init -p
npm install @c4/reactui`}
                </CodeBlock>
              </div>

              <div>
                <Badge className="mb-2">Create React App</Badge>
                <CodeBlock copyId="cra-setup">
                  {`npx create-react-app my-app --template typescript
cd my-app
npm install -D tailwindcss
npx tailwindcss init
npm install @c4/reactui`}
                </CodeBlock>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Configuration Tab */}
        <TabsContent value="configuration" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tailwind CSS Configuration</CardTitle>
              <CardDescription>
                Configure Tailwind to work with the design system
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">tailwind.config.js</h4>
                <CodeBlock copyId="tailwind-config">
                  {`/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    './node_modules/@c4/reactui/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}`}
                </CodeBlock>
              </div>

              <div>
                <h4 className="font-medium mb-2">Global CSS</h4>
                <CodeBlock copyId="global-css">
                  {`@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 224 100% 58%;
    --primary-foreground: 210 40% 98%;
    --secondary: 224 30% 95%;
    --secondary-foreground: 224 10% 15%;
    --muted: 224 20% 96%;
    --muted-foreground: 224 10% 40%;
    --accent: 224 100% 65%;
    --accent-foreground: 224 10% 15%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 210 40% 98%;
    --border: 224 20% 90%;
    --input: 224 20% 90%;
    --ring: 224 100% 58%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 224 100% 65%;
    --primary-foreground: 222.2 84% 4.9%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 224 100% 70%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 224 100% 65%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}`}
                </CodeBlock>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Usage Tab */}
        <TabsContent value="usage" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Component Usage</CardTitle>
              <CardDescription>
                Import and use components in your React applications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Import components</h4>
                <CodeBlock copyId="import-components">
                  {`import { 
  Button, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent,
  Input,
  Label 
} from '@c4/reactui';`}
                </CodeBlock>
              </div>

              <div>
                <h4 className="font-medium mb-2">Use in your JSX</h4>
                <CodeBlock copyId="use-components">
                  {`function MyComponent() {
  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Login Form</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="Enter your email" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="Enter your password" />
        </div>
        <Button className="w-full">Sign In</Button>
      </CardContent>
    </Card>
  );
}`}
                </CodeBlock>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Theme Integration</CardTitle>
              <CardDescription>
                Add theme switching to your application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Theme Provider Setup</h4>
                <CodeBlock copyId="theme-provider">
                  {`import { ThemeProvider } from 'next-themes';

function App({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}`}
                </CodeBlock>
              </div>

              <div>
                <h4 className="font-medium mb-2">Theme Switcher Component</h4>
                <CodeBlock copyId="theme-switcher">
                  {`import { useTheme } from 'next-themes';
import { Button } from '@c4/reactui';

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex gap-2">
      <Button 
        variant={theme === 'light' ? 'default' : 'outline'}
        onClick={() => setTheme('light')}
      >
        Light
      </Button>
      <Button 
        variant={theme === 'dark' ? 'default' : 'outline'}
        onClick={() => setTheme('dark')}
      >
        Dark
      </Button>
    </div>
  );
}`}
                </CodeBlock>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customization Tab */}
        <TabsContent value="customization" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Component Variants</CardTitle>
              <CardDescription>
                Most components come with multiple variants and sizes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Button Variants</h4>
                <CodeBlock copyId="button-variants">
                  {`<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>

<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>`}
                </CodeBlock>
              </div>

              <div>
                <h4 className="font-medium mb-2">Custom Styling</h4>
                <CodeBlock copyId="custom-styling">
                  {`// Using Tailwind classes
<Button className="bg-gradient-to-r from-purple-500 to-pink-500">
  Gradient Button
</Button>

// Using CSS variables
<Button 
  style={{ 
    '--primary': '350 100% 50%',
    '--primary-foreground': '0 0% 100%'
  }}
>
  Custom Color
</Button>`}
                </CodeBlock>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Creating Custom Components</CardTitle>
              <CardDescription>
                Build your own components using the design system primitives
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Custom Card Component</h4>
                <CodeBlock copyId="custom-card">
                  {`import { Card, CardHeader, CardTitle, CardContent, Button } from '@c4/reactui';
import { cn } from '@c4/reactui/lib/utils';

interface FeatureCardProps {
  title: string;
  description: string;
  action?: string;
  onAction?: () => void;
  variant?: 'default' | 'highlighted';
}

export function FeatureCard({ 
  title, 
  description, 
  action, 
  onAction, 
  variant = 'default' 
}: FeatureCardProps) {
  return (
    <Card className={cn(
      "transition-all hover:shadow-md",
      variant === 'highlighted' && "border-primary bg-primary/5"
    )}>
      <CardHeader>
        <CardTitle className={cn(
          variant === 'highlighted' && "text-primary"
        )}>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{description}</p>
        {action && (
          <Button 
            onClick={onAction}
            variant={variant === 'highlighted' ? 'default' : 'outline'}
          >
            {action}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}`}
                </CodeBlock>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Best Practices</CardTitle>
              <CardDescription>
                Tips for effective usage of the design system
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Badge className="mt-0.5 bg-green-100 text-green-800">✓</Badge>
                  <div>
                    <p className="font-medium">Use semantic variants</p>
                    <p className="text-sm text-muted-foreground">
                      Choose variants based on their semantic meaning (destructive for delete actions, secondary for less important actions)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Badge className="mt-0.5 bg-green-100 text-green-800">✓</Badge>
                  <div>
                    <p className="font-medium">Consistent spacing</p>
                    <p className="text-sm text-muted-foreground">
                      Use the built-in spacing utilities (space-y-4, gap-2, etc.) for consistent layouts
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Badge className="mt-0.5 bg-green-100 text-green-800">✓</Badge>
                  <div>
                    <p className="font-medium">Theme-aware colors</p>
                    <p className="text-sm text-muted-foreground">
                      Use CSS variables (--primary, --muted-foreground) instead of fixed colors for theme compatibility
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Badge className="mt-0.5 bg-yellow-100 text-yellow-800">!</Badge>
                  <div>
                    <p className="font-medium">Avoid overriding base styles</p>
                    <p className="text-sm text-muted-foreground">
                      Extend components with additional classes rather than overriding core styling
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
