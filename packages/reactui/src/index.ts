import './index.css';
export * from './components';
export * from './theme';
export { ThemeProvider } from "./theme";
export { cn } from "./utils/cn";

// Extended Components
export * from './components/extended';

// Hooks
export * from './hooks';

// Types
export * from './types';

// Theme Components
export {
    applyTheme, getAvailableThemes, getCurrentTheme, getTailwindTheme, initializeTheme, themes, type ThemeName
} from "@c4/design-tokens";

export {
    ThemeProvider as DsThemeProvider,
    ThemeSelect,
    ThemeSwitcher,
    ThemeToggleButton,
    useTheme
} from "./lib/theme-provider";