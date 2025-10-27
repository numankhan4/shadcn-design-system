'use client';

import React from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from '@c4/reactui';

interface InteractivePaginationProps {
  totalPages: number;
  currentPage: number;
  showEllipsis: boolean;
}

export const InteractivePagination: React.FC<InteractivePaginationProps> = ({
  totalPages,
  currentPage,
  showEllipsis,
}) => {
  const items = [];
  for (let i = 1; i <= totalPages; i++) {
    // Show first, last, current, and neighbors; ellipsis for skipped
    if (
      i === 1 ||
      i === totalPages ||
      Math.abs(i - currentPage) <= 1
    ) {
      items.push(
        <PaginationItem key={i}>
          <PaginationLink href="#" isActive={i === currentPage}>
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    } else if (
      showEllipsis &&
      (i === currentPage - 2 || i === currentPage + 2)
    ) {
      items.push(
        <PaginationItem key={`ellipsis-${i}`}>
          <PaginationEllipsis />
        </PaginationItem>
      );
    }
  }

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        {items}
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};