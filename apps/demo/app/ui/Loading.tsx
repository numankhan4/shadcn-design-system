'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner({ size = 'md', className = '' }: Readonly<LoadingSpinnerProps>) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6', 
    lg: 'w-8 h-8'
  };

  return (
    <div className={`animate-spin rounded-full border-2 border-muted border-t-primary ${sizeClasses[size]} ${className}`} />
  );
}

interface PageLoaderProps {
  children: React.ReactNode;
}

export function PageLoader({ children }: Readonly<PageLoaderProps>) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(true);
    
    // Simulate loading delay and then hide loader
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <LoadingSpinner size="lg" />
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground">Loading...</h3>
            <p className="text-sm text-muted-foreground">Please wait while we load the page</p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

interface NavigationLoaderProps {
  isLoading: boolean;
}

export function NavigationLoader({ isLoading }: Readonly<NavigationLoaderProps>) {
  if (!isLoading) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-muted z-50">
      <div className="h-full bg-primary animate-pulse" 
           style={{
             background: 'linear-gradient(90deg, transparent, currentColor, transparent)',
             animation: 'shimmer 1.5s ease-in-out infinite'
           }} />
    </div>
  );
}

interface LoadingOverlayProps {
  isLoading: boolean;
  message?: string;
}

export function LoadingOverlay({ isLoading, message = 'Loading...' }: Readonly<LoadingOverlayProps>) {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-card border rounded-lg shadow-lg p-6 flex flex-col items-center gap-4 min-w-[200px]">
        <LoadingSpinner size="lg" />
        <p className="text-foreground font-medium">{message}</p>
      </div>
    </div>
  );
}