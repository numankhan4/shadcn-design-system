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
export { QuickThemeSwitcher, ThemeDemo } from "./components/ThemeDemo";
export {
    ThemeProvider as DSMThemeProvider, StandaloneThemeSwitcher, ThemeSwitcher, useTheme
} from "./lib/theme-provider";

