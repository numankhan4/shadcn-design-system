'use client'

// React Imports
import { useState, useEffect, use } from 'react'

// Third-party Imports
import { Palette, X } from '@c4/shad-icons'
import Shepherd from 'shepherd.js'
import { offset } from '@floating-ui/dom'
import 'shepherd.js/dist/css/shepherd.css'

// Component Imports
import ThemeControlPanel from './ThemeControlPanel'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose, Button } from '../index'

// Styles Imports
import './shepherd.css'
import { useSettings } from '../../hooks/useSettings'

export default function ThemeCustomizer() {
  // States
  const [open, setOpen] = useState(false)
  const { settings } = useSettings()

  useEffect(() => {
    // Initialize the tour
    const tour = new Shepherd.Tour({
      useModalOverlay: true,
      defaultStepOptions: {
        classes: 'shadow-md rounded-lg',
        cancelIcon: {
          enabled: true
        }
      }
    })

    // Add steps to the tour
    tour.addStep({
      id: 'theme-customizer-intro',
      title: 'shadcn/ui Theme Generator 🤩',
      text: 'Transform your shadcn components in real time—customize, save, and ship stunning interfaces faster than ever.',
      attachTo: {
        element: '[data-tour="theme-customizer"]',
        on: 'bottom'
      },
      floatingUIOptions: {
        middleware: [offset(10)]
      },
      buttons: [
        {
          text: 'Skip',
          action: tour.complete,
          classes: 'shepherd-button-secondary'
        },
        {
          text: 'Start Customizing',
          action: () => {
            setOpen(true)
            tour.complete()
          }
        }
      ]
    })

    // Start the tour if it hasn't been shown before
    const hasSeenTour = localStorage.getItem('theme-customizer-tour-completed')

    if (!hasSeenTour) {
      tour.start()
      tour.on('complete', () => {
        localStorage.setItem('theme-customizer-tour-completed', 'true')
      })
    }

    return () => {
      tour.complete()
    }
  }, [])

  useEffect(() => {
    if (!open) return;
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const mode = settings?.mode || 'light';
    root.setAttribute("data-theme", mode);
    root.classList.remove('light', 'dark', 'system');
    // Add class for the current theme
    root.classList.add(mode);
    
    // Only apply styles if mode is 'light' or 'dark' (not 'system')
    const themeMode = mode === 'system' ? 'light' : mode;
    const styles = settings?.theme?.styles?.[themeMode as 'light' | 'dark'];
    
    if (styles) {
      Object.entries(styles).forEach(([key, value]) => {
        if (typeof value === 'string') {
          root.style.setProperty(`--${key}`, value);
          if (key === 'radius') {
            root.style.setProperty(`--radius-none`, `0px`);
            root.style.setProperty(`--radius-xs`, `calc(${value} - 4px)`);
            root.style.setProperty(`--radius-sm`, `calc(${value} - 2px)`);
            root.style.setProperty(`--radius-md`, `${value}`);
            root.style.setProperty(`--radius-lg`, `calc(${value} + 2px)`);
            root.style.setProperty(`--radius-xl`, `calc(${value} + 4px)`);
            root.style.setProperty(`--radius-rounded`, `9999px`);
          }
        }
      });
    }
  }, [open, settings]);

  // Sync theme changes with Storybook global state
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const mode = settings?.mode === 'system' ? 'light' : settings?.mode || 'light';
    const themeMode = mode as 'light' | 'dark';
    const styles = settings?.theme?.styles?.[themeMode];

    if (!styles) return;

    // Send postMessage to update Storybook
    window.postMessage({
      type: 'THEME_CUSTOMIZER_CHANGE',
      theme: mode,
      styles: styles
    }, '*');

    console.log('📤 Sent theme change:', { theme: mode, styles });
  }, [settings?.mode, settings?.theme?.styles]);

  return (
    <Sheet open={open} modal={false}>
      <SheetTrigger asChild onClick={() => setOpen(true)}>
        <Button className='cursor-pointer' aria-label='Theme customizer' data-tour='theme-customizer'>
          <Palette className='h-4 w-4' />
        </Button>
      </SheetTrigger>
      <SheetContent className='h-full w-full gap-0 sm:max-w-[400px] [&>button]:hidden'>
        <SheetHeader className='min-h-(--header-height) flex-row items-center justify-between border-b border-dashed px-6'>
          <SheetTitle>Theme Customizer</SheetTitle>
          <SheetClose
            className='hover:bg-muted flex size-7 cursor-pointer items-center justify-center rounded transition-colors'
            onClick={() => { setOpen(false) }}
          >
            <X className='size-4' />
          </SheetClose>
        </SheetHeader>
        <ThemeControlPanel />
      </SheetContent>
    </Sheet>
  )
}
