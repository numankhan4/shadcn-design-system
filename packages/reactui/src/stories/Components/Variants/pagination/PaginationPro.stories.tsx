import type { Meta, StoryObj } from '@storybook/react';
import { PaginationPro, PaginationProGroup, PaginationProNavigation, PaginationProPageSize, PaginationProGoToPage, PaginationProInfo } from './../../../../components/variants/pagination/pagination-pro';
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
        component: 'Enhanced pagination component with composite pattern supporting configurable layout, page size selection, go-to-page functionality, and flexible information display. Provides both convenience and compositional usage patterns.',
      },
    },
  },
  argTypes: {
    currentPage: { control: 'number', description: 'Current active page' },
    totalPages: { control: 'number', description: 'Total number of pages' },
    direction: {
      control: 'select',
      options: ['vertical', 'horizontal'],
      description: 'Layout direction'
    },
    align: {
      control: 'select', 
      options: ['start', 'center', 'end', 'between'],
      description: 'Alignment of components'
    },
    gap: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Gap between components'
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Convenience pattern - basic usage
export const Basic: Story = {
  args: {
    currentPage: 5,
    totalPages: 25,
  },
  render: (args) => {
    const [currentPage, setCurrentPage] = useState(args.currentPage);
    
    return (
      <PaginationPro
        currentPage={currentPage}
        totalPages={args.totalPages}
        onPageChange={setCurrentPage}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic pagination with just navigation controls using the convenience pattern.',
      },
    },
  },
};

// Convenience pattern - full featured
export const FullFeatured: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(5);
    const [pageSize, setPageSize] = useState(10);
    const totalItems = 248;
    const totalPages = Math.ceil(totalItems / pageSize);
    
    // Ensure current page doesn't exceed total pages when page size changes
    const handlePageSizeChange = (newSize: number) => {
      const newTotalPages = Math.ceil(totalItems / newSize);
      setPageSize(newSize);
      setCurrentPage(prev => Math.min(prev, newTotalPages));
    };
    
    return (
      <PaginationPro
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        showPageSize
        pageSize={pageSize}
        onPageSizeChange={handlePageSizeChange}
        showGoToPage
        totalItems={totalItems}
        direction="horizontal"
        align="between"
        gap="md"
        className="min-w-0 flex-wrap"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Full-featured pagination using convenience pattern with all options enabled.',
      },
    },
  },
};

// Compact layout for mobile
export const Compact: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(3);
    
    return (
      <PaginationPro
        currentPage={currentPage}
        totalPages={10}
        onPageChange={setCurrentPage}
        compact
        totalItems={95}
        direction="horizontal"
        align="between"
        gap="md"
        className="flex-nowrap"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Compact pagination layout perfect for mobile or constrained spaces.',
      },
    },
  },
};

// Layout variations
export const LayoutVariations: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(2);
    const [pageSize, setPageSize] = useState(20);
    
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">Horizontal Layout (Between)</h3>
          <PaginationPro
            currentPage={currentPage}
            totalPages={15}
            onPageChange={setCurrentPage}
            showPageSize
            pageSize={pageSize}
            onPageSizeChange={setPageSize}
            showGoToPage
            totalItems={300}
            direction="horizontal"
            align="between"
            gap="lg"
          />
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Vertical Layout (Center)</h3>
          <PaginationPro
            currentPage={currentPage}
            totalPages={15}
            onPageChange={setCurrentPage}
            showPageSize
            pageSize={pageSize}
            onPageSizeChange={setPageSize}
            showGoToPage
            totalItems={300}
            direction="vertical"
            align="center"
            gap="md"
          />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates different layout directions and alignments using the convenience pattern.',
      },
    },
  },
};


