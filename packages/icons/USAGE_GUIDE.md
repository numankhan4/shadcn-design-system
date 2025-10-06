# 📚 C4 Icon Explorer - Installation & Usage Guide

## 🚀 Quick Start

### Installation
```bash
# npm
npm install @c4/icons

# pnpm  
pnpm add @c4/icons

# yarn
yarn add @c4/icons
```

### Basic Usage

#### 1. Individual Components (Recommended for optimal bundle size)
```jsx
import { Home, User, Settings, Search } from '@c4/icons/react/components';

function MyApp() {
  return (
    <div className="app">
      <Home size={24} variant="linear" className="text-blue-600" />
      <User size={20} variant="bulk" />
      <Settings size={16} variant="bold" />
      <Search variant="outline" />
    </div>
  );
}
```

#### 2. Generic Icon Component (For dynamic usage)
```jsx
import { Icon } from '@c4/icons/react';

function DynamicIcons() {
  const iconName = 'home';
  
  return (
    <div>
      <Icon name="home" variant="linear" size={24} />
      <Icon name={iconName} variant="bulk" className="text-green-500" />
      <Icon name="user" variant="bold" style={{ color: 'red' }} />
    </div>
  );
}
```

#### 3. Static Assets (Framework-agnostic)
```html
<!-- Direct SVG usage -->
<img src="@c4/icons/assets/svg/home-linear.svg" alt="Home" width="24" height="24" />

<!-- CSS Sprites -->
<link rel="stylesheet" href="@c4/icons/css/icons.css" />
<i class="c4-icon c4-icon-home-linear"></i>
```

## 🎯 Icon Explorer Features

### Search Capabilities
The explorer supports flexible search with multiple naming conventions:

- **Spaces**: `home icon`, `user profile`
- **Hyphens**: `home-icon`, `user-profile`  
- **Underscores**: `home_icon`, `user_profile`
- **PascalCase**: `HomeIcon`, `UserProfile`
- **camelCase**: `homeIcon`, `userProfile`
- **Mixed**: `Home Icon`, `User-Profile`

### Available Props

#### Icon Component Props
```typescript
interface IconProps {
  name: string;           // Icon name (e.g., 'home', 'user')
  variant?: 'linear' | 'outline' | 'bulk' | 'bold'; // Default: 'linear'
  size?: number;          // Size in pixels (default: 24)
  className?: string;     // CSS classes
  style?: CSSProperties;  // Inline styles
  color?: string;        // Icon color (default: 'currentColor')
}
```

#### Individual Component Props
```typescript
interface ComponentProps {
  variant?: 'linear' | 'outline' | 'bulk' | 'bold';
  size?: number;
  className?: string;
  style?: CSSProperties;
  // All standard SVG props...
}
```

## 📁 Package Structure

```
@c4/icons/
├── react/
│   ├── components/     # Individual tree-shakeable components
│   │   ├── Home.js
│   │   ├── User.js
│   │   └── ...
│   └── index.js       # Generic Icon component
├── assets/
│   ├── svg/           # Static SVG files
│   ├── json/          # Icon metadata
│   └── sprites/       # CSS sprites
├── css/
│   └── icons.css      # CSS sprite styles
└── types/
    └── index.d.ts     # TypeScript definitions
```

## 🔧 Advanced Usage

### Next.js Integration
```jsx
// pages/_app.js
import '@c4/icons/css/icons.css'; // For CSS sprites (optional)

// components/IconButton.jsx
import { Home } from '@c4/icons/react/components';

export function IconButton({ label, ...props }) {
  return (
    <button className="flex items-center space-x-2" {...props}>
      <Home size={16} variant="linear" />
      <span>{label}</span>
    </button>
  );
}
```

### TypeScript Usage
```typescript
import { Icon } from '@c4/icons/react';
import { Home } from '@c4/icons/react/components';
import type { IconProps } from '@c4/icons';

// Generic component with types
const MyIcon: React.FC<IconProps> = ({ name, ...props }) => (
  <Icon name={name} {...props} />
);

// Individual component (fully typed)
const HomeIcon: React.FC = () => (
  <Home variant="bulk" size={32} className="text-blue-500" />
);
```

