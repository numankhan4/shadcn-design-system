import * as React from 'react';
import { useState } from 'react';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../../../../components/ui/pagination';
import { Button } from '../../../../components/ui/Button';
import { Input } from '../../../../components/ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { ChevronLeft, ChevronRight } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface PaginationExtendedProps {
  /** Current active page */
  currentPage: number;
  /** Total number of pages */
  totalPages: number;
  /** Callback when page changes */
  onPageChange: (page: number) => void;
  /** Show page size selector */
  showPageSize?: boolean;
  /** Available page sizes */
  pageSizes?: number[];
  /** Current page size */
  pageSize?: number;
  /** Callback when page size changes */
  onPageSizeChange?: (pageSize: number) => void;
  /** Show go-to-page input */
  showGoToPage?: boolean;
  /** Number of page links to show around current page */
  siblingCount?: number;
  /** Show total count */
  totalItems?: number;
  /** Compact layout */
  compact?: boolean;
  className?: string;
}

export const PaginationExtended: React.FC<PaginationExtendedProps> = (props) => {
  const {
    currentPage,
    totalPages,
    onPageChange,
    showPageSize = false,
    pageSizes = [10, 20, 50, 100],
    pageSize = 10,
    onPageSizeChange,
    showGoToPage = false,
    siblingCount = 1,
    totalItems,
    compact = false,
    className,
  } = props;
  const [goToPage, setGoToPage] = useState('');

  const handleGoToPage = () => {
    const page = parseInt(goToPage);
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
      setGoToPage('');
    }
  };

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
      <div className={cn('flex items-center justify-between', className)}>
        <div className="flex items-center space-x-2">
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
        
        {totalItems && (
          <div className="text-sm text-muted-foreground">
            {totalItems} total items
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn('space-y-4', className)}>
      <Pagination>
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

      <div className="flex items-center justify-between gap-4">
        {showPageSize && (
          <div className="flex items-center space-x-2">
            <span className="text-sm">Show:</span>
            <Select
              value={pageSize.toString()}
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
        )}

        {showGoToPage && (
          <div className="flex items-center space-x-2">
            <span className="text-sm">Go to page:</span>
            <Input
              type="number"
              min={1}
              max={totalPages}
              value={goToPage}
              onChange={(e) => setGoToPage(e.target.value)}
              className="w-16"
              onKeyPress={(e) => e.key === 'Enter' && handleGoToPage()}
            />
            <Button size="sm" onClick={handleGoToPage}>
              Go
            </Button>
          </div>
        )}

        {totalItems && (
          <div className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, totalItems)} of {totalItems} entries
          </div>
        )}
      </div>
    </div>
  );
};

// Usage Examples:
// <PaginationExtended 
//   currentPage={1} 
//   totalPages={10} 
//   onPageChange={setPage}
// />
// 
// <PaginationExtended 
//   currentPage={page}
//   totalPages={totalPages}
//   onPageChange={setPage}
//   showPageSize
//   pageSize={pageSize}
//   onPageSizeChange={setPageSize}
//   showGoToPage
//   totalItems={1000}
// />