// Composite pattern - advanced layout
export const CompositeAdvanced: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(4);
    const [pageSize, setPageSize] = useState(25);
    const totalItems = 1250;
    const totalPages = Math.ceil(totalItems / pageSize);
    
    return (
      <PaginationProGroup
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        pageSize={pageSize}
        totalItems={totalItems}
        direction="vertical"
        gap="md"
      >
        <div className="flex justify-between items-center w-full">
          <PaginationProPageSize 
            pageSizes={[10, 25, 50, 100]}
            onPageSizeChange={(newSize) => {
              const newTotalPages = Math.ceil(totalItems / newSize);
              setPageSize(newSize);
              setCurrentPage(prev => Math.min(prev, newTotalPages));
            }}
          />
          <PaginationProInfo 
            format={(current, size, total, pages) => 
              `Page ${current} of ${pages} • ${total} total items`
            }
          />
        </div>
        
        <PaginationProNavigation siblingCount={2} />
        
        <div className="flex justify-center">
          <PaginationProGoToPage 
            onGoToPage={(page) => console.log('Navigated to page:', page)}
          />
        </div>
      </PaginationProGroup>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Advanced composite pattern with custom layout and positioning of all components.',
      },
    },
  },
};

// Composite pattern - dashboard style
export const CompositeDashboard: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(6);
    const [pageSize, setPageSize] = useState(50);
    const totalItems = 2847;
    const totalPages = Math.ceil(totalItems / pageSize);
    
    return (
      <PaginationProGroup
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        pageSize={pageSize}
        totalItems={totalItems}
        direction="horizontal"
        align="between"
        gap="md"
        className="bg-gray-50 p-4 rounded-lg min-w-0"
      >
        <div className="flex items-center gap-4 shrink-0">
          <PaginationProPageSize 
            pageSizes={[25, 50, 100]}
            onPageSizeChange={(newSize) => {
              const newTotalPages = Math.ceil(totalItems / newSize);
              setPageSize(newSize);
              setCurrentPage(prev => Math.min(prev, newTotalPages));
            }}
          />
          <PaginationProGoToPage />
        </div>
        
        <PaginationProNavigation 
          compact
          className="shrink-0"
        />
        
        <PaginationProInfo 
          showRange
          className="text-gray-700 font-medium text-right min-w-0"
        />
      </PaginationProGroup>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Professional dashboard-style pagination with custom styling and compact navigation.',
      },
    },
  },
};

// Composite pattern - table integration
export const CompositeTable: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(15);
    const totalItems = 456;
    const totalPages = Math.ceil(totalItems / pageSize);
    
    return (
      <div className="border rounded-lg overflow-hidden">
        {/* Simulated table */}
        <div className="bg-gray-50 p-4 border-b">
          <h4 className="font-medium">Data Table Example</h4>
        </div>
        <div className="p-4 min-h-[200px] bg-white">
          <div className="text-center text-gray-500 py-8">
            Table content would go here...
          </div>
        </div>
        
        {/* Pagination footer */}
        <PaginationProGroup
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          totalItems={totalItems}
          direction="horizontal"
          align="between"
          gap="md"
          className="border-t p-4 bg-gray-50"
        >
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm text-gray-600">Rows per page:</span>
            <PaginationProPageSize 
              pageSizes={[10, 15, 25, 50]}
              onPageSizeChange={(newSize) => {
                const newTotalPages = Math.ceil(totalItems / newSize);
                setPageSize(newSize);
                setCurrentPage(prev => Math.min(prev, newTotalPages));
              }}
            />
          </div>
          
          <PaginationProNavigation siblingCount={1} className="shrink-0" />
          
          <div className="flex items-center gap-4 shrink-0">
            <PaginationProInfo 
              format={(current, size, total) => {
                const start = ((current - 1) * size) + 1;
                const end = Math.min(current * size, total);
                return `${start}-${end} of ${total}`;
              }}
              className="whitespace-nowrap"
            />
            <PaginationProGoToPage />
          </div>
        </PaginationProGroup>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Real-world table pagination example showing how to integrate with data tables.',
      },
    },
  },
};

