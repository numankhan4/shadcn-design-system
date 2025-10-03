# 🎨 Theming Examples

## Scenario 1: Zero Config (Pure CSS)
```tsx
// Just import CSS - uses index.css defaults
import '@i2c/dsm/dist/index.css'

function App() {
  return <Button>Default Theme</Button>; // Uses CSS --primary
}
```

## Scenario 2: Runtime Theme Switching
```tsx  
import '@i2c/dsm/dist/index.css'
import { applyTheme } from '@i2c/dsm'

function App() {
  return (
    <div>
      <Button onClick={() => applyTheme('default')}>Default</Button>
      <Button onClick={() => applyTheme('green')}>Green</Button>
      <Button onClick={() => applyTheme('slate')}>Slate</Button>
    </div>
  );
}
```

## Scenario 3: Light/Dark Mode
```tsx
import '@i2c/dsm/dist/index.css'
import { applyTheme } from '@i2c/dsm'

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  
  const toggleTheme = () => {
    const theme = isDark ? 'light' : 'dark';
    applyTheme(theme);
    setIsDark(!isDark);
  };
  
  return <Button onClick={toggleTheme}>Toggle {isDark ? 'Light' : 'Dark'}</Button>;
}
```

## Scenario 4: Custom App Override
```css
/* In your app's CSS - override DSM defaults */
:root {
  --primary: 350 100% 50%;  /* Your brand red */
  --highlight: 280 100% 70%; /* Your brand purple */
}
```

## How CSS Variables Flow:
1. 🏗️ **index.css** sets defaults: `--primary: blue`
2. 🎨 **Your app CSS** can override: `--primary: red`  
3. ⚡ **themes.ts** can change runtime: `--primary: green`
4. 🎯 **Tailwind** always uses current: `bg-primary` → whatever --primary is now

The last one to set the variable wins!