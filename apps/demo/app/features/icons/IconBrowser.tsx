'use client';

import React, { useState, useMemo } from 'react';
import * as LucideIcons from "@c4/shad-icons";
import type {ShanIconProps} from "@c4/shad-icons";
import { useClipboard, useSearch } from "@/app/hooks";
import { SearchBar } from "@/app/ui";
import { Copy, Check } from "@c4/shad-icons";   

type IconComponentType = React.ComponentType<ShanIconProps>;

interface IconInfo {
    name: string;
    component: IconComponentType;
}

const isRenderableIcon = (maybeIcon: unknown): maybeIcon is IconComponentType => {
    if (!maybeIcon) {
        return false;
    }

    if (typeof maybeIcon === "function") {
        return true;
    }

    if (typeof maybeIcon === "object") {
        const forwardRefLike = maybeIcon as { $$typeof?: symbol };
        return typeof forwardRefLike.$$typeof === "symbol";
    }

    return false;
};

// Create icon data from all available Lucide icons
const createIconData = (): IconInfo[] => {
    try {
        const icons: IconInfo[] = [];
        
        // Extract all icon components from the LucideIcons object
        Object.entries(LucideIcons).forEach(([name, component]) => {
            // Filter out non-component exports (like default exports or utilities)
            if (
                component &&
                name !== 'default' &&
                name !== 'createLucideIcon' &&
                name !== 'Icon' &&
                !name.startsWith('_') &&
                name?.includes("Icon") &&
                isRenderableIcon(component)
            ) {
                icons.push({
                    name,
                    component
                });
            }
        });

        // Sort alphabetically by name
        return icons.sort((a, b) => a.name.localeCompare(b.name));
    } catch (error) {
        console.error('Error creating icon data:', error);
        // Return a minimal fallback set
        const fallback = (() => null) as IconComponentType;

        return [
            {
                name: 'Search',
                component: (LucideIcons.Search as IconComponentType) ?? fallback
            },
            {
                name: 'Copy',
                component: (LucideIcons.Copy as IconComponentType) ?? fallback
            },
            {
                name: 'Check',
                component: (LucideIcons.Check as IconComponentType) ?? fallback
            }
        ];
    }
};

const iconData: IconInfo[] = createIconData();
console.log('Loaded icons:', iconData.length, 'icons');
console.log('Sample icons:', iconData.slice(0, 5).map(i => i.name));

export function IconBrowser() {
    const [displayLimit, setDisplayLimit] = useState(48); // Show more icons initially

    const { query, setQuery, filteredItems } = useSearch(
        iconData,
        ['name'],
        300
    );

    // Limit displayed items for performance
    const displayedItems = useMemo(() => {
        return filteredItems.slice(0, displayLimit);
    }, [filteredItems, displayLimit]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    Icons
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    {iconData.length} carefully crafted icons for your next project
                </p>
            </div>

            {/* Search */}
            <div className="max-w-md mx-auto">
                <SearchBar
                    placeholder="Search icons..."
                    onSearch={setQuery}
                />
            </div>

            {/* Results Count */}
            <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                {query ? (
                    <>Showing {filteredItems.length} results for "{query}"</>
                ) : (
                    <>Showing {displayedItems.length} of {iconData.length} icons</>
                )}
            </div>

            {/* Icons Grid */}
            <div className="grid grid-cols-12 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12 gap-3">
                {displayedItems.map((icon) => (
                    <IconCard
                        key={icon.name}
                        icon={icon}
                    />
                ))}
            </div>

            {/* Load More Button */}
            {filteredItems.length > displayLimit && (
                <div className="text-center">
                    <button
                        onClick={() => setDisplayLimit(prev => prev + 48)}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors text-sm"
                    >
                        Show more ({filteredItems.length - displayLimit} remaining)
                    </button>
                </div>
            )}

            {/* No Results */}
            {filteredItems.length === 0 && query && (
                <div className="text-center py-12">
                    <div className="text-gray-400 dark:text-gray-600 mb-2">
                        <LucideIcons.Search className="w-12 h-12 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">
                        No icons found
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                        Try searching with different keywords.
                    </p>
                </div>
            )}
        </div>
    );
}

interface IconCardProps {
    icon: IconInfo;
}

function IconCard({ icon }: Readonly<IconCardProps>) {
    const { copied, copy } = useClipboard();
    const [hasError, setHasError] = useState(false);

    const IconComponent = icon.component;
    
    // Generate simple JSX code for copying
    const componentCode = `<${icon.name} className="w-6 h-6" />`;

    if (!IconComponent) {
        return (
            <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center">
                <span className="text-xs text-gray-500">Icon not found</span>
            </div>
        );
    }

    return (
        <div className="group relative">
            <div
                className="aspect-square bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 cursor-pointer p-3"
                onClick={() => copy(componentCode)}
                title={`Click to copy: ${componentCode}`}
            >
                <div className="flex flex-col items-center justify-center h-full">
                    <div className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ">
                        {hasError ? (
                            <div className="w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                                <span className="text-xs text-gray-500">?</span>
                            </div>
                        ) : (
                            <SafeIcon 
                                IconComponent={IconComponent} 
                                onError={() => setHasError(true)}
                                className="w-6 h-6"
                            />
                        )}
                    </div>
                    {/* <div className="text-xs text-center">
                        <div className="font-medium text-gray-900 dark:text-gray-100 truncate max-w-full">
                            {icon.name}
                        </div>
                    </div> */}
                </div>

                {/* Copy feedback */}
                {copied && (
                    <div className="absolute top-2 right-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded">
                        Copied!
                    </div>
                )}
                
                {/* Copy button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        copy(componentCode);
                    }}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700"
                    title="Copy code"
                >
                    {copied ? (
                        <Check className="w-3 h-3 text-green-600" />
                    ) : (
                        <Copy className="w-3 h-3 text-gray-600 dark:text-gray-400" />
                    )}
                </button>
            </div>
        </div>
    );
}

// Safe wrapper to prevent icon rendering crashes
function SafeIcon({ IconComponent, onError, className = "w-8 h-8" }: Readonly<{
    IconComponent: IconComponentType;
    onError?: () => void;
    className?: string;
}>) {
    if (!isRenderableIcon(IconComponent)) {
        onError?.();
        return (
            <div className={`${className} bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center`}>
                <span className="text-xs text-gray-500">?</span>
            </div>
        );
    }

    try {
        return <IconComponent className={className} />;
    } catch (error) {
        console.warn('Icon rendering error:', error);
        onError?.();
        return (
            <div className={`${className} bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center`}>
                <span className="text-xs text-gray-500">?</span>
            </div>
        );
    }
}