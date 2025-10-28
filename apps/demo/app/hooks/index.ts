'use client';

import {useState, useCallback, useEffect} from 'react';
import {usePathname} from 'next/navigation';

import {useTheme as useReactTheme} from '@c4/reactui';
import {debounce} from "@/app/utils/helpers";

/**
 * Hook for managing search functionality
 */
export function useSearch<T>(
    items: T[],
    searchKeys: (keyof T)[],
    debounceMs = 300
) {
    const [query, setQuery] = useState('');
    const [filteredItems, setFilteredItems] = useState<T[]>(items);

    const debouncedSearch = useCallback(
        debounce((searchQuery: string) => {
            if (!searchQuery.trim()) {
                setFilteredItems(items);
                return;
            }

            const lowercaseQuery = searchQuery.toLowerCase();
            const filtered = items.filter(item =>
                searchKeys.some(key => {
                    const value = item[key];
                    if (typeof value === 'string') {
                        return value.toLowerCase().includes(lowercaseQuery);
                    }
                    return false;
                })
            );
            setFilteredItems(filtered);
        }, debounceMs),
        [items, searchKeys, debounceMs]
    );

    useEffect(() => {
        debouncedSearch(query);
    }, [query, debouncedSearch]);

    useEffect(() => {
        setFilteredItems(items);
    }, [items]);

    return {
        query,
        setQuery,
        filteredItems,
        resultCount: filteredItems.length,
    };
}

/**
 * Hook for managing clipboard operations
 */
export function useClipboard(timeout = 2000) {
    const [copied, setCopied] = useState(false);

    const copy = useCallback(async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), timeout);
            return true;
        } catch (error) {
            console.error('Failed to copy to clipboard:', error);
            return false;
        }
    }, [timeout]);

    return {copied, copy};
}

/**
 * Hook for managing local storage state
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            if (typeof window !== 'undefined') {
                const item = window.localStorage.getItem(key);
                return item ? JSON.parse(item) : initialValue;
            }
            return initialValue;
        } catch (error) {
            console.error(`Error loading localStorage key "${key}":`, error);
            return initialValue;
        }
    });

    const setValue = useCallback((value: T | ((val: T) => T)) => {
        try {
            setStoredValue(currentValue => {
                const valueToStore = value instanceof Function ? value(currentValue) : value;
                if (typeof window !== 'undefined') {
                    window.localStorage.setItem(key, JSON.stringify(valueToStore));
                }
                return valueToStore;
            });
        } catch (error) {
            console.error(`Error setting localStorage key "${key}":`, error);
        }
    }, [key]);

    return [storedValue, setValue] as const;
}

/**
 * Hook for managing theme preferences using @c4/design-tokens package
 */
export function useTheme() {
    const {currentTheme, setTheme, availableThemes} = useReactTheme();
    const toggleTheme = useCallback(() => {
        const idx = availableThemes.indexOf(currentTheme);
        const next = availableThemes[(idx + 1) % availableThemes.length];
        setTheme(next);
    }, [availableThemes, currentTheme, setTheme]);
    return {theme: currentTheme, setTheme, toggleTheme, availableThemes};
}

/**
 * Hook for managing navigation loading state
 */
export function useNavigation() {
    const [isNavigating, setIsNavigating] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        // Reset navigation state when pathname changes
        setIsNavigating(false);
    }, [pathname]);

    const startNavigation = useCallback(() => {
        setIsNavigating(true);
    }, []);

    const endNavigation = useCallback(() => {
        setIsNavigating(false);
    }, []);

    return {
        isNavigating,
        startNavigation,
        endNavigation
    };
}