export const Responsive: Story = {
  render: (args) => {
    const [currentPage, setCurrentPage] = useState(5);
    const [pageSize, setPageSize] = useState(10);
    const totalItems = 250;
    const totalPages = Math.ceil(totalItems / pageSize);

    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">Mobile-First Responsive (shadcn Pattern)</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Responsive behavior handled at application level using Tailwind classes. Resize browser to see adaptive layout.
          </p>
          
          {/* Mobile: Vertical layout, Desktop: Horizontal layout */}
          <PaginationProGroup
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={totalItems}
            direction="vertical"
            align="center"
            gap="sm"
            className="flex-col sm:flex-row sm:items-center sm:justify-between"
          >
            <PaginationProInfo 
              showRange={true}
              className="order-last sm:order-first"
            />
            
            {/* Mobile: Compact navigation, Desktop: Full navigation */}
            <div className="contents">
              <PaginationProNavigation 
                siblingCount={1}
                className="hidden sm:block"
              />
              <PaginationProNavigation 
                compact={true}
                siblingCount={0}
                className="sm:hidden"
              />
            </div>
            
            <PaginationProPageSize 
              pageSizes={[5, 10, 20, 50]} 
              onPageSizeChange={setPageSize}
              className="hidden sm:flex"
            />
          </PaginationProGroup>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Ultra Compact Mobile</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Maximum space efficiency with selective component visibility using Tailwind responsive utilities.
          </p>
          
          <PaginationProGroup
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={totalItems}
            direction="vertical"
            align="center"
            gap="sm"
            className="flex-col sm:flex-row sm:justify-between sm:items-center"
          >
            {/* Only show compact navigation */}
            <PaginationProNavigation 
              compact={true}
              siblingCount={0}
            />
            
            {/* Hide info on small screens */}
            <PaginationProInfo 
              showTotal={true}
              format={(current, size, total) => `${total} items`}
              className="hidden md:block text-xs"
            />
            
            {/* Hide page size selector on mobile */}
            <PaginationProPageSize 
              pageSizes={[5, 10, 20]} 
              onPageSizeChange={setPageSize}
              className="hidden lg:flex"
            />
          </PaginationProGroup>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Adaptive Layout with Breakpoints</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Different layouts at different breakpoints: mobile stack → tablet horizontal → desktop full.
          </p>
          
          <PaginationProGroup
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={totalItems}
            direction="horizontal"
            align="between"
            gap="md"
            className="flex-col gap-3 sm:flex-row sm:gap-4 sm:items-center lg:justify-between"
          >
            <PaginationProInfo 
              showRange={true}
              format={(current, size, total, totalPages) => {
                const start = ((current - 1) * size) + 1;
                const end = Math.min(current * size, total);
                return `${start}-${end} of ${total}`;
              }}
              className="text-sm sm:text-xs lg:text-sm"
            />
            
            <PaginationProNavigation 
              siblingCount={1}
              className="order-first sm:order-0"
            />
            
            <PaginationProPageSize 
              pageSizes={[10, 25, 50, 100]} 
              onPageSizeChange={setPageSize}
              className="self-center sm:self-auto"
            />
          </PaginationProGroup>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Responsive design examples following shadcn/ui patterns using Tailwind responsive utilities at application level instead of component configuration.',
      },
    },
  },
};

