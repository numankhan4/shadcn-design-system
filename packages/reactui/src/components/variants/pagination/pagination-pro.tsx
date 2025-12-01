import * as React from 'react';
import { useState } from 'react';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../../ui/pagination';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { ChevronLeft, ChevronRight } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Context for sharing pagination state between components
const PaginationProContext = React.createContext<{
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  totalItems?: number;
}>({
  currentPage: 1,
  totalPages: 1,
  onPageChange: () => {},
});

// Base interfaces
export interface PaginationProBaseProps {
  /** Current active page */
  currentPage: number;
  /** Total number of pages */
  totalPages: number;
  /** Callback when page changes */
  onPageChange: (page: number) => void;
  /** Current page size */
  pageSize?: number;
  /** Total number of items */
  totalItems?: number;
}

export interface PaginationProGroupProps extends PaginationProBaseProps {
  /** Layout direction */
  direction?: 'vertical' | 'horizontal';
  /** Alignment of components */
  align?: 'start' | 'center' | 'end' | 'between';
  /** Gap between components */
  gap?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export interface PaginationProNavigationProps {
  /** Number of page links to show around current page */
  siblingCount?: number;
  /** Show compact navigation (prev/next only) */
  compact?: boolean;
  className?: string;
}

export interface PaginationProPageSizeProps {
  /** Available page sizes */
  pageSizes?: number[];
  /** Callback when page size changes */
  onPageSizeChange?: (pageSize: number) => void;
  className?: string;
}

export interface PaginationProGoToPageProps {
  /** Callback when go to page is triggered */
  onGoToPage?: (page: number) => void;
  className?: string;
}

export interface PaginationProInfoProps {
  /** Show total items count */
  showTotal?: boolean;
  /** Show current range (e.g., "Showing 1-10 of 100") */
  showRange?: boolean;
  /** Custom format for the info text */
  format?: (currentPage: number, pageSize: number, totalItems: number, totalPages: number) => string;
  className?: string;
}

// Atomic Components
export const PaginationProNavigation = React.forwardRef<
  HTMLDivElement,
  PaginationProNavigationProps
>(({ siblingCount = 1, compact = false, className, ...props }, ref) => {
  const { currentPage, totalPages, onPageChange } = React.useContext(PaginationProContext);

  const getPageNumbers = () => {
    const pages = [];
    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 2;

    // Always show first page
    if (leftSiblingIndex > 1) {
      pages.push(1);
      if (shouldShowLeftDots) pages.push('left-ellipsis');
    }

    // Show pages around current page
    for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
      pages.push(i);
    }

    // Always show last page
    if (rightSiblingIndex < totalPages) {
      if (shouldShowRightDots) pages.push('right-ellipsis');
      pages.push(totalPages);
    }

    return pages;
  };

  if (compact) {
    return (
      <div ref={ref} className={cn('flex items-center space-x-2', className)} {...props}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm">
          Page {currentPage} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <Pagination ref={ref} className={className} {...props}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious 
            onClick={currentPage <= 1 ? undefined : () => onPageChange(currentPage - 1)}
            className={currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''}
          />
        </PaginationItem>
        
        {getPageNumbers().map((page, index) => (
          <PaginationItem key={index}>
            {page === 'left-ellipsis' || page === 'right-ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                onClick={() => onPageChange(page as number)}
                isActive={page === currentPage}
              >
                {page}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        
        <PaginationItem>
          <PaginationNext 
            onClick={currentPage >= totalPages ? undefined : () => onPageChange(currentPage + 1)}
            className={currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
});
PaginationProNavigation.displayName = 'PaginationProNavigation';

export const PaginationProPageSize = React.forwardRef<
  HTMLDivElement,
  PaginationProPageSizeProps
>(({ pageSizes = [10, 20, 50, 100], onPageSizeChange, className, ...props }, ref) => {
  const { pageSize } = React.useContext(PaginationProContext);

  return (
    <div ref={ref} className={cn('flex items-center space-x-2', className)} {...props}>
      <span className="text-sm">Show:</span>
      <Select
        value={pageSize?.toString()}
        onValueChange={(value) => onPageSizeChange?.(parseInt(value))}
      >
        <SelectTrigger className="w-20">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {pageSizes.map((size) => (
            <SelectItem key={size} value={size.toString()}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
});
PaginationProPageSize.displayName = 'PaginationProPageSize';

export const PaginationProGoToPage = React.forwardRef<
  HTMLDivElement,
  PaginationProGoToPageProps
>(({ onGoToPage, className, ...props }, ref) => {
  const { totalPages, onPageChange } = React.useContext(PaginationProContext);
  const [inputValue, setInputValue] = useState('');

  const handleGoToPage = () => {
    const page = parseInt(inputValue);
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
      onGoToPage?.(page);
      setInputValue('');
    }
  };

  return (
    <div ref={ref} className={cn('flex items-center space-x-2', className)} {...props}>
      <span className="text-sm">Go to page:</span>
      <Input
        type="number"
        min={1}
        max={totalPages}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="w-16"
        onKeyPress={(e) => e.key === 'Enter' && handleGoToPage()}
      />
      <Button size="sm" onClick={handleGoToPage}>
        Go
      </Button>
    </div>
  );
});
PaginationProGoToPage.displayName = 'PaginationProGoToPage';

export const PaginationProInfo = React.forwardRef<
  HTMLDivElement,
  PaginationProInfoProps
>(({ showTotal = false, showRange = false, format, className, ...props }, ref) => {
  const { currentPage, totalPages, pageSize, totalItems } = React.useContext(PaginationProContext);

  if (!totalItems) return null;

  const getInfoText = () => {
    if (format) {
      return format(currentPage, pageSize || 10, totalItems, totalPages);
    }

    if (showRange && pageSize) {
      const start = ((currentPage - 1) * pageSize) + 1;
      const end = Math.min(currentPage * pageSize, totalItems);
      return `Showing ${start} to ${end} of ${totalItems} entries`;
    }

    if (showTotal) {
      return `${totalItems} total items`;
    }

    return `Page ${currentPage} of ${totalPages}`;
  };

  return (
    <div ref={ref} className={cn('text-sm text-muted-foreground whitespace-nowrap', className)} {...props}>
      {getInfoText()}
    </div>
  );
});
PaginationProInfo.displayName = 'PaginationProInfo';

export const PaginationProGroup = React.forwardRef<
  HTMLDivElement,
  PaginationProGroupProps
>(({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  pageSize, 
  totalItems,
  direction = 'vertical', 
  align = 'start', 
  gap = 'md', 
  children, 
  className, 
  ...props 
}, ref) => {
  const contextValue = React.useMemo(() => ({
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    totalItems,
  }), [currentPage, totalPages, onPageChange, pageSize, totalItems]);

  const gapClasses = {
    none: 'gap-0',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
  };

  const alignClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
  };

  const isVertical = direction === 'vertical';

  return (
    <PaginationProContext.Provider value={contextValue}>
      <div
        ref={ref}
        className={cn(
          'flex w-full',
          isVertical ? 'flex-col' : 'flex-row items-center',
          gapClasses[gap],
          alignClasses[align],
          className
        )}
        {...props}
      >
        {children}
      </div>
    </PaginationProContext.Provider>
  );
});
PaginationProGroup.displayName = 'PaginationProGroup';

// Convenience component for backward compatibility and simple usage
export interface PaginationProProps extends PaginationProBaseProps {
  /** Show page size selector */
  showPageSize?: boolean;
  /** Available page sizes */
  pageSizes?: number[];
  /** Callback when page size changes */
  onPageSizeChange?: (pageSize: number) => void;
  /** Show go-to-page input */
  showGoToPage?: boolean;
  /** Number of page links to show around current page */
  siblingCount?: number;
  /** Compact layout */
  compact?: boolean;
  /** Layout direction */
  direction?: 'vertical' | 'horizontal';
  /** Alignment of components */
  align?: 'start' | 'center' | 'end' | 'between';
  /** Gap between components */
  gap?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const PaginationPro = React.forwardRef<
  HTMLDivElement,
  PaginationProProps
>((props, ref) => {
  const {
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    totalItems,
    showPageSize = false,
    pageSizes = [10, 20, 50, 100],
    onPageSizeChange,
    showGoToPage = false,
    siblingCount = 1,
    compact = false,
    direction = 'vertical',
    align = 'start',
    gap = 'md',
    className,
    ...restProps
  } = props;

  // If no additional features requested, just return navigation
  if (!showPageSize && !showGoToPage && !totalItems) {
    return (
      <PaginationProGroup
        ref={ref}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        pageSize={pageSize}
        totalItems={totalItems}
        direction={direction}
        align={align}
        gap={gap}
        className={className}
        {...restProps}
      >
        <PaginationProNavigation siblingCount={siblingCount} compact={compact} />
      </PaginationProGroup>
    );
  }

  return (
    <PaginationProGroup
      ref={ref}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      pageSize={pageSize}
      totalItems={totalItems}
      direction={direction}
      align={align}
      gap={gap}
      className={className}
      {...restProps}
    >
      <PaginationProNavigation siblingCount={siblingCount} compact={compact} />
      
      {(showPageSize || showGoToPage || totalItems) && (
        <div className="flex items-center justify-between gap-4 w-full">
          {showPageSize && (
            <PaginationProPageSize 
              pageSizes={pageSizes}
              onPageSizeChange={onPageSizeChange}
            />
          )}
          
          {showGoToPage && (
            <PaginationProGoToPage />
          )}
          
          {totalItems && (
            <PaginationProInfo showRange={!!pageSize} />
          )}
        </div>
      )}
    </PaginationProGroup>
  );
});
PaginationPro.displayName = 'PaginationPro';

// Convenience Pattern (backward compatible):
{/* <PaginationPro 
  currentPage={page}
  totalPages={totalPages}
  onPageChange={setPage}
  showPageSize
  showGoToPage
  totalItems={1000}
/> */}

// Composite Pattern (maximum flexibility):
{/* <PaginationProGroup 
  currentPage={page} 
  totalPages={totalPages} 
  onPageChange={setPage}
  direction="horizontal"
  align="between"
>
  <PaginationProNavigation siblingCount={2} />
  <div className="flex gap-4">
    <PaginationProPageSize pageSizes={[25, 50, 100]} onPageSizeChange={setPageSize} />
    <PaginationProGoToPage />
    <PaginationProInfo showRange />
  </div>
</PaginationProGroup> */}