import type { Meta, StoryObj } from '@storybook/react';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../../components/ui/pagination";
import { useId, useState } from 'react'
import { Label } from '../../../components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select'
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../components/ui/tooltip'
import { ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from "@c4/shad-icons"
import { Input } from '../../../components/ui/Input'
import { Button } from '../../../components/ui/Button'

/**
 * Pagination with page navigation, next and previous links.
 */
const meta = {
  title: "Components/Basic/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  argTypes: {},
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the pagination.
 */

export const Default: Story = {};


/** * Pagination with an active page.
 */
export const WithActivePage: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};



export const ManyPages: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">10</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">11</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            12
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">13</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">20</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};


/** * Minimal pagination (often used in sliders or mobile UIs).
 */
export const PrevNextOnly: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};


/** * Showcases when the first or last page disables navigation.
 */
export const DisabledPrevious: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" aria-disabled="true" className="opacity-50 pointer-events-none" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};



export const TablePagination: Story = {

  render: (args) => {
    const pages = [1, 2, 3]
    const id = useId()
    return (
      <>
        <div className='flex w-full flex-wrap items-center justify-between gap-6 max-sm:justify-center'>
          <div className='flex shrink-0 items-center gap-3'>
            <Label htmlFor={id}>Rows per page</Label>
            <Select defaultValue='10'>
              <SelectTrigger id={id} className='w-fit whitespace-nowrap'>
                <SelectValue placeholder='Select number of results' />
              </SelectTrigger>
              <SelectContent className='[&_*[role=option]]:pr-8 [&_*[role=option]]:pl-2 [&_*[role=option]>span]:right-2 [&_*[role=option]>span]:left-auto'>
                <SelectItem value='10'>10</SelectItem>
                <SelectItem value='25'>25</SelectItem>
                <SelectItem value='50'>50</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='text-muted-foreground flex grow items-center justify-end whitespace-nowrap max-sm:justify-center'>
            <p className='text-muted-foreground text-sm whitespace-nowrap' aria-live='polite'>
              Showing <span className='text-foreground'>1</span> to <span className='text-foreground'>10</span> of{' '}
              <span className='text-foreground'>100</span> products
            </p>
          </div>
          <Pagination className='w-fit max-sm:mx-0'>
            <PaginationContent>
              <PaginationItem>
                <PaginationLink  aria-label='Go to first page' size='icon' className='rounded-full'>
                  <ChevronFirstIcon className='h-4 w-4' />
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink  aria-label='Go to previous page' size='icon' className='rounded-full'>
                  <ChevronLeftIcon className='h-4 w-4' />
                </PaginationLink>
              </PaginationItem>
              {pages.map(page => (
                <PaginationItem key={page}>
                  <PaginationLink  isActive={page === 2} className='rounded-full'>
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <PaginationEllipsis />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>2 other pages</p>
                  </TooltipContent>
                </Tooltip>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink  aria-label='Go to next page' size='icon' className='rounded-full'>
                  <ChevronRightIcon className='h-4 w-4' />
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink  aria-label='Go to last page' size='icon' className='rounded-full'>
                  <ChevronLastIcon className='h-4 w-4' />
                </PaginationLink>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </>
    )
  }
}

/**
 * Pagination with "Go to Page" input that allows users to jump to a specific page.
 * If the entered page number exceeds the total pages, it navigates to the last page.
 */
export const WithGoToPage: Story = {
  render: (args) => {
    const [currentPage, setCurrentPage] = useState(1)
    const [pageInput, setPageInput] = useState('')
    const totalPages = 20

    const handleGoToPage = () => {
      const pageNumber = parseInt(pageInput, 10)
      
      if (isNaN(pageNumber) || pageNumber < 1) {
        // Invalid input - go to first page
        setCurrentPage(1)
      } else if (pageNumber > totalPages) {
        // Exceeds total pages - go to last page
        setCurrentPage(totalPages)
      } else {
        // Valid page number
        setCurrentPage(pageNumber)
      }
      
      setPageInput('') // Clear input after navigation
    }

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        handleGoToPage()
      }
    }

    const handlePrevious = () => {
      setCurrentPage(prev => Math.max(1, prev - 1))
    }

    const handleNext = () => {
      setCurrentPage(prev => Math.min(totalPages, prev + 1))
    }

    const handlePageClick = (page: number) => {
      setCurrentPage(page)
    }

    // Generate visible page numbers
    const getVisiblePages = () => {
      const delta = 2
      const range = []
      const rangeWithDots = []
      let l

      for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
          range.push(i)
        }
      }

      for (let i of range) {
        if (l) {
          if (i - l === 2) {
            rangeWithDots.push(l + 1)
          } else if (i - l !== 1) {
            rangeWithDots.push('...')
          }
        }
        rangeWithDots.push(i)
        l = i
      }

      return rangeWithDots
    }

    const visiblePages = getVisiblePages()

    return (
      <div className="flex flex-col gap-6 items-center">
        <div className="flex items-center gap-3">
          <Label htmlFor="page-input" className="text-sm font-medium">
            Go to page:
          </Label>
          <Input
            id="page-input"
            min="1"
            max={totalPages}
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`1-${totalPages}`}
            className="w-24"
          />
          <Button onClick={handleGoToPage} size="sm">
            Go
          </Button>
        </div>

        <div className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </div>

        <Pagination {...args}>
          <PaginationContent>
            <PaginationItem>
              <PaginationLink
                onClick={handlePrevious}
                aria-disabled={currentPage === 1}
                className={currentPage === 1 ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}
                aria-label="Go to previous page"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </PaginationLink>
            </PaginationItem>

            {visiblePages.map((page, index) => (
              <PaginationItem key={index}>
                {page === '...' ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink
                    onClick={() => handlePageClick(page as number)}
                    isActive={currentPage === page}
                    className="cursor-pointer"
                  >
                    {page}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationLink
                onClick={handleNext}
                aria-disabled={currentPage === totalPages}
                className={currentPage === totalPages ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}
                aria-label="Go to next page"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </PaginationLink>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    )
  }
}

/**
 * Compact pagination layout with rows per page selector, showing text, and page input.
 * Matches common table pagination patterns.
 */
export const CompactWithPageInput: Story = {
  render: (args) => {
    const [currentPage, setCurrentPage] = useState(1)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const [pageInput, setPageInput] = useState('')
    const totalItems = 100
    const totalPages = Math.ceil(totalItems / rowsPerPage)

    const startItem = (currentPage - 1) * rowsPerPage + 1
    const endItem = Math.min(currentPage * rowsPerPage, totalItems)

    const handleGoToPage = () => {
      const pageNumber = parseInt(pageInput, 10)
      
      if (isNaN(pageNumber) || pageNumber < 1) {
        setCurrentPage(1)
      } else if (pageNumber > totalPages) {
        setCurrentPage(totalPages)
      } else {
        setCurrentPage(pageNumber)
      }
      
      setPageInput('')
    }

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        handleGoToPage()
      }
    }

    const handlePrevious = () => {
      setCurrentPage(prev => Math.max(1, prev - 1))
    }

    const handleNext = () => {
      setCurrentPage(prev => Math.min(totalPages, prev + 1))
    }

    const handleRowsPerPageChange = (value: string) => {
      const newRowsPerPage = parseInt(value, 10)
      setRowsPerPage(newRowsPerPage)
      // Reset to page 1 when changing rows per page
      setCurrentPage(1)
    }

    return (
      <div className="flex items-center justify-between gap-4 w-full max-w-4xl px-4">
        {/* Rows per page */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground whitespace-nowrap">Rows per page</span>
          <Select value={rowsPerPage.toString()} onValueChange={handleRowsPerPageChange}>
            <SelectTrigger className="w-[70px] h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Showing text */}
        <div className="text-sm text-muted-foreground whitespace-nowrap">
          Showing {startItem} of {endItem} of {totalItems} products
        </div>

        {/* Pagination controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="h-8"
          >
            Previous
          </Button>

          <Input
            type="number"
            min="1"
            max={totalPages}
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            onKeyPress={handleKeyPress}
            onBlur={handleGoToPage}
            placeholder={currentPage.toString().padStart(2, '0')}
            className="w-14 h-8 text-center px-2 text-sm font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
          />

          <Button
            variant="outline"
            size="sm"
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="h-8"
          >
            Next
          </Button>
        </div>
      </div>
    )
  },
  parameters: {
    layout: "centered",
  },
}
 