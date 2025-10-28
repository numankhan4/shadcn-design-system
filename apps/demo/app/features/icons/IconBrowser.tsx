'use client';

import React, {useState, useMemo} from 'react';
import {
    Searchnormal,
    Tickcircle,
    Copy,
    Add,
    Home,
    Heart,
    Star,
    User,
    Setting,
    Message,
    Call,
    Camera,
    Video,
    Music,
    Lock,
    Wallet,
    Shop,
    Facebook,
    Google,
    Document,
    Folder,
    Mobile,
    Monitor,
    Arrow,
    Edit,
    Trash,
    Eye,
    Calendar,
    Clock,
    Location,
    Global
} from '@c4/icons/react/components';
import {useClipboard, useSearch} from "@/app/hooks";
import {iconCategories} from "@/app/utils/navigation";
import {CodeBlock, FilterBar, SearchBar} from "@/app/ui";
import {generateComponentCode} from "@/app/utils/helpers";

interface IconInfo {
    name: string;
    component: React.ComponentType<any>;
    category: string;
    variants: string[];
}

// Create curated icon data for better performance (avoiding import * which loads everything)
const createIconData = (): IconInfo[] => {
    try {
        // Use a curated list of popular icons for better performance
        const curatedIcons = [
            {name: 'Add', component: Add, category: 'Interface'},
            {name: 'Home', component: Home, category: 'Navigation'},
            {name: 'Heart', component: Heart, category: 'Interface'},
            {name: 'Star', component: Star, category: 'Interface'},
            {name: 'User', component: User, category: 'Interface'},
            {name: 'Setting', component: Setting, category: 'Interface'},
            {name: 'Message', component: Message, category: 'Communication'},
            {name: 'Call', component: Call, category: 'Communication'},
            {name: 'Camera', component: Camera, category: 'Media'},
            {name: 'Video', component: Video, category: 'Media'},
            {name: 'Music', component: Music, category: 'Media'},
            {name: 'Lock', component: Lock, category: 'Security'},
            {name: 'Wallet', component: Wallet, category: 'Business'},
            {name: 'Shop', component: Shop, category: 'Business'},
            {name: 'Facebook', component: Facebook, category: 'Social'},
            {name: 'Google', component: Google, category: 'Social'},
            {name: 'Document', component: Document, category: 'Files'},
            {name: 'Folder', component: Folder, category: 'Files'},
            {name: 'Mobile', component: Mobile, category: 'System'},
            {name: 'Monitor', component: Monitor, category: 'System'},
            {name: 'Arrow', component: Arrow, category: 'Navigation'},
            {name: 'Searchnormal', component: Searchnormal, category: 'Interface'},
            {name: 'Edit', component: Edit, category: 'Interface'},
            {name: 'Trash', component: Trash, category: 'Interface'},
            {name: 'Copy', component: Copy, category: 'Interface'},
            {name: 'Eye', component: Eye, category: 'Interface'},
            {name: 'Calendar', component: Calendar, category: 'Interface'},
            {name: 'Clock', component: Clock, category: 'Interface'},
            {name: 'Location', component: Location, category: 'Navigation'},
            {name: 'Global', component: Global, category: 'Navigation'},
        ];

        return curatedIcons
            .filter(icon => icon.component) // Filter out any undefined components
            .map(icon => ({
                ...icon,
                category: categorizeIcon(icon.name),
                variants: ['linear', 'bulk', 'bold'] as const
            }));
    } catch (error) {
        console.error('Error creating icon data:', error);
        // Return a minimal fallback set
        return [
            {
                name: 'Searchnormal',
                component: Searchnormal,
                category: 'Interface',
                variants: ['linear', 'bulk', 'bold']
            },
            {name: 'Copy', component: Copy, category: 'Interface', variants: ['linear', 'bulk', 'bold']},
            {name: 'Tickcircle', component: Tickcircle, category: 'Interface', variants: ['linear', 'bulk', 'bold']},
        ];
    }
};

// Categorize icons based on their names
const categorizeIcon = (iconName: string): string => {
    const name = iconName.toLowerCase();

    // Navigation icons
    if (['home', 'arrow', 'back', 'next', 'previous', 'forward', 'direction', 'navigate', 'location', 'map', 'route', 'gps'].some(keyword => name.includes(keyword))) {
        return 'Navigation';
    }

    // Communication icons
    if (['message', 'chat', 'call', 'phone', 'mail', 'sms', 'notification', 'bell'].some(keyword => name.includes(keyword))) {
        return 'Communication';
    }

    // Media icons
    if (['video', 'music', 'audio', 'play', 'pause', 'stop', 'record', 'camera', 'image', 'gallery', 'photo'].some(keyword => name.includes(keyword))) {
        return 'Media';
    }

    // Interface icons
    if (['add', 'remove', 'edit', 'delete', 'search', 'filter', 'setting', 'menu', 'more', 'close', 'check', 'tick', 'cross'].some(keyword => name.includes(keyword))) {
        return 'Interface';
    }

    // Security icons
    if (['lock', 'unlock', 'security', 'shield', 'key', 'password', 'safe'].some(keyword => name.includes(keyword))) {
        return 'Security';
    }

    // Business icons
    if (['money', 'dollar', 'wallet', 'card', 'bank', 'shop', 'bag', 'cart', 'receipt', 'coin'].some(keyword => name.includes(keyword))) {
        return 'Business';
    }

    // Social icons
    if (['facebook', 'twitter', 'instagram', 'youtube', 'linkedin', 'github', 'google', 'apple', 'whatsapp', 'telegram'].some(keyword => name.includes(keyword))) {
        return 'Social';
    }

    // Files & Documents
    if (['document', 'file', 'folder', 'archive', 'clipboard', 'note', 'book', 'paper'].some(keyword => name.includes(keyword))) {
        return 'Files';
    }

    // System & Tools
    if (['cpu', 'monitor', 'device', 'mobile', 'computer', 'battery', 'wifi', 'bluetooth', 'usb'].some(keyword => name.includes(keyword))) {
        return 'System';
    }

    // Default category
    return 'Other';
};

