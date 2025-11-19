// Type Imports
import type { ThemeStyles } from '@c4/design-tokens/theme'

// Config Imports
import { defaultThemeState } from '../config/theme'

export function getPresetThemeStyles(name: string): ThemeStyles {
  if (name === 'default') {
    return defaultThemeState
  }

  const preset = presets[name]

  if (!preset) {
    return defaultThemeState
  }

  return {
    light: {
      ...defaultThemeState.light,
      ...(preset.light || {})
    },
    dark: {
      ...defaultThemeState.dark,
      ...(preset.dark || {})
    },
    css: preset.css || {}
  }
}

export const presets: Record<string, ThemeStyles> = {
  contrast: {
    light: {
      radius: '0.375rem',
      'background': 'oklch(100.000% 0.00000 0)',
      'foreground': 'oklch(21.162% 0.09889 265.520)',
      'card': 'oklch(100.000% 0.00000 0)',
      'card-foreground': 'oklch(21.162% 0.09889 265.520)',
      'popover': 'oklch(100.000% 0.00000 0)',
      'popover-foreground': 'oklch(17.304% 0.00000 0)',
      'primary': 'oklch(37.305% 0.19473 265.722)',
      'primary-alt': 'oklch(95.728% 0.02199 243.799)',
      'primary-foreground': 'oklch(98.202% 0.00924 242.835)',
      'secondary': 'oklch(96.772% 0.00265 286.350)',
      'secondary-foreground': 'oklch(25.796% 0.04645 270.547)',
      'muted': 'oklch(90.227% 0.04921 250.249)',
      'muted-foreground': 'oklch(49.970% 0.00000 0)',
      'accent': 'oklch(90.227% 0.04921 250.249)',
      'accent-foreground': 'oklch(25.796% 0.04645 270.547)',
      'destructive': 'oklch(40.821% 0.14938 15.360)',
      'border': 'oklch(90.227% 0.04921 250.249)',
      'input': 'oklch(81.549% 0.09411 254.644)',
      'ring': 'oklch(53.053% 0.26069 266.477)',
      'chart-1': 'oklch(42.992% 0.23059 265.610)',
      'chart-2': 'oklch(71.755% 0.18300 52.629)',
      'chart-3': 'oklch(59.438% 0.16178 147.123)',
      'chart-4': 'oklch(59.869% 0.12602 235.491)',
      'chart-5': 'oklch(52.012% 0.21595 311.865)',
      'sidebar': 'oklch(98.435% 0.00106 197.141)',
      'sidebar-foreground': 'oklch(35.969% 0.03738 272.059)',
      'sidebar-primary': 'oklch(25.796% 0.04645 270.547)',
      'sidebar-primary-foreground': 'oklch(98.435% 0.00106 197.141)',
      'sidebar-accent': 'oklch(95.270% 0.00266 286.349)',
      'sidebar-accent-foreground': 'oklch(25.796% 0.04645 270.547)',
      'sidebar-border': 'oklch(95.270% 0.00266 286.349)',
      'sidebar-ring': 'oklch(31.454% 0.15675 266.110)',
      'font-sans': 'Inter, ui-sans-serif, system-ui, sans-serif',
      'font-serif': 'Inter, ui-serif, Georgia, serif',
      'font-mono': 'Inter, ui-monospace, monospace',
    },
    dark: {
      background: 'oklch(17.304% 0.00000 0)',
      foreground: 'oklch(100.000% 0.00000 0)',
      card: 'oklch(21.779% 0.00000 0)',
      'card-foreground': 'oklch(97.015% 0.00000 0)',
      popover: 'oklch(17.304% 0.00000 0)',
      'popover-foreground': 'oklch(98.510% 0.00000 0)',
      primary: 'oklch(47.264% 0.26963 265.304)',
      'primary-alt': 'oklch(26.991% 0.13356 265.911)',
      'primary-foreground': 'oklch(100.000% 0.00000 0)',
      secondary: 'oklch(35.969% 0.03738 272.059)',
      'secondary-foreground': 'oklch(99.135% 0.00132 286.376)',
      muted: 'oklch(35.969% 0.03738 272.059)',
      'muted-foreground': 'oklch(85.451% 0.00000 0)',
      accent: 'oklch(26.991% 0.13356 265.911)',
      'accent-foreground': 'oklch(95.728% 0.02199 243.799)',
      destructive: 'oklch(45.099% 0.16958 18.665)',
      border: 'oklch(33.289% 0.00000 0)',
      input: 'oklch(100.000% 0.00000 0 / 0.251)',
      ring: 'oklch(53.053% 0.26069 266.477)',
      'chart-1': 'oklch(53.053% 0.26069 266.477)',
      'chart-2': 'oklch(77.662% 0.15448 63.486)',
      'chart-3': 'oklch(76.957% 0.16965 148.934)',
      'chart-4': 'oklch(76.340% 0.12885 226.649)',
      'chart-5': 'oklch(65.663% 0.20683 312.269)',
      sidebar: 'oklch(100.000% 0.00000 0)',
      'sidebar-foreground': 'oklch(99.135% 0.00132 286.376)',
      'sidebar-primary': 'oklch(95.728% 0.02199 243.799)',
      'sidebar-primary-foreground': 'oklch(25.796% 0.04645 270.547)',
      'sidebar-accent': 'oklch(42.992% 0.23059 265.610)',
      'sidebar-accent-foreground': 'oklch(98.435% 0.00106 197.141)',
      'sidebar-border': 'oklch(33.289% 0.00000 0)',
      'sidebar-ring': 'oklch(42.992% 0.23059 265.610)',
    }
  },
}
