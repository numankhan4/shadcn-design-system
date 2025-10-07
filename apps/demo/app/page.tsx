
'use client';

import { StandaloneThemeSwitcher } from '@c4/reactui';
import {
  ComponentShowcase,
  CustomizationExamples,
  ThemeDemo,
  UsageGuide
} from '../components/showcase';
import {
  Component,
  Setting,
  Colorssquare,
  Book,
  Star,
  Arrowright,
  Eye
} from '@c4/icons/react/components';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">I2C</span>
              </div>
              <span className="font-bold text-lg">Design System</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <button 
              onClick={() => document.getElementById('components')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground/60 hover:text-foreground transition-colors flex items-center gap-2"
            >
              <Component className="w-4 h-4" />
              Components
            </button>
            <button 
              onClick={() => document.getElementById('customization')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground/60 hover:text-foreground transition-colors flex items-center gap-2"
            >
              <Setting className="w-4 h-4" />
              Customization
            </button>
            <button 
              onClick={() => document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground/60 hover:text-foreground transition-colors flex items-center gap-2"
            >
              <Colorssquare className="w-4 h-4" />
              Themes
            </button>
            <button 
              onClick={() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground/60 hover:text-foreground transition-colors flex items-center gap-2"
            >
              <Book className="w-4 h-4" />
              Usage Guide
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <StandaloneThemeSwitcher />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {/* Hero Section */}
        <section className="text-center py-12 space-y-6">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-2xl">I2C</span>
                </div>
              </div>
              <div className="absolute -top-2 -right-2">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            I2C Design System
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive design system built with React, TypeScript, and Tailwind CSS. 
            Featuring beautiful themes, 990+ icons, and 35+ customizable components.
          </p>
          
          {/* Feature highlights */}
          <div className="flex justify-center gap-8 py-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Component className="w-4 h-4" />
              <span>35+ Components</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              <span>990+ Icons</span>
            </div>
            <div className="flex items-center gap-2">
              <Colorssquare className="w-4 h-4" />
              <span>Multiple Themes</span>
            </div>
          </div>
          
          <div className="flex justify-center gap-4 pt-4">
            <button 
              onClick={() => document.getElementById('components')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring gap-2"
            >
              <Eye className="w-4 h-4" />
              View Components
            </button>
            <button 
              onClick={() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring gap-2"
            >
              <Book className="w-4 h-4" />
              Get Started
              <Arrowright className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Navigation Sections */}
        <div className="space-y-16">
          <section id="components">
            <ComponentShowcase />
          </section>

          <section id="customization">
            <CustomizationExamples />
          </section>

          <section id="themes">
            <ThemeDemo />
          </section>

          <section id="guide">
            <UsageGuide />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 mt-16">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2024 I2C Design System. Built with React, TypeScript, and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
