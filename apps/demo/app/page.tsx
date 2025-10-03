
'use client';

import { StandaloneThemeSwitcher } from '@c4/reactui';
import {
  ComponentShowcase,
  CustomizationExamples,
  ThemeDemo,
  UsageGuide
} from '../components/showcase';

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
              className="text-foreground/60 hover:text-foreground transition-colors"
            >
              Components
            </button>
            <button 
              onClick={() => document.getElementById('customization')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground/60 hover:text-foreground transition-colors"
            >
              Customization
            </button>
            <button 
              onClick={() => document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground/60 hover:text-foreground transition-colors"
            >
              Themes
            </button>
            <button 
              onClick={() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground/60 hover:text-foreground transition-colors"
            >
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
        <section className="text-center py-12 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            I2C Design System
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive design system built with React, TypeScript, and Tailwind CSS. 
            Featuring beautiful themes based on your brand colors and 35+ customizable components.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button 
              onClick={() => document.getElementById('components')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              View Components
            </button>
            <button 
              onClick={() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Get Started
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
