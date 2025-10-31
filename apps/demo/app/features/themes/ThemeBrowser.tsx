'use client';

import React, {useState} from 'react';
import {Button, Badge, Card, CardContent, CardDescription, CardHeader, CardTitle} from '@c4/reactui';

import {Sun, Moon, Monitor} from '@c4/shad-icons';
import {useTheme} from "@/app/hooks";
import {CodeBlock} from "@/app/ui";

interface ThemeConfig {
    id: string;
    name: string;
    description: string;
    icon: any;
    preview: React.ReactNode;
}

// Available themes are defined locally in themeConfigs
const availableThemes = ['light', 'dark', 'contrast', 'highContrast', 'highContrastDark'];

const themeConfigs: ThemeConfig[] = [
    {
        id: 'light',
        name: 'Light Theme',
        description: 'Clean and bright theme perfect for daytime use with your brand colors',
        icon: Sun,
        preview: (
            <div className="p-4 bg-background rounded-lg border border-border">
                <div className="space-y-2">
                    <div className="w-full h-2 bg-primary rounded"></div>
                    <div className="w-3/4 h-2 bg-secondary rounded"></div>
                    <div className="w-1/2 h-2 bg-accent rounded"></div>
                </div>
            </div>
        )
    },
    {
        id: 'dark',
        name: 'Dark Theme',
        description: 'Elegant dark theme for reduced eye strain with brand consistency',
        icon: Moon,
        preview: (
            <div className="p-4 bg-background rounded-lg border border-border">
                <div className="space-y-2">
                    <div className="w-full h-2 bg-primary rounded"></div>
                    <div className="w-3/4 h-2 bg-secondary rounded"></div>
                    <div className="w-1/2 h-2 bg-accent rounded"></div>
                </div>
            </div>
        )
    },
    // {
    //     id: 'contrast',
    //     name: 'High Contrast Theme',
    //     description: 'WCAG AAA compliant high contrast theme for maximum accessibility',
    //     icon: Monitor,
    //     preview: (
    //         <div className="p-4 bg-background rounded-lg border-2 border-border">
    //             <div className="space-y-2">
    //                 <div className="w-full h-2 bg-primary rounded"></div>
    //                 <div className="w-3/4 h-2 bg-secondary rounded"></div>
    //                 <div className="w-1/2 h-2 bg-accent rounded"></div>
    //             </div>
    //         </div>
    //     )
    // },
    {
        id: 'highContrast',
        name: 'High Contrast Light Theme',
        description: 'Light theme with enhanced contrast for better visibility',
        icon: Monitor,
        preview: (
            <div className="p-4 bg-background rounded-lg border-2 border-border">
                <div className="space-y-2">
                    <div className="w-full h-2 bg-primary rounded"></div>
                    <div className="w-3/4 h-2 bg-secondary rounded"></div>
                    <div className="w-1/2 h-2 bg-accent rounded"></div>
                </div>
            </div>
        )
    },
    {
        id: 'highContrastDark',
        name: 'High Contrast Dark Theme',
        description: 'Dark theme with enhanced contrast for better visibility',
        icon: Monitor,
        preview: (
            <div className="p-4 bg-background rounded-lg border-2 border-border">
                <div className="space-y-2">
                    <div className="w-full h-2 bg-primary rounded"></div>
                    <div className="w-3/4 h-2 bg-secondary rounded"></div>
                    <div className="w-1/2 h-2 bg-accent rounded"></div>
                </div>
            </div>
        )
    }
];


export function ThemeBrowser() {
    const [selectedTheme, setSelectedTheme] = useState<ThemeConfig | null>(themeConfigs[0]);
    const {setTheme} = useTheme();

    const handleThemeSelect = (themeConfig: ThemeConfig) => {
        setTheme(themeConfig.id);
        setSelectedTheme(themeConfig);
    };

    const getThemeIcon = (themeId: string) => {
        const config = themeConfigs.find(t => t.id === themeId);
        if (config) {
            const IconComponent = config.icon;
            return <IconComponent className="w-5 h-5"/>;
        }
        return <Monitor className="w-5 h-5"/>;
    };

    return (
        <div className="space-y-8">
            {/* Theme Selection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {themeConfigs.map((themeConfig) => (
                    <ThemeCard
                        key={themeConfig.id}
                        config={themeConfig}
                        isActive={selectedTheme?.id === themeConfig.id}
                        onSelect={() => handleThemeSelect(themeConfig)}
                        icon={getThemeIcon(themeConfig.id)}
                    />
                ))}
            </div>

            {/* Current Theme Details */}
            <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                    <Monitor className="w-6 h-6 text-primary"/>
                    <CardTitle className="text-xl">
                        Current Theme: {selectedTheme?.name || 'Light Theme'}
                    </CardTitle>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Theme Preview */}
                    <div>
                        <h3 className="text-lg font-medium mb-3">
                            Theme Preview
                        </h3>
                        <div className="p-4 border rounded-lg">
                            {selectedTheme?.preview}
                        </div>
                    </div>

                    {/* Usage Example */}
                    <div>
                        <h3 className="text-lg font-medium mb-3">
                            Usage Example
                        </h3>
                        <CodeBlock
                            code={`// Switch theme by setting data-theme
document.documentElement.setAttribute('data-theme', 'dark');
// or 'light', 'contrast', etc.
`}
                            language="typescript"
                            title="Theme Usage with Design Tokens"
                            showCopy
                        />
                    </div>
                </div>
            </Card>

            {/* Available Themes Documentation */}
            <Card className="p-6">
                <CardHeader>
                    <CardTitle>Available Themes</CardTitle>
                    <CardDescription>
                        Choose from {availableThemes.length} professionally designed themes.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-3">
                        {availableThemes.map((themeName) => (
                            <div key={themeName} className="flex items-center gap-3 p-3 border rounded-lg">
                                {getThemeIcon(themeName)}
                                <div>
                                    <Badge variant="secondary" className="mb-1">{themeName}</Badge>
                                    <p className="text-sm text-muted-foreground">
                                        {themeConfigs.find(t => t.id === themeName)?.description || 'Theme'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

interface ThemeCardProps {
    config: ThemeConfig;
    isActive: boolean;
    onSelect: () => void;
    icon: React.ReactNode;
}

function ThemeCard({config, isActive, onSelect, icon}: Readonly<ThemeCardProps>) {
    return (
        <div
            className={`
        relative cursor-pointer rounded-lg border-2 transition-all duration-200
        ${isActive
                ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800'
            }
      `}
            onClick={onSelect}
        >
            {isActive && (
                <div
                    className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
            )}

            <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                    {icon}
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {config.name}
                    </h3>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {config.description}
                </p>

                {config.preview}

                <Button
                    variant={isActive ? "default" : "outline"}
                    size="sm"
                    className="w-full mt-4"
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect();
                    }}
                >
                    {isActive ? 'Current Theme' : 'Apply Theme'}
                </Button>
            </div>
        </div>
    );
}

