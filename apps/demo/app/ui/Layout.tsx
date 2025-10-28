'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Badge } from '@c4/reactui';
import React from "react";

interface NavigationLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  onNavigationStart?: () => void;
}

export function NavigationLink({ 
  href, 
  children, 
  className = '', 
  activeClassName = 'text-primary bg-primary/10',
  onNavigationStart
}: Readonly<NavigationLinkProps>) {
  const pathname = usePathname();
  const router = useRouter();
  const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname !== href) {
      onNavigationStart?.();
      router.push(href);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors
        ${isActive 
          ? activeClassName 
          : 'text-foreground/70 hover:text-foreground hover:bg-accent'
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
}


interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, badge, children }: Readonly<PageHeaderProps>) {
  return (
    <div className="border-b pb-6 mb-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-foreground">
              {title}
            </h1>
            {badge && (
              <Badge variant="secondary">
                {badge}
              </Badge>
            )}
          </div>
          {description && (
            <p className="mt-2 text-lg text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {children && (
          <div className="flex items-center gap-3">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ title, description, children, className = '' }: Readonly<SectionProps>) {
  return (
    <section className={`mb-12 ${className}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          {title}
        </h2>
        {description && (
          <p className="text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

interface GridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4;
  gap?: 4 | 6 | 8;
  className?: string;
}

export function Grid({ children, cols = 3, gap = 6, className = '' }: Readonly<GridProps>) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const gridGap = {
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-8',
  };

  return (
    <div className={`grid ${gridCols[cols]} ${gridGap[gap]} ${className}`}>
      {children}
    </div>
  );
}