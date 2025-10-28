export function generatePaginationCode({
  totalPages,
  currentPage,
  showEllipsis,
}: {
  totalPages: number;
  currentPage: number;
  showEllipsis: boolean;
}) {
  return `
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from '@c4/reactui';

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    ${Array.from({ length: totalPages }, (_, idx) => {
      const i = idx + 1;
      if (
        i === 1 ||
        i === totalPages ||
        Math.abs(i - currentPage) <= 1
      ) {
        return `<PaginationItem>
  <PaginationLink href="#"${i === currentPage ? ' isActive' : ''}>${i}</PaginationLink>
</PaginationItem>`;
      } else if (
        showEllipsis &&
        (i === currentPage - 2 || i === currentPage + 2)
      ) {
        return `<PaginationItem>
  <PaginationEllipsis />
</PaginationItem>`;
      }
      return '';
    }).join('\n    ')}
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>
`.trim();
}