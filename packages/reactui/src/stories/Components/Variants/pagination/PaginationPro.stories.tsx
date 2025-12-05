import type { Meta, StoryObj } from '@storybook/react';
// PaginationProWithInput
import { PaginationPro,  PaginationProPageSize, PaginationProInfo } from './../../../../components/variants/pagination/pagination-pro';
import { useState } from 'react';

const meta: Meta<typeof PaginationPro> = {
  title: 'Variants/Pagination Pro',
  component: PaginationPro,
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: 'none', width: '100%' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A responsive pagination component that adapts between mobile and desktop views. Shows "Previous/Next" text on desktop and icons only on mobile.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic story - matches the design provided
export const Basic: Story = {
  render: function BasicStory() {
    const [currentPage, setCurrentPage] = useState(3);
    
    return (
      <PaginationPro
        currentPage={currentPage}
        totalPages={10}
        onPageChange={setCurrentPage}
        siblingCount={1}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic pagination showing exactly 3 page numbers with ellipsis. Desktop shows "< Previous" and "Next >" text, mobile shows only icons. Always shows 3 pages: adjusts position based on current page.',
      },
      source: {
        code: `import { PaginationPro } from '@c4/reactui';
import { useState } from 'react';

function MyComponent() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  return (
    <PaginationPro
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
      siblingCount={1}
    />
  );
}`,
      },
    },
  },
};

// With Page Info and Page Size - responsive layout
export const PageInfoAndSize: Story = {
  render: function WithPageInfoAndSizeStory() {
    const [currentPage, setCurrentPage] = useState(3);
    const [pageSize, setPageSize] = useState(10);
    const totalItems = 100;
    const totalPages = Math.ceil(totalItems / pageSize);
    
    const handlePageSizeChange = (newSize: number) => {
      const newTotalPages = Math.ceil(totalItems / newSize);
      setPageSize(newSize);
      setCurrentPage((prev) => Math.min(prev, newTotalPages));
    };
    
    // Use PaginationPro which wraps everything with context provider
    return (
      <PaginationPro
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageSizeChange={handlePageSizeChange}
        // showPageInfo
        showPageSize
        pageSizes={[10, 20, 50]}
        siblingCount={1}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Pagination with page info and page size selector showing "10/page" format. Desktop: page size on left, navigation center, info on right. Mobile: page size + navigation on top, info on bottom.',
      },
      source: {
        code: `import { PaginationPro } from '@c4/reactui';
import { useState } from 'react';

function MyComponent() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const totalItems = 100;
  const totalPages = Math.ceil(totalItems / pageSize);

  const handlePageSizeChange = (newSize: number) => {
    const newTotalPages = Math.ceil(totalItems / newSize);
    setPageSize(newSize);
    setCurrentPage((prev) => Math.min(prev, newTotalPages));
  };

  return (
    <PaginationPro
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
      pageSize={pageSize}
      totalItems={totalItems}
      onPageSizeChange={handlePageSizeChange}
      showPageInfo
      showPageSize
      pageSizes={[10, 20, 50]}
      siblingCount={1}
    />
  );
}`,
      },
    },
  },
};

// With Page Input - user can type page number
export const PageInput: Story = {
  render: function WithPageInputStory() {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const totalItems = 100;
    const totalPages = Math.ceil(totalItems / pageSize);
    
    const handlePageSizeChange = (newSize: number) => {
      const newTotalPages = Math.ceil(totalItems / newSize);
      setPageSize(newSize);
      setCurrentPage((prev) => Math.min(prev, newTotalPages));
    };
    
    return (
      <></>
      // <PaginationProWithInput
      //   currentPage={currentPage}
      //   totalPages={totalPages}
      //   onPageChange={setCurrentPage}
      //   pageSize={pageSize}
      //   totalItems={totalItems}
      //   onPageSizeChange={handlePageSizeChange}
      //   pageSizes={[10, 20, 50]}
      // />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Pagination with page size selector (showing "Rows per page"), page info, and input field for direct page navigation. Invalid page numbers navigate to the last page. Desktop shows all in one row, mobile is stacked.',
      },
      source: {
        code: `import { PaginationProWithInput } from '@c4/reactui';
import { useState } from 'react';

function MyComponent() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const totalItems = 100;
  const totalPages = Math.ceil(totalItems / pageSize);

  const handlePageSizeChange = (newSize: number) => {
    const newTotalPages = Math.ceil(totalItems / newSize);
    setPageSize(newSize);
    setCurrentPage((prev) => Math.min(prev, newTotalPages));
  };

  return (
    <PaginationProWithInput
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
      pageSize={pageSize}
      totalItems={totalItems}
      onPageSizeChange={handlePageSizeChange}
      pageSizes={[10, 20, 50]}
    />
  );
}`,
      },
    },
  },
};
