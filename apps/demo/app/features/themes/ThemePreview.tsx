'use client';

import type {JSX} from 'react';

import {useState} from 'react';
import {Button, Input, Badge, Card, CardHeader, CardContent, CardTitle} from '@c4/reactui';
import {
    Heart,
    Star,
    Searchnormal,
    User
} from '@c4/icons/react/components';
import {CodeBlock} from "@/app/ui";

interface ComponentPreview {
    name: string;
    description: string;
    component: React.ReactNode;
    code: string;
}

export function ThemePreview() {
    const [activeTab, setActiveTab] = useState('components');

    const componentPreviews: ComponentPreview[] = [
        {
            name: 'Buttons',
            description: 'ReactUI button components with theme-aware styling',
            component: (
                <div className="flex flex-wrap gap-3">
                    <Button variant="default">Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button disabled>Disabled</Button>
                </div>
            ),
            code: `import { Button } from '@c4/reactui';

<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>`
        },
        {
            name: 'Form Elements',
            description: 'ReactUI input components with theme-aware styling',
            component: (
                <div className="space-y-4 max-w-md">
                    <Input
                        type="email"
                        placeholder="Enter your email"
                    />
                    <Input
                        type="text"
                        placeholder="Search..."
                    />
                    <Input
                        type="text"
                        placeholder="Disabled input"
                        disabled
                    />
                </div>
            ),
            code: `import { Input } from '@c4/reactui';

<Input 
  type="email"
  placeholder="Enter your email"
/>
<Input 
  type="text"
  placeholder="Search..."
/>
<Input 
  type="text"
  placeholder="Disabled input"
  disabled
/>`
        },
        {
            name: 'Badges & Status',
            description: 'ReactUI badges with different variants',
            component: (
                <div className="flex flex-wrap gap-3">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="outline">Outline</Badge>
                </div>
            ),
            code: `<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>`
        },
        {
            name: 'Cards',
            description: 'ReactUI card components with theme-aware styling',
            component: (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                    <User className="w-5 h-5 text-primary"/>
                                </div>
                                <div>
                                    <CardTitle>John Doe</CardTitle>
                                    <p className="text-sm text-muted-foreground">Software Engineer</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                Building amazing user experiences with modern web technologies.
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Notifications</CardTitle>
                                <Star className="w-5 h-5 text-muted-foreground"/>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm">
                                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                                    <span className="text-muted-foreground">New message received</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span className="text-muted-foreground">Task completed</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            ),
            code: `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p className="text-muted-foreground">Card content goes here.</p>
  </CardContent>
</Card>`
        },
        {
            name: 'Interactive Elements',
            description: 'ReactUI button components with icons',
            component: (
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Button variant="default" size="sm" className="gap-2">
                            <Heart className="w-4 h-4"/>
                            Like
                        </Button>
                        <Button variant="default" size="sm" className="gap-2">
                            <Star className="w-4 h-4"/>
                            Favorite
                        </Button>
                        <Button variant="default" size="sm" className="gap-2">
                            Share
                            <Searchnormal className="w-4 h-4"/>
                        </Button>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="gap-2">
                            <User className="w-4 h-4"/>
                            Settings
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2">
                            <Star className="w-4 h-4"/>
                            Notifications
                        </Button>
                    </div>
                </div>
            ),
            code: `<Button variant="default" size="sm" className="gap-2">
  <Heart className="w-4 h-4" />
  Like
</Button>
<Button variant="ghost" size="sm" className="gap-2">
  <User className="w-4 h-4" />
  Settings
</Button>`
        }
    ];

    const tabs = [
        {id: 'components', label: 'Components', count: componentPreviews.length},
        {id: 'colors', label: 'Colors', count: 6},
        {id: 'typography', label: 'Typography', count: 5},
    ];

    return (
        <div className="space-y-6">
            {/* Theme Info */}
            <Card>
                <CardHeader>
                    <CardTitle>ReactUI Component Showcase</CardTitle>
                    <p className="text-muted-foreground">
                        See how ReactUI components look and feel with different themes from @c4/design-tokens.
                    </p>
                </CardHeader>
            </Card>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="-mb-px flex space-x-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                py-2 px-1 border-b-2 font-medium text-sm transition-colors
                ${activeTab === tab.id
                                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                            }
              `}
                        >
                            {tab.label}
                            {tab.count && (
                                <span
                                    className="ml-2 py-0.5 px-2 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                  {tab.count}
                </span>
                            )}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div className="space-y-8">
                {activeTab === 'components' && (
                    <div className="space-y-8">
                        {componentPreviews.map((preview, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
                            >
                                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        {preview.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                        {preview.description}
                                    </p>
                                </div>

                                <div className="p-6">
                                    {preview.component}
                                </div>

                                <div className="px-6 pb-6">
                                    <CodeBlock
                                        code={preview.code}
                                        language="tsx"
                                        title={`${preview.name} Code`}
                                        showCopy
                                        className="bg-gray-50 dark:bg-gray-900"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'colors' && <ColorSystemPreview/>}
                {activeTab === 'typography' && <TypographyPreview/>}
            </div>
        </div>
    );
}

function ColorSystemPreview() {
    const colorPalette = [
        {name: 'Primary', colors: ['#EBF8FF', '#BEE3F8', '#90CDF4', '#63B3ED', '#4299E1', '#3182CE']},
        {name: 'Secondary', colors: ['#F7FAFC', '#EDF2F7', '#E2E8F0', '#CBD5E0', '#A0AEC0', '#718096']},
        {name: 'Success', colors: ['#F0FFF4', '#C6F6D5', '#9AE6B4', '#68D391', '#48BB78', '#38A169']},
        {name: 'Warning', colors: ['#FFFBEB', '#FEF5E7', '#FEEBC8', '#F6E05E', '#ECC94B', '#D69E2E']},
        {name: 'Danger', colors: ['#FED7D7', '#FEB2B2', '#FC8181', '#F56565', '#E53E3E', '#C53030']},
        {name: 'Info', colors: ['#E6FFFA', '#B2F5EA', '#81E6D9', '#4FD1C7', '#38B2AC', '#319795']},
    ];

    return (
        <div className="space-y-6">
            {colorPalette.map((group) => (
                <div key={group.name}
                     className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        {group.name} Colors
                    </h3>
                    <div className="grid grid-cols-6 gap-2">
                        {group.colors.map((color, index) => (
                            <div key={index} className="text-center">
                                <div
                                    className="w-full h-16 rounded-lg border border-gray-200 dark:border-gray-600 mb-2"
                                    style={{backgroundColor: color}}
                                ></div>
                                <div className="text-xs font-mono text-gray-600 dark:text-gray-400">
                                    {color}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

function TypographyPreview() {
    const typographyStyles = [
        {name: 'Heading 1', element: 'h1', className: 'text-4xl font-bold'},
        {name: 'Heading 2', element: 'h2', className: 'text-3xl font-semibold'},
        {name: 'Heading 3', element: 'h3', className: 'text-2xl font-semibold'},
        {name: 'Body Large', element: 'p', className: 'text-lg'},
        {name: 'Body Regular', element: 'p', className: 'text-base'},
        {name: 'Body Small', element: 'p', className: 'text-sm'},
        {name: 'Caption', element: 'span', className: 'text-xs text-gray-500 dark:text-gray-400'},
    ];

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Typography System
            </h3>

            <div className="space-y-4">
                {typographyStyles.map((style) => {
                    const Element = style.element as keyof JSX.IntrinsicElements;
                    return (
                        <div key={style.name} className="flex items-baseline gap-6">
                            <div className="w-24 text-sm text-gray-500 dark:text-gray-400 font-medium">
                                {style.name}
                            </div>
                            <Element className={`${style.className} text-gray-900 dark:text-gray-100`}>
                                The quick brown fox jumps over the lazy dog
                            </Element>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}