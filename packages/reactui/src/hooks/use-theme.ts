"use client";
import * as React from "react";
const tokens = require("@c4/design-tokens/tokens.js");

export type Theme = "light" | "dark" | "highContrast" | "highContrastDark" | "system" | "systemContrast";
export type ResolvedTheme = "light" | "dark" | "highContrast" | "highContrastDark";

const STORAGE_KEY = "theme";

/**
 * Lightweight standalone theme hook
 * For use without ThemeProvider - provides basic theme management
 */
export function useStandaloneTheme() {
    const getSystemTheme = React.useCallback((): ResolvedTheme => {
        if (typeof window === 'undefined') {
            return "light";
        }
        if (localStorage.getItem(STORAGE_KEY) as ResolvedTheme) {
            return localStorage.getItem(STORAGE_KEY) as ResolvedTheme;
        }
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }, []);
    const [theme, setThemeState] = React.useState<Theme>(getSystemTheme());
    const [mounted, setMounted] = React.useState(false);
    const systemTheme = useSystemTheme();

    // Resolve theme based on current theme and system preference
    const resolvedTheme: ResolvedTheme = React.useMemo(() => {
        if (theme === "system") {
            return getSystemTheme();
        }
        if (theme === "systemContrast") {
            return getSystemTheme() === "dark" ? "highContrastDark" : "highContrast";
        }
        return theme as ResolvedTheme;
    }, [theme, getSystemTheme]);

    // Apply theme to document
    const applyTheme = React.useCallback(
        (newResolvedTheme: ResolvedTheme) => {
            if (typeof document === "undefined") return;

            const root = document.documentElement;
            root.setAttribute("data-theme", newResolvedTheme);
            localStorage.setItem(STORAGE_KEY, newResolvedTheme);

            // Remove all theme classes
            Object.keys(tokens).forEach((themeKey) => {
                root.classList.remove(themeKey);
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
        []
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
        } else if (theme === "dark") {
            setTheme("light");
        } else {
            setTheme("light");
        }
    }, [theme, getSystemTheme]);

    // Toggle between high contrast themes
    const toggleContrastTheme = React.useCallback(() => {
        if (theme === "highContrast") {
            setTheme("highContrastDark");
        } else if (theme === "highContrastDark") {
            setTheme("highContrast");
        } else {
            setTheme("highContrast");
        }
    }, [theme, getSystemTheme]);

    // Cycle through available themes
    const cycleTheme = React.useCallback(() => {
        const availableThemes: Theme[] = ["light", "dark", "highContrast", "highContrastDark", "system"];
        const currentIndex = availableThemes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % availableThemes.length;
        setTheme(availableThemes[nextIndex]);
    }, [theme, setTheme]);

    // light cycle theme
    const lightCycleTheme = React.useCallback(() => {
        const availableThemes: Theme[] = ["light", "dark"];
        const currentIndex = availableThemes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % availableThemes.length;
        setTheme(availableThemes[nextIndex]);
    }, [theme, setTheme]);

    // contrast cycle theme
    const contrastCycleTheme = React.useCallback(() => {
        const availableThemes: Theme[] = ["highContrast", "highContrastDark"];
        const currentIndex = availableThemes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % availableThemes.length;
        setTheme(availableThemes[nextIndex]);
    }, [theme, setTheme]);

    // Initialize theme on mount
    React.useEffect(() => {
        if (!mounted) {
            setMounted(true);

            // Get stored theme or use default
            let storedTheme: Theme = getSystemTheme() || "light";
            try {
                const stored = localStorage.getItem(STORAGE_KEY);
                if (stored && tokens[stored]) {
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

    return {
        theme,
        resolvedTheme,
        systemTheme,
        setTheme,
        toggleTheme,
        toggleContrastTheme,
        cycleTheme,
        lightCycleTheme,
        contrastCycleTheme,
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
    return resolvedTheme === "highContrast" || resolvedTheme === "highContrastDark";
}

export function useIsDarkMode(): boolean {
    const { resolvedTheme } = useStandaloneTheme();
    return resolvedTheme === "dark" || resolvedTheme === "highContrastDark";
}

export function useIsLightMode(): boolean {
    const { resolvedTheme } = useStandaloneTheme();
    return resolvedTheme === "light" || resolvedTheme === "highContrast";
}
