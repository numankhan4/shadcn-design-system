# Quick Start Guide - Component4 Design System

This guide will get you up and running with the Component4 Design System in 5 minutes.

## 1. Installation (2 minutes)

```bash
# Install the core packages
npm install @c4/design-tokens @c4/reactui

# Install peer dependencies for Tailwind integration
npm install tailwindcss class-variance-authority clsx tailwind-merge

# If using Next.js, also install:
npm install next-themes  # for SSR theme support
```

## 2. Basic Setup (2 minutes)

### Configure Tailwind CSS

Create or update your `tailwind.config.js`:

```js
const { getTailwindTheme } = require('@c4/design-tokens');

module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: ['class'],
  theme: {
    extend: {
      ...getTailwindTheme(),
    }
  },
  plugins: [require('tailwindcss-animate')],
};
```

### Add CSS Import

In your main CSS file or `app.tsx`:

```tsx
// Import the design system styles
import '@c4/reactui/dist/index.css';
```

### Wrap Your App

```tsx
// App.tsx
import { ThemeProvider } from '@c4/reactui';
import '@c4/reactui/dist/index.css';

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      {/* Your app content */}
      <div className="min-h-screen bg-background text-foreground">
        <YourAppContent />
      </div>
    </ThemeProvider>
  );
}
```

## 3. Start Using Components (1 minute)

```tsx
import { 
  Button, 
  Card, 
  CardHeader, 
  CardContent,
  ThemeSwitcher 
} from '@c4/reactui';

function WelcomePage() {
  return (
    <div className="container mx-auto p-8">
      {/* Theme switcher in top-right */}
      <nav className="flex justify-end mb-8">
        <ThemeSwitcher />
      </nav>
      
      {/* Main content */}
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <h1 className="text-2xl font-bold">Welcome!</h1>
          <p className="text-muted-foreground">
            Component4 Design System is ready to use.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button className="w-full">Get Started</Button>
          <Button variant="outline" className="w-full">
            Learn More
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

## 🎉 You're Ready!

Your app now has:
- ✅ **Automatic theming** (light/dark/contrast)
- ✅ **Design token integration** 
- ✅ **Pre-built components**
- ✅ **Accessibility support**
- ✅ **TypeScript types**

## Next Steps

### Explore Components
```tsx
import { 
  Alert,
  Badge,
  Input,
  Label,
  Select,
  AlertDialog,
  // ... and many more
} from '@c4/reactui';
```

### Use Design Tokens
```tsx
// In your custom components
<div className="bg-primary text-primary-foreground p-4 rounded-md">
  <p className="text-secondary-foreground">
    These colors automatically adapt to the current theme!
  </p>
</div>
```

### Add Theme Persistence (Next.js)

```tsx
// For Next.js apps
import { ThemeProvider } from 'next-themes';

function App({ Component, pageProps }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
    >
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
```

## Common Issues & Solutions

**Styles not showing?**
- ✅ Ensure you imported the CSS: `import '@c4/reactui/dist/index.css'`
- ✅ Check Tailwind config includes: `...getTailwindTheme()`

**Themes not switching?** 
- ✅ Wrap your app with `<ThemeProvider>`
- ✅ Use `<ThemeSwitcher />` component or `useTheme()` hook

**TypeScript errors?**
- ✅ Both packages include full TypeScript support out of the box

## Get Help

- 📖 **Interactive Documentation**: [Storybook](http://localhost:6006) (run `pnpm dev:storybook`)
- 🏗️ **Architecture**: [packages/design-tokens/README.md](./packages/design-tokens/README.md)
- 🎯 **Components**: [packages/react-components/README.md](./packages/react-components/README.md)
- 💡 **Examples**: Check the `/apps/demo` folder

## Development Workflow

### Color Updates (Manual Build Required)

**⚠️ Note:** Currently, color updates require manual builds due to workspace permission issues.

**To change colors:**

1. **Edit colors** in `packages/design-tokens/src/core/tokens.ts`:
   ```typescript
   export const colorTokens = {
     primary: "224 100% 58%",  // Change to your desired HSL color
   };
   ```

2. **Build tokens** after changes:
   ```bash
   cd packages/design-tokens
   npm run build
   ```

3. **Refresh browser** to see updated colors

### Development Modes

**🚀 Recommended workflow (clean and simple):**

```bash
# Simple demo app (no watch complexity)
npm run dev:demo                    # Just Next.js dev server

# With component watching (if needed)
npm run dev:demo:with-components   # Demo + React component watching

# Individual services
npm run dev:components             # React components watch only
npm run dev:storybook             # Storybook with components
```

**What happens:**
- ✅ **Demo app** runs with Next.js hot-reload for app changes
- ✅ **React components** compile TypeScript and CSS on changes (when using with-components mode)
- ✅ **Storybook** includes component watching automatically
- ⚠️ **Design tokens** require manual build after color changes (see above)

Happy coding! 🚀