export const MobileResponsive: Story = {
  // Move state and handler outside render to fix React Hook lint error
  render: function MobileResponsiveStory() {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const totalItems = 100;
    const totalPages = Math.ceil(totalItems / pageSize);
    // Use same handler as other stories to avoid duplicate implementation warning
    const handlePageSizeChange = (newSize: number) => {
      const newTotalPages = Math.ceil(totalItems / newSize);
      setPageSize(newSize);
      setCurrentPage(prev => Math.min(prev, newTotalPages));
    };
    return (
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between w-full gap-4">
        {/* Left: Info (desktop) or PageSize (mobile) */}
        <div className="flex items-center justify-center sm:justify-start">
          <div className="hidden sm:block">
            <PaginationProGroup
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              pageSize={pageSize}
              totalItems={totalItems}
            >
              <PaginationProInfo 
                format={(current, size, total, pages) => `Page ${current} of ${pages}`}
              />
            </PaginationProGroup>
          </div>
          <div className="sm:hidden">
            <PaginationProGroup
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              pageSize={pageSize}
              totalItems={totalItems}
            >
              <PaginationProPageSize 
                pageSizes={[10, 20, 50, 100]}
                onPageSizeChange={handlePageSizeChange}
              />
            </PaginationProGroup>
          </div>
        </div>
        {/* Center: Navigation */}
        <div className="flex items-center justify-center">
          <PaginationProGroup
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={totalItems}
          >
            <PaginationProNavigation siblingCount={1} />
          </PaginationProGroup>
        </div>
        {/* Right: PageSize (desktop) or Info (mobile) */}
        <div className="flex items-center justify-center sm:justify-end">
          <div className="hidden sm:block">
            <PaginationProGroup
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              pageSize={pageSize}
              totalItems={totalItems}
            >
              <PaginationProPageSize 
                pageSizes={[10, 20, 50, 100]}
                onPageSizeChange={handlePageSizeChange}
              />
            </PaginationProGroup>
          </div>
          <div className="sm:hidden">
            <PaginationProGroup
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              pageSize={pageSize}
              totalItems={totalItems}
            >
              <PaginationProInfo 
                format={(current, size, total, pages) => `Page ${current} of ${pages}`}
                className="text-sm whitespace-nowrap"
              />
            </PaginationProGroup>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Production-ready responsive pagination that adapts its layout for mobile and desktop. On desktop (≥640px), shows "Page X of Y" on left, navigation in center, and page size selector on right. On mobile (<640px), page size selector moves to left and info moves to right. Fully supports dark mode. Now uses flex-col on mobile for vertical stacking.',
      },
      source: {
        code: `const [currentPage, setCurrentPage] = useState(1);
const [pageSize, setPageSize] = useState(10);
const totalItems = 100;
const totalPages = Math.ceil(totalItems / pageSize);

return (
  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between w-full gap-4">
    {/* Left: Info (desktop) or PageSize (mobile) */}
    <div className="flex items-center justify-center sm:justify-start">
      <div className="hidden sm:block">
        <PaginationProGroup
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          totalItems={totalItems}
        >
          <PaginationProInfo format={(current, size, total, pages) => Page {current} of {pages}} />
        </PaginationProGroup>
      </div>
      <div className="sm:hidden">
        <PaginationProGroup
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          totalItems={totalItems}
        >
          <PaginationProPageSize pageSizes={[10, 20, 50, 100]} onPageSizeChange={setPageSize} />
        </PaginationProGroup>
      </div>
    </div>
    {/* Center: Navigation */}
    <div className="flex items-center justify-center">
      <PaginationProGroup
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        pageSize={pageSize}
        totalItems={totalItems}
      >
        <PaginationProNavigation siblingCount={1} />
      </PaginationProGroup>
    </div>
    {/* Right: PageSize (desktop) or Info (mobile) */}
    <div className="flex items-center justify-center sm:justify-end">
      <div className="hidden sm:block">
        <PaginationProGroup
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          totalItems={totalItems}
        >
          <PaginationProPageSize pageSizes={[10, 20, 50, 100]} onPageSizeChange={setPageSize} />
        </PaginationProGroup>
      </div>
      <div className="sm:hidden">
        <PaginationProGroup
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          totalItems={totalItems}
        >
          <PaginationProInfo format={(current, size, total, pages) => Page{current} of {pages}} className="text-sm whitespace-nowrap" />
        </PaginationProGroup>
      </div>
    </div>
  </div>
);`
      },
    },
  },
};


