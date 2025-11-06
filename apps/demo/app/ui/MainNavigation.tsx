'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Badge, ThemeSwitcher } from '@c4/reactui';
import { NavigationLink } from './Layout';
import { mainNavigation, type NavItem } from '@/app/utils/navigation';
import { ThemeCustomizer } from '@/app/componentss/customizer'


import { NavigationLoader } from './Loading';
import { useNavigation } from "@/app/hooks";

export function MainNavigation() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { isNavigating, startNavigation } = useNavigation();
    

    return (
        <nav className="bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 shadow-sm border-b">
            {isNavigating && <NavigationLoader isLoading={isNavigating} />}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="shrink-0 flex items-center">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <span className="text-primary-foreground font-bold text-lg">C4</span>
                            </div>
                            <span className="ml-3 text-xl font-semibold text-foreground">
                                Design System
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        {mainNavigation.map((item: NavItem) => (
                            <NavigationLink
                                key={item.href}
                                href={item.href}
                                className="md:inline-block md:w-auto md:px-4 "
                                activeClassName="text-primary bg-primary/20"
                                onNavigationStart={startNavigation}
                            >
                                <div className="flex items-center gap-2 ">
                                    <span>{item.name}</span>
                                    {item.badge && (
                                        <Badge variant="secondary" className="text-xs min-w-2xs">
                                            {item.badge}
                                        </Badge>
                                    )}
                                </div>
                            </NavigationLink>
                        ))}
                    </div>

                    {/* Theme Switcher & Mobile Menu Button */}
                    <div className="flex items-center gap-2">
                        <ThemeSwitcher />

                            <ThemeCustomizer />


                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
                            aria-label="Toggle mobile menu"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t py-4">
                        <div className="space-y-1">
                            {mainNavigation.map((item: NavItem) => (
                                <NavigationLink
                                    key={item.href}
                                    href={item.href}
                                    className="block"
                                    onNavigationStart={() => {
                                        startNavigation();
                                        setMobileMenuOpen(false);
                                    }}
                                >
                                    <div className="flex items-center justify-between">
                                        <span>{item.name}</span>
                                        {item.badge && (
                                            <Badge variant="secondary" className="text-xs">
                                                {item.badge}
                                            </Badge>
                                        )}
                                    </div>
                                    {item.description && (
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {item.description}
                                        </p>
                                    )}
                                </NavigationLink>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}