### Custom Styling
```jsx
import { User } from '@c4/icons/react/components';

// Tailwind CSS
<User className="w-6 h-6 text-blue-600 hover:text-blue-800" />

// Styled Components
const StyledIcon = styled(User)`
  color: ${props => props.theme.primary};
  transition: color 0.2s ease;
  
  &:hover {
    color: ${props => props.theme.primaryDark};
  }
`;

// CSS Modules
<User className={styles.iconPrimary} />
```

## 🎨 Styling Guide

### CSS Custom Properties
```css
:root {
  --icon-color-primary: #3b82f6;
  --icon-color-secondary: #64748b;
  --icon-size-small: 16px;
  --icon-size-medium: 24px;
  --icon-size-large: 32px;
}

.icon-primary {
  color: var(--icon-color-primary);
}

.icon-small {
  width: var(--icon-size-small);
  height: var(--icon-size-small);
}
```

### Theme Integration
```jsx
// Context-based theming
const ThemeContext = React.createContext();

function ThemedIcon({ name, ...props }) {
  const theme = useContext(ThemeContext);
  return (
    <Icon 
      name={name} 
      color={theme.iconColor} 
      size={theme.iconSize}
      {...props} 
    />
  );
}
```

## 🚀 Performance Optimization

### Bundle Size Optimization
```javascript
// ✅ Good - Tree-shakeable (only Home component bundled)
import { Home } from '@c4/icons/react/components';

// ❌ Avoid - Imports entire library
import { Home } from '@c4/icons/react';

// ✅ Alternative - Dynamic imports
const Home = lazy(() => import('@c4/icons/react/components/Home'));
```

### Preloading Critical Icons
```jsx
// Preload frequently used icons
import { Home, User, Settings } from '@c4/icons/react/components';

// Component-level optimization
const CriticalIcons = { Home, User, Settings };

function App() {
  return (
    <nav>
      <CriticalIcons.Home />
      <CriticalIcons.User />
      <CriticalIcons.Settings />
    </nav>
  );
}
```

## 🔍 Icon Discovery

### Using the Explorer
1. **Search**: Use the flexible search to find icons by name, category, or tags
2. **Filter**: Use category and variant filters to narrow results  
3. **Preview**: Adjust size slider to see icons at different sizes
4. **Copy**: Click copy buttons to get code snippets
5. **Select**: Use checkboxes for batch operations

### Available Categories
- **Arrows**: Navigation and directional icons
- **Business**: Charts, analytics, finance icons
- **Communication**: Chat, email, messaging icons
- **Design**: Creative and design tool icons
- **Development**: Programming and code icons
- **Devices**: Hardware and device icons
- **Files**: Document and file type icons
- **Media**: Music, video, entertainment icons
- **Money**: Currency and payment icons
- **Security**: Lock, shield, security icons
- **Shopping**: Cart, commerce icons
- **Social**: User, people, social media icons
- **System**: Settings, system control icons
- **Travel**: Maps, location, transport icons
- **Weather**: Weather and nature icons
- **Custom**: Organization-specific icons

## 📞 Support & Resources

### Documentation
- **Icon Explorer**: http://127.0.0.1:3001/icon-explorer.html
- **GitHub Repository**: [Link to repository]
- **Component Docs**: [Link to component documentation]
- **Design Guidelines**: [Link to design system]

### Getting Help
- **Issues**: Report bugs via GitHub issues
- **Feature Requests**: Submit enhancement requests
- **Community**: Join design system discussions
- **Support**: Contact development team

### Migration Guide
- **From v1.x**: Breaking changes and migration steps
- **From Other Libraries**: Comparison and conversion guide
- **Legacy Support**: Backward compatibility information

---

## ✨ Happy Icon Building! 

The C4 Icon Explorer provides everything you need for professional icon management in your applications. Start exploring and building amazing user interfaces! 🚀