export const DetailedInfoPagination: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const totalItems = 100;
    const totalPages = Math.ceil(totalItems / pageSize);
    
    // Handle page size change and adjust current page if needed
    const handlePageSizeChange = (newSize: number) => {
      const newTotalPages = Math.ceil(totalItems / newSize);
      setPageSize(newSize);
      setCurrentPage(prev => Math.min(prev, newTotalPages));
    };
    
    return (
      <div className="space-y-8">
          {/* Desktop: Horizontal layout */}
          {/* Mobile: Vertical stacked layout */}
          <PaginationProGroup
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            totalItems={totalItems}
            direction="vertical"
            align="start"
            className="gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            {/* Mobile: Rows per page at top */}
            <div className="flex items-center gap-2 justify-center sm:hidden">
              <span className="text-sm text-muted-foreground whitespace-nowrap">Rows per page</span>
              <PaginationProPageSize 
                pageSizes={[10, 20, 50, 100]}
                onPageSizeChange={handlePageSizeChange}
              />
            </div>
            
            {/* Desktop: Rows per page on left */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm text-muted-foreground whitespace-nowrap">Rows per page</span>
              <PaginationProPageSize 
                pageSizes={[10, 20, 50, 100]}
                onPageSizeChange={handlePageSizeChange}
              />
            </div>
            
            {/* Desktop: Info text in center */}
            <div className="hidden sm:block">
              <PaginationProInfo 
                format={(current, size, total) => {
                  const start = ((current - 1) * size) + 1;
                  const end = Math.min(current * size, total);
                  return `Showing ${start} of ${end} of ${total} records`;
                }}
              />
            </div>
            
            {/* Mobile: Navigation in center (middle row) */}
            <div className="sm:hidden flex justify-center">
              <PaginationProNavigation 
                compact={true}
              />
            </div>
            
            {/* Desktop: Navigation on right */}
            <div className="hidden sm:flex justify-end">
              <PaginationProNavigation 
                siblingCount={0}
              />
            </div>
            
            {/* Mobile: Info at bottom (centered) */}
            <div className="sm:hidden text-center">
              <PaginationProInfo 
                format={(current, size, total) => {
                  const start = ((current - 1) * size) + 1;
                  const end = Math.min(current * size, total);
                  return `Showing ${start} to ${end} of ${total} records`;
                }}
              />
            </div>
          </PaginationProGroup>

      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Detailed pagination with "Rows per page" selector and comprehensive record information. Desktop shows horizontal layout with info in center, mobile stacks vertically with info at bottom.',
      },
      source: {
        code: `const [currentPage, setCurrentPage] = useState(1);
const [pageSize, setPageSize] = useState(10);
const totalItems = 100;
const totalPages = Math.ceil(totalItems / pageSize);

return (
  <PaginationProGroup
    currentPage={currentPage}
    totalPages={totalPages}
    onPageChange={setCurrentPage}
    pageSize={pageSize}
    totalItems={totalItems}
    direction="vertical"
    align="start"
    className="gap-4 sm:flex-row sm:items-center sm:justify-between"
  >
    {/* Mobile: Rows per page at top */}
    <div className="flex items-center gap-2 justify-center sm:hidden">
      <span className="text-sm text-muted-foreground whitespace-nowrap">Rows per page</span>
      <PaginationProPageSize pageSizes={[10, 20, 50, 100]} onPageSizeChange={setPageSize} />
    </div>
    {/* Desktop: Rows per page on left */}
    <div className="hidden sm:flex items-center gap-2">
      <span className="text-sm text-muted-foreground whitespace-nowrap">Rows per page</span>
      <PaginationProPageSize pageSizes={[10, 20, 50, 100]} onPageSizeChange={setPageSize} />
    </div>
    {/* Desktop: Info text in center */}
    <div className="hidden sm:block">
      <PaginationProInfo format={(current, size, total) => {
        const start = ((current - 1) * size) + 1;
        const end = Math.min(current * size, total);
        return Showing {start} of {end} of total} records;
      }} />
    </div>
    {/* Mobile: Navigation in center (middle row) */}
    <div className="sm:hidden flex justify-center">
      <PaginationProNavigation compact={true} />
    </div>
    {/* Desktop: Navigation on right */}
    <div className="hidden sm:flex justify-end">
      <PaginationProNavigation siblingCount={0} />
    </div>
    {/* Mobile: Info at bottom (centered) */}
    <div className="sm:hidden text-center">
      <PaginationProInfo format={(current, size, total) => {
        const start = ((current - 1) * size) + 1;
        const end = Math.min(current * size, total);
        return Showing {start} to {end} of {total} records;
      }} />
    </div>
  </PaginationProGroup>
);`
      },
    },
  },
};