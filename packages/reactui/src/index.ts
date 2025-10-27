import './index.css';
export * from './components';
export * from './theme';
export { ThemeProvider } from "./lib/theme-provider";
export { cn } from "./utils/cn";

// Extended Components
export * from './components/extended';

// Types
export * from './types';

// Theme Components

export {
    ThemeProvider as DsThemeProvider,
    ThemeSelect,
    ThemeSwitcher,
    ThemeToggleButton,
    useTheme
} from "./lib/theme-provider";