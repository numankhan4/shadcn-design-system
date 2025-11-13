import type { Meta, StoryObj } from '@storybook/react';
import { PaginationExtended } from './../../../../components/variants/pagination/pagination-extended';
import { useState } from 'react';

const meta: Meta<typeof PaginationExtended> = {
  title: 'Variants/PaginationExtended',
  component: PaginationExtended,
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
     layout: 'fullscreen',
    viewport: {
      defaultViewport: 'responsive'
    },
    docs: {
      description: {
        component: 'Extends shadcn Pagination to add page size selector, go-to-page input, total items display, and compact layout.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Full-featured pagination
export const FullFeatured: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(5);
    const [pageSize, setPageSize] = useState(10);
    
    return (
      <PaginationExtended
        currentPage={currentPage}
        totalPages={25}
        onPageChange={setCurrentPage}
        showPageSize
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        showGoToPage
        totalItems={248}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Pagination with page size control, go-to-page, and total items - features not available in standard shadcn Pagination.',
      },
    },
  },
};

// With go-to-page feature
export const WithGoToPage: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
      <PaginationExtended
        currentPage={currentPage}
        totalPages={50}
        onPageChange={setCurrentPage}
        showGoToPage
        totalItems={500}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the go-to-page feature - allows users to jump directly to any page number.',
      },
    },
  },
};

// Compact layout
export const Compact: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(3);
    
    return (
      <PaginationExtended
        currentPage={currentPage}
        totalPages={10}
        onPageChange={setCurrentPage}
        compact
        totalItems={95}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Compact layout for mobile or sidebar use - maintains functionality in smaller spaces.',
      },
    },
  },
};

// With page size selector
export const WithPageSize: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(25);
    
    return (
      <PaginationExtended
        currentPage={currentPage}
        totalPages={Math.ceil(1000 / pageSize)}
        onPageChange={setCurrentPage}
        showPageSize
        pageSize={pageSize}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setCurrentPage(1);
        }}
        pageSizes={[10, 25, 50, 100]}
        totalItems={1000}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Page size selector allows users to control how many items per page - essential for data tables.',
      },
    },
  },
};