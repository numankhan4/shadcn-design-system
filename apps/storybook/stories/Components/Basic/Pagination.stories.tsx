import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@c4/reactui/components/ui/pagination";
import { useId } from 'react'
import { Label } from '@c4/reactui/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@c4/reactui/components/ui/select'
import { Tooltip, TooltipContent, TooltipTrigger } from '@c4/reactui/components/ui/tooltip'
import { ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from "@c4/shad-icons"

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
                <PaginationLink href="#" aria-label='Go to first page' size='icon' className='rounded-full'>
                  <ChevronFirstIcon className='h-4 w-4' />
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" aria-label='Go to previous page' size='icon' className='rounded-full'>
                  <ChevronLeftIcon className='h-4 w-4' />
                </PaginationLink>
              </PaginationItem>
              {pages.map(page => (
                <PaginationItem key={page}>
                  <PaginationLink isActive={page === 2} className='rounded-full'>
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
                <PaginationLink href="#" aria-label='Go to next page' size='icon' className='rounded-full'>
                  <ChevronRightIcon className='h-4 w-4' />
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" aria-label='Go to last page' size='icon' className='rounded-full'>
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
  