const iconData: IconInfo[] = createIconData();

export function IconBrowser() {
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedVariant, setSelectedVariant] = useState('linear');
    const [displayLimit, setDisplayLimit] = useState(24); // Limit initial display for performance

    const filteredByCategory = useMemo(() => {
        if (selectedCategories.length === 0) return iconData;
        return iconData.filter(icon => selectedCategories.includes(icon.category));
    }, [selectedCategories]);

    const {query, setQuery, filteredItems} = useSearch(
        filteredByCategory,
        ['name', 'category'],
        300
    );

    // Limit displayed items for performance
    const displayedItems = useMemo(() => {
        return filteredItems.slice(0, displayLimit);
    }, [filteredItems, displayLimit]);

    const categoryOptions = iconCategories.map(category => ({
        label: category,
        value: category,
    }));

    return (
        <div className="space-y-6">
            {/* Search and Filters */}
            <div className="space-y-4">
                <SearchBar
                    placeholder="Search icons by name..."
                    onSearch={setQuery}
                    className="max-w-md"
                />

                <FilterBar
                    title="Filter by category:"
                    options={categoryOptions}
                    selected={selectedCategories}
                    onSelectionChange={setSelectedCategories}
                />

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Icon Variant:
                    </label>
                    <div className="flex gap-2">
                        {['linear', 'bulk', 'bold'].map((variant) => (
                            <button

                                key={variant}
                                onClick={() => setSelectedVariant(variant)}
                                className={`px-3 py-1 text-xs font-medium rounded-md border transition-colors ${
                                    selectedVariant === variant
                                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border-blue-300 dark:border-blue-700'
                                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700'
                                }`}
                            >
                                {variant.charAt(0).toUpperCase() + variant.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results Count */}
            <div className="text-sm text-gray-600 dark:text-gray-400">
                Showing {displayedItems.length} of {filteredItems.length} icons
                {query && ` for "${query}"`}
            </div>

            {/* Icons Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
                {displayedItems.map((icon) => (
                    <IconCard
                        key={icon.name}
                        icon={icon}
                        variant={selectedVariant}
                    />
                ))}
            </div>

            {/* Load More Button */}
            {filteredItems.length > displayLimit && (
                <div className="text-center">
                    <button
                        onClick={() => setDisplayLimit(prev => prev + 24)}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                    >
                        Load More ({filteredItems.length - displayLimit} remaining)
                    </button>
                </div>
            )}

            {filteredItems.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-gray-400 dark:text-gray-600 mb-2">
                        <Searchnormal className="w-12 h-12 mx-auto"/>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">
                        No icons found
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                        Try adjusting your search or filter criteria.
                    </p>
                </div>
            )}
        </div>
    );
}

interface IconCardProps {
    icon: IconInfo;
    variant: string;
}

function IconCard({icon, variant}: Readonly<IconCardProps>) {
    const {copied, copy} = useClipboard();
    const [showCode, setShowCode] = useState(false);
    const [hasError, setHasError] = useState(false);

    const IconComponent = icon.component;
    const componentCode = generateComponentCode(icon.name, {variant});

    if (!IconComponent) {
        return (
            <div
                className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center">
                <span className="text-xs text-gray-500">Icon not found</span>
            </div>
        );
    }

    return (
        <div className="group relative">
            <div
                className="aspect-square bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 cursor-pointer"
                onClick={() => setShowCode(!showCode)}
            >
                <div className="p-4 flex flex-col items-center justify-center h-full">
                    <div
                        className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {hasError ? (
                            <div
                                className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                                <span className="text-xs text-gray-500">?</span>
                            </div>
                        ) : (
                            <IconComponent className="w-8 h-8"/>
                        )}
                    </div>
                    <div className="mt-2 text-xs text-center">
                        <div className="font-medium text-gray-900 dark:text-gray-100 truncate">
                            {icon.name}
                        </div>
                        <div className="text-gray-500 dark:text-gray-400 truncate">
                            {icon.category}
                        </div>
                    </div>
                </div>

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
                        <Tickcircle className="w-3 h-3 text-green-600"/>
                    ) : (
                        <Copy className="w-3 h-3 text-gray-600 dark:text-gray-400"/>
                    )}
                </button>
            </div>

            {/* Code preview */}
            {showCode && (
                <div className="absolute top-full left-0 right-0 z-10 mt-2">
                    <CodeBlock
                        code={componentCode}
                        title={`${icon.name} Usage`}
                        showCopy={true}
                        className="shadow-lg"
                    />
                </div>
            )}
        </div>
    );
}

// Safe wrapper to prevent icon rendering crashes
function SafeIcon({IconComponent, variant, onError, className = "w-8 h-8"}: Readonly<{
    IconComponent: React.ComponentType<any>;
    variant?: string;
    onError?: () => void;
    className?: string;
}>) {
    try {
        return <IconComponent className={className} variant={variant}/>;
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