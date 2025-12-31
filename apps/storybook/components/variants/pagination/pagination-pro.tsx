import * as React from 'react';
import { useState } from 'react';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@c4/reactui/components/ui/pagination';
import { Input } from '@c4/reactui/components/ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@c4/reactui/components/ui/select';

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

export interface PaginationProPageSizeProps {
  /** Available page sizes */
  pageSizes?: number[];
  /** Callback when page size changes */
  onPageSizeChange?: (pageSize: number) => void;
  /** Show "Rows per page" label */
  showLabel?: boolean;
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

export const PaginationProPageSize = React.forwardRef<
  HTMLDivElement,
  PaginationProPageSizeProps
>(({ pageSizes = [10, 20, 50, 100], onPageSizeChange, showLabel = false, className, ...props }, ref) => {
  const { pageSize } = React.useContext(PaginationProContext);
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div ref={ref} className={cn('flex items-center gap-2', className)} {...props}>
      {showLabel && (
        <span className="text-xs sm:text-sm text-muted-foreground font-normal whitespace-nowrap">Rows per page</span>
      )}
      <Select
        value={pageSize?.toString()}
        onValueChange={(value) => onPageSizeChange?.(parseInt(value))}
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <SelectTrigger 
          className={cn('text-sm font-normal px-2 py-0 !h-8 sm:!h-9 [&>svg]:text-muted-foreground! [&>svg]:opacity-100! transition-colors', isOpen ? 'text-foreground' : 'text-muted-foreground')}
          aria-label="Page size"
        >
          <SelectValue placeholder={pageSize}>
            {showLabel ? pageSize : `${pageSize}/page`}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {pageSizes.map((size) => (
            <SelectItem key={size} value={size.toString()}>
              {showLabel ? size : `${size}/page`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
});
PaginationProPageSize.displayName = 'PaginationProPageSize';

export const PaginationProInfo = React.forwardRef<
  HTMLDivElement,
  PaginationProInfoProps
>(({ showTotal = false, showRange = false, format, className, ...props }, ref) => {
  const context = React.useContext(PaginationProContext);
  const { currentPage, totalPages, pageSize, totalItems } = context;

  const getInfoText = () => {
    if (format) {
      return format(currentPage, pageSize || 10, totalItems || 0, totalPages);
    }

    if (showRange && pageSize && totalItems) {
      const start = ((currentPage - 1) * pageSize) + 1;
      const end = Math.min(currentPage * pageSize, totalItems);
      return `Showing ${start} to ${end} of ${totalItems} entries`;
    }

    if (showTotal && totalItems) {
      return `${totalItems} total items`;
    }

    return `Page ${currentPage} of ${totalPages}`;
  };

  // Helper function to style numbers with foreground color
  const styleNumbersInText = (text: string) => {
    // Split text by numbers and wrap numbers in spans
    const parts = text.split(/(\d+)/);
    return parts.map((part, index) => {
      const isNumber = /^\d+$/.test(part);
      return isNumber ? (
        <span key={index} className="text-foreground font-normal">
          {part}
        </span>
      ) : (
        part
      );
    });
  };

  return (
    <div ref={ref} className={cn('text-xs sm:text-sm text-muted-foreground whitespace-nowrap', className)} {...props}>
      {styleNumbersInText(getInfoText())}
    </div>
  );
});
PaginationProInfo.displayName = 'PaginationProInfo';

// Convenience component for backward compatibility and simple usage
export interface PaginationProProps extends PaginationProBaseProps {
  /** Show page info (e.g., "Page 1 of 10") */
  showPageInfo?: boolean;
  /** Show page size selector */
  showPageSize?: boolean;
  /** Available page sizes */
  pageSizes?: number[];
  /** Callback when page size changes */
  onPageSizeChange?: (pageSize: number) => void;
  /** Show page input field (user can type page number) */
  showPageInput?: boolean;
  /** Number of page links to show around current page */
  siblingCount?: number;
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
    showPageInfo = false,
    showPageSize = false,
    pageSizes = [10, 20, 50, 100],
    onPageSizeChange,
    showPageInput = false,
    siblingCount = 1,
    className,
    ...restProps
  } = props;

  // Memoize context value at the top level
  const contextValue = React.useMemo(() => ({
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    totalItems,
  }), [currentPage, totalPages, onPageChange, pageSize, totalItems]);

  // If no additional features requested, just return navigation
  if (!showPageSize && !showPageInfo) {
    return (
      <PaginationProContext.Provider value={contextValue}>
        <Pagination>
          <PaginationContent className="w-full sm:w-auto sm:justify-center">
            {/* Previous Button - Text on desktop, icon on mobile */}
            <PaginationItem className="flex-1 sm:flex-none">
              <PaginationPrevious
                onClick={currentPage <= 1 ? undefined : () => onPageChange(currentPage - 1)}
                className={cn(
                  'hidden sm:flex [&>svg]:text-card-foreground! !gap-2',
                  currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''
                )}
              >
                <span className="ml-2">Previous</span>
              </PaginationPrevious>
              {/* Mobile icon only */}
              <PaginationPrevious
                onClick={currentPage <= 1 ? undefined : () => onPageChange(currentPage - 1)}
                className={cn(
                  'sm:hidden flex-1 [&>svg]:text-card-foreground! h-9 w-9 p-2',
                  currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''
                )}
              />
            </PaginationItem>

            {/* Page Numbers and Ellipsis - Always show exactly 3 pages + ellipsis */}
            {(() => {
              // Calculate to always show exactly 3 pages
              let left = Math.max(currentPage - siblingCount, 1);
              let right = Math.min(currentPage + siblingCount, totalPages);

              // Adjust if at boundaries to always show 3 pages
              const pageCount = right - left + 1;
              if (pageCount < 3) {
                if (left === 1) {
                  right = Math.min(3, totalPages);
                } else if (right === totalPages) {
                  left = Math.max(totalPages - 2, 1);
                }
              }

              const isNearEnd = right === totalPages;
              const hasMorePagesBefore = left > 1;

              return (
                <>
                  {/* Ellipsis prefix - Only on last page(s) when there are pages before */}
                  {isNearEnd && hasMorePagesBefore && (
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                  )}

                  {/* Page Numbers - Always exactly 3 */}
                  {Array.from({ length: right - left + 1 }, (_, i) => left + i).map((page) => (
                    <PaginationItem key={`page-${page}`}>
                      <PaginationLink
                        onClick={() => onPageChange(page)}
                        isActive={page === currentPage}
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  {/* Ellipsis suffix - On all other pages */}
                  {!isNearEnd && (
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                  )}
                </>
              );
            })()}

            {/* Next Button - Text on desktop, icon on mobile */}
            <PaginationItem className="flex-1 text-right sm:flex-none sm:text-left">
              <PaginationNext
                onClick={currentPage >= totalPages ? undefined : () => onPageChange(currentPage + 1)}
                className={cn(
                  'hidden sm:flex [&>svg]:text-card-foreground! !gap-2',
                  currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''
                )}
              >
                <span className="mr-2">Next</span>
              </PaginationNext>
              {/* Mobile icon only */}
              <PaginationNext
                onClick={currentPage >= totalPages ? undefined : () => onPageChange(currentPage + 1)}
                className={cn(
                  'sm:hidden flex-1 [&>svg]:text-card-foreground! h-9 w-9 p-2',
                  currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''
                )}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </PaginationProContext.Provider>
    );
  }

  // Responsive layout with page info and page size
  if (showPageInfo && showPageSize) {
    return (
      <PaginationProContext.Provider value={contextValue}>
        <div ref={ref} className={cn('flex flex-col gap-2 sm:gap-4', className)} {...restProps}>
          {/* Top: Navigation (mobile) / Full row with info, nav, pagesize (desktop) */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Desktop: Page Info on left */}
            <div className="hidden sm:flex items-center justify-start">
              <PaginationProInfo
                format={(current, size, total, pages) => `Page ${current} of ${pages}`}
              />
            </div>

            {/* Navigation - corners on mobile, centered on desktop */}
            <div className="flex items-center justify-center flex-1 w-full">
              <Pagination>
                <PaginationContent className="w-full justify-center">
                  <PaginationItem className="flex-1 sm:flex-none">
                    <PaginationPrevious
                      onClick={currentPage <= 1 ? undefined : () => onPageChange(currentPage - 1)}
                      className={cn(
                        'hidden sm:flex [&>svg]:text-card-foreground! !gap-2',
                        currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''
                      )}
                    >
                      <span className="ml-2">Previous</span>
                    </PaginationPrevious>
                    {/* Mobile icon only */}
                    <PaginationPrevious
                      onClick={currentPage <= 1 ? undefined : () => onPageChange(currentPage - 1)}
                      className={cn(
                        'sm:hidden flex-1 [&>svg]:text-card-foreground! h-9 w-9 p-2',
                        currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''
                      )}
                    />
                  </PaginationItem>

                  {(() => {
                    // Calculate to always show exactly 3 pages (no ellipsis)
                    let left = Math.max(currentPage - siblingCount, 1);
                    let right = Math.min(currentPage + siblingCount, totalPages);

                    // Adjust if at boundaries to always show 3 pages
                    const pageCount = right - left + 1;
                    if (pageCount < 3) {
                      if (left === 1) {
                        right = Math.min(3, totalPages);
                      } else if (right === totalPages) {
                        left = Math.max(totalPages - 2, 1);
                      }
                    }

                    return Array.from({ length: right - left + 1 }, (_, i) => left + i).map((page) => (
                      <PaginationItem key={`page-${page}`}>
                        <PaginationLink
                          onClick={() => onPageChange(page)}
                          isActive={page === currentPage}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ));
                  })()}

                  <PaginationItem className="flex-1 text-right sm:flex-none sm:text-left">
                    <PaginationNext
                      onClick={currentPage >= totalPages ? undefined : () => onPageChange(currentPage + 1)}
                      className={cn(
                        'hidden sm:flex [&>svg]:text-card-foreground! !gap-2',
                        currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''
                      )}
                    >
                      <span className="mr-2">Next</span>
                    </PaginationNext>
                    {/* Mobile icon only */}
                    <PaginationNext
                      onClick={currentPage >= totalPages ? undefined : () => onPageChange(currentPage + 1)}
                      className={cn(
                        'sm:hidden flex-1 [&>svg]:text-card-foreground! h-9 w-9 p-2',
                        currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''
                      )}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>

            {/* Desktop: Page Size on right */}
            <div className="hidden sm:flex items-center justify-end">
              <PaginationProPageSize
                pageSizes={pageSizes}
                onPageSizeChange={onPageSizeChange}
              />
            </div>
          </div>

          {/* Bottom row: Page Size (left) and Page Info (right) - Mobile only */}
          <div className="flex sm:hidden items-center justify-between gap-4">
            <PaginationProPageSize
              pageSizes={pageSizes}
              onPageSizeChange={onPageSizeChange}
            />
            <PaginationProInfo
              format={(current, size, total, pages) => `Page ${current} of ${pages}`}
            />
          </div>
        </div>
      </PaginationProContext.Provider>
    );
  }

  // With Page Input - delegate to dedicated component
  if (showPageInput) {
    return (
      <PaginationProWithInput
        ref={ref}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageSizeChange={onPageSizeChange}
        pageSizes={pageSizes}
        className={className}
        {...restProps}
      />
    );
  }

  return null;
});
PaginationPro.displayName = 'PaginationPro';

// Dedicated component for page input variant
export interface PaginationProWithInputProps extends PaginationProBaseProps {
  /** Page size */
  pageSize?: number;
  /** Total number of items */
  totalItems?: number;
  /** Available page sizes */
  pageSizes?: number[];
  /** Callback when page size changes */
  onPageSizeChange?: (pageSize: number) => void;
  className?: string;
}

export const PaginationProWithInput = React.forwardRef<
  HTMLDivElement,
  PaginationProWithInputProps
>(({
  currentPage,
  totalPages,
  onPageChange,
  pageSize = 10,
  totalItems = 100,
  pageSizes = [10, 20, 50],
  onPageSizeChange,
  className,
  ...restProps
}, ref) => {
  const [inputValue, setInputValue] = useState(currentPage.toString().padStart(2, '0'));

  const contextValue = React.useMemo(() => ({
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    totalItems,
  }), [currentPage, totalPages, onPageChange, pageSize, totalItems]);

  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  const handleInputBlur = () => {
    const page = parseInt(inputValue) || currentPage;
    if (page < 1 || page > totalPages) {
      onPageChange(totalPages);
      setInputValue(totalPages.toString().padStart(2, '0'));
    } else {
      onPageChange(page);
      setInputValue(page.toString().padStart(2, '0'));
    }
  };

  const handleInputKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleInputBlur();
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      const newPage = currentPage - 1;
      onPageChange(newPage);
      setInputValue(newPage.toString().padStart(2, '0'));
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      const newPage = currentPage + 1;
      onPageChange(newPage);
      setInputValue(newPage.toString().padStart(2, '0'));
    }
  };

  React.useEffect(() => {
    setInputValue(currentPage.toString().padStart(2, '0'));
  }, [currentPage]);

  return (
    <PaginationProContext.Provider value={contextValue}>
      <div ref={ref} className={cn('flex flex-col gap-4 w-full', className)} {...restProps}>
        {/* Desktop: All in one row */}
        <div className="hidden sm:flex items-center justify-between gap-4 w-full">
          {/* Left: Page Size */}
          <PaginationProPageSize 
            pageSizes={pageSizes}
            onPageSizeChange={onPageSizeChange}
            showLabel={true}
          />
          
          {/* Center: Page Info */}
          <PaginationProInfo 
            format={(current, size, total, pages) => `Showing ${(current - 1) * size + 1} of ${pages} of ${total} records`}
          />
          
          {/* Right: Navigation with Input */}
          <div className="flex items-center justify-end gap-2">
            <PaginationPrevious 
              onClick={handlePrevious}
              className={cn(
                'cursor-pointer [&>svg]:!text-card-foreground !gap-2',
                currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''
              )}
            >
              <span className="ml-2">Previous</span>
            </PaginationPrevious>
            <Input
              type="text"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              onBlur={handleInputBlur}
              onKeyPress={handleInputKeyPress}
              className="w-14 text-center border rounded-[8px]"
              aria-label="Page number"
            />
            <PaginationNext 
              onClick={handleNext}
              className={cn(
                'cursor-pointer [&>svg]:text-card-foreground! !gap-2',
                currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''
              )}
            >
              <span className="mr-2">Next</span>
            </PaginationNext>
          </div>
        </div>

        {/* Mobile: Stacked layout */}
        <div className="flex sm:hidden flex-col gap-2 sm:gap-4 w-full">
          {/* Top row: Page Size + Navigation */}
          <div className="flex items-center justify-between gap-2 w-full">
            <PaginationProPageSize 
              pageSizes={pageSizes}
              onPageSizeChange={onPageSizeChange}
              showLabel={true}
            />
            
            <div className="flex items-center justify-center gap-2">
              <PaginationPrevious 
                onClick={handlePrevious}
                className={cn(
                  'cursor-pointer [&>svg]:text-card-foreground! h-8 w-8 p-2',
                  currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : ''
                )}
              />
              <Input
                type="text"
                value={inputValue}
                onChange={(e) => handleInputChange(e.target.value)}
                onBlur={handleInputBlur}
                onKeyPress={handleInputKeyPress}
                className="w-10 h-8 text-center border rounded-[8px] text-sm font-normal sm:px-2 px-0"
                aria-label="Page number"
              />
              <PaginationNext 
                onClick={handleNext}
                className={cn(
                  'cursor-pointer [&>svg]:text-card-foreground! h-8 w-8 p-2',
                  currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : ''
                )}
              />
            </div>
          </div>

          {/* Bottom row: Page Info */}
          <div className="flex justify-center">
            <PaginationProInfo 
              format={(current, size, total, pages) => `Showing ${(current - 1) * size + 1} of ${pages} of ${total} records`}
            />
          </div>
        </div>
      </div>
    </PaginationProContext.Provider>
  );
});
PaginationProWithInput.displayName = 'PaginationProWithInput';

// Group component for complex layouts - provides context and layout wrapper
export interface PaginationProGroupProps extends PaginationProBaseProps {
  children: React.ReactNode;
  className?: string;
}

export const PaginationProGroup = React.forwardRef<
  HTMLDivElement,
  PaginationProGroupProps
>(({ currentPage, totalPages, onPageChange, pageSize, totalItems, children, className, ...props }, ref) => {
  const contextValue = React.useMemo(() => ({
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    totalItems,
  }), [currentPage, totalPages, onPageChange, pageSize, totalItems]);

  return (
    <PaginationProContext.Provider value={contextValue}>
      <div ref={ref} className={cn('', className)} {...props}>
        {children}
      </div>
    </PaginationProContext.Provider>
  );
});
PaginationProGroup.displayName = 'PaginationProGroup';

// Navigation component for use within groups
export interface PaginationProNavigationProps {
  /** Number of page links to show around current page */
  siblingCount?: number;
  className?: string;
}

export const PaginationProNavigation = React.forwardRef<
  HTMLDivElement,
  PaginationProNavigationProps
>(({ siblingCount = 1, className, ...props }, ref) => {
  const { currentPage, totalPages, onPageChange } = React.useContext(PaginationProContext);

  return (
    <div ref={ref} className={cn('', className)} {...props}>
      <Pagination>
        <PaginationContent>
          {/* Previous Button */}
          <PaginationItem>
            <PaginationPrevious
              onClick={currentPage <= 1 ? undefined : () => onPageChange(currentPage - 1)}
              className={cn('[&>svg]:text-card-foreground!', currentPage <= 1 ? 'opacity-50 cursor-not-allowed' : '')}
            />
          </PaginationItem>

          {/* Page Numbers and Ellipsis */}
          {(() => {
            let left = Math.max(currentPage - siblingCount, 1);
            let right = Math.min(currentPage + siblingCount, totalPages);

            const pageCount = right - left + 1;
            if (pageCount < 3) {
              if (left === 1) {
                right = Math.min(3, totalPages);
              } else if (right === totalPages) {
                left = Math.max(totalPages - 2, 1);
              }
            }

            const isNearEnd = right === totalPages;
            const hasMorePagesBefore = left > 1;

            return (
              <>
                {isNearEnd && hasMorePagesBefore && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}

                {Array.from({ length: right - left + 1 }, (_, i) => left + i).map((page) => (
                  <PaginationItem key={`page-${page}`}>
                    <PaginationLink
                      onClick={() => onPageChange(page)}
                      isActive={page === currentPage}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                {!isNearEnd && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
              </>
            );
          })()}

          {/* Next Button */}
          <PaginationItem>
            <PaginationNext
              onClick={currentPage >= totalPages ? undefined : () => onPageChange(currentPage + 1)}
              className={cn('[&>svg]:text-card-foreground!', currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : '')}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
});
PaginationProNavigation.displayName = 'PaginationProNavigation';

