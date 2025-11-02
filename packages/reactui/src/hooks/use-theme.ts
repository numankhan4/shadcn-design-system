import { th } from "date-fns/locale";
import * as React from "react";
const tokens = require("@c4/design-tokens/tokens.js");

export type Theme = "light" | "dark" | "contrast" | "highContrastDark";
export type ResolvedTheme = "light" | "dark" | "contrast" | "highContrastDark";

const STORAGE_KEY = "theme";

/**
 * Lightweight standalone theme hook
 * For use without ThemeProvider - provides basic theme management
 */
export function useStandaloneTheme() {
    const [theme, setThemeState] = React.useState<Theme>("light");
    const [mounted, setMounted] = React.useState(false);
    const systemTheme = useSystemTheme();

    // Resolve theme based on current theme and system preference
    const resolvedTheme: ResolvedTheme = React.useMemo(() => {
        if (systemTheme === "dark" || systemTheme === "light") {
            return systemTheme as ResolvedTheme;
        }
        return theme as ResolvedTheme;
    }, [systemTheme, theme]);

    // Apply theme to document
    const applyTheme = React.useCallback(
        (newResolvedTheme: ResolvedTheme) => {
            if (typeof document === "undefined") return;

            const themeVars = tokens[newResolvedTheme];
            if (themeVars && typeof themeVars === "object") {
                Object.entries(themeVars).forEach(([key, value]) => {
                    document.documentElement.style.setProperty(key, value as string);
                });
            }

            const root = document.documentElement;
            root.setAttribute("data-theme", newResolvedTheme);

            // Remove all theme classes
            Object.keys(tokens).forEach((theme) => {
                root.classList.remove(theme);
            });

            // Add class for the current theme
            root.classList.add(newResolvedTheme);

            // Special handling for dark and highContrastDark themes
            if (newResolvedTheme === "dark" || newResolvedTheme === "highContrastDark") {
                root.classList.add("dark");
            } else {
                root.classList.remove("dark");
            }
        },
        [systemTheme]
    );

    // Set theme with persistence
    const setTheme = React.useCallback((newTheme: Theme) => {
        setThemeState(newTheme);
        try {
            localStorage.setItem(STORAGE_KEY, newTheme);
        } catch (e) {
            // Ignore localStorage errors
        }
    }, []);

    // Toggle between light and dark (handles system theme too)
    const toggleTheme = React.useCallback(() => {
        if (theme === "light") {
            setTheme("dark");
        } else {
            setTheme("light");
        }
    }, [theme]);

    // Cycle theme and apply
    const cycleTheme = React.useCallback(
        () => {
            const availableThemes = Object.keys(tokens) as ("light" | "dark" | "contrast" | "highContrastDark")[];
            const idx = availableThemes.indexOf(theme);
            const next = availableThemes[(idx + 1) % availableThemes.length];
            // Set CSS variables for the selected theme
            const themeVars = tokens[next];
            Object.entries(themeVars).forEach(([key, value]) => {
                document.documentElement.style.setProperty(key, value as string);
            });
            setTheme(next);
        }, [theme])

    // Initialize theme on mount
    React.useEffect(() => {
        if (!mounted) {
            setMounted(true);

            // Get stored theme or use default
            let storedTheme: Theme = "light";
            try {
                const stored = localStorage.getItem(STORAGE_KEY);
                if (stored && ["light", "dark", "contrast", "highContrastDark"].includes(stored)) {
                    storedTheme = stored as Theme;
                }
            } catch (e) {
                // Ignore localStorage errors
            }

            setThemeState(storedTheme);
        }
    }, [mounted]);

    // Apply theme when resolved theme changes
    React.useEffect(() => {
        if (mounted) {
            applyTheme(resolvedTheme);
        }
    }, [mounted, resolvedTheme, applyTheme]);

    React.useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    return {
        theme,
        resolvedTheme,
        systemTheme,
        setTheme,
        toggleTheme,
        cycleTheme,
        mounted,
    };
}

// Hook for system theme detection
export function useSystemTheme(): "light" | "dark" {
    const [systemTheme, setSystemTheme] = React.useState<"light" | "dark">("light");

    React.useEffect(() => {
        if (typeof window === "undefined") return;

        const getSystemTheme = (): "light" | "dark" => {
            return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        };

        setSystemTheme(getSystemTheme());

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = () => setSystemTheme(getSystemTheme());

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);

    return systemTheme;
}

// Legacy exports for backwards compatibility
export const useTheme = useStandaloneTheme;

// Utility hooks (standalone versions)
export function useThemeClass(): string {
    const { resolvedTheme } = useStandaloneTheme();
    return resolvedTheme;
}

export function useIsHighContrast(): boolean {
    const { resolvedTheme } = useStandaloneTheme();
    return resolvedTheme === "highContrastDark";
}

export function useIsDarkMode(): boolean {
    const { resolvedTheme, systemTheme } = useStandaloneTheme();
    return resolvedTheme === "dark" || (resolvedTheme === "highContrastDark" && systemTheme === "dark");
}

export function useIsLightMode(): boolean {
    const { resolvedTheme, systemTheme } = useStandaloneTheme();
    return resolvedTheme === "light" || (resolvedTheme === "highContrastDark" && systemTheme === "light");
}
