'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react'
import {
  ColumnDef,
  PaginationState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ChevronUpIcon, ChevronDownIcon, ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from '@c4/shad-icons'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui/components/ui/table'
import { Button } from '@c4/reactui/components/ui/Button'
import { Checkbox } from '@c4/reactui/components/ui/checkbox'
import { Label } from '@c4/reactui/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@c4/reactui/components/ui/select'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from '@c4/reactui/components/ui/pagination'
import { Badge } from '@c4/reactui/components/ui/badge'
import { cn } from './datatable-shared'

const meta: Meta = {
  title: 'Components/Basic/DataTable/Pagination',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Types ====================

type PaginatedItem = {
  product_name: string
  price: string
  availability: 'In Stock' | 'Out of Stock' | 'Limited'
}

// ==================== Mock Data ====================

const mockPaginatedData: PaginatedItem[] = [
  { product_name: 'iPhone 15 Pro Max', price: '$1,199', availability: 'In Stock' },
  { product_name: 'Samsung Galaxy S24 Ultra', price: '$1,299', availability: 'In Stock' },
  { product_name: 'Google Pixel 8 Pro', price: '$999', availability: 'Limited' },
  { product_name: 'OnePlus 12', price: '$899', availability: 'In Stock' },
  { product_name: 'Xiaomi 14 Pro', price: '$799', availability: 'Out of Stock' },
  { product_name: 'Sony Xperia 1 V', price: '$1,399', availability: 'Limited' },
  { product_name: 'ASUS ROG Phone 7', price: '$1,099', availability: 'In Stock' },
  { product_name: 'Motorola Edge 40 Pro', price: '$699', availability: 'In Stock' },
  { product_name: 'Nothing Phone 2', price: '$599', availability: 'Out of Stock' },
  { product_name: 'Oppo Find X6 Pro', price: '$899', availability: 'Limited' },
  { product_name: 'Realme GT 5', price: '$549', availability: 'In Stock' },
  { product_name: 'Vivo X100 Pro', price: '$799', availability: 'In Stock' },
  { product_name: 'Honor Magic 6 Pro', price: '$849', availability: 'Limited' },
  { product_name: 'Nokia XR21', price: '$649', availability: 'In Stock' },
  { product_name: 'BlackBerry Key3', price: '$799', availability: 'Out of Stock' },
  { product_name: 'Fairphone 5', price: '$699', availability: 'In Stock' },
  { product_name: 'ZTE Axon 50 Ultra', price: '$749', availability: 'Limited' },
  { product_name: 'TCL 40 XE 5G', price: '$399', availability: 'In Stock' },
  { product_name: 'Alcatel 3L Plus', price: '$249', availability: 'In Stock' },
  { product_name: 'Infinix Zero 30', price: '$329', availability: 'Out of Stock' },
  { product_name: 'Tecno Phantom X2 Pro', price: '$599', availability: 'In Stock' },
  { product_name: 'Lenovo Legion Y90', price: '$999', availability: 'Limited' },
  { product_name: 'Nubia Red Magic 9 Pro', price: '$899', availability: 'In Stock' },
  { product_name: 'Sharp Aquos R8 Pro', price: '$849', availability: 'In Stock' },
  { product_name: 'Meizu 21 Pro', price: '$699', availability: 'Out of Stock' },
]

// ==================== Story: Paginated with Navigation Buttons ====================

export const PaginatedDataTable: Story = {
  render: () => {
    const id = React.useId()

    const [pagination, setPagination] = React.useState<PaginationState>({
      pageIndex: 0,
      pageSize: 5,
    })

    const [sorting, setSorting] = React.useState<SortingState>([
      {
        id: 'product_name',
        desc: false,
      },
    ])

    const [data, setData] = React.useState<PaginatedItem[]>(mockPaginatedData)

    React.useEffect(() => {
      async function fetchPosts() {
        try {
          const res = await fetch(
            'https://cdn.jsdelivr.net/gh/themeselection/fy-assets/assets/json/mobile-stock.json'
          )
          if (res.ok) {
            const fetchedData = await res.json()
            if (Array.isArray(fetchedData) && fetchedData.length > 0) {
              setData(fetchedData)
            }
          }
        } catch (error) {
          // Use mock data on error
          console.log('Using mock data')
        }
      }
      fetchPosts()
    }, [])

    const columns = React.useMemo<ColumnDef<PaginatedItem>[]>(
      () => [
        {
          id: 'select',
          header: ({ table }) => (
            <Checkbox
              checked={
                table.getIsAllPageRowsSelected()
                  ? true
                  : table.getIsSomePageRowsSelected()
                    ? 'indeterminate'
                    : false
              }
              onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
              aria-label="Select all"
            />
          ),
          cell: ({ row }) => (
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value) => row.toggleSelected(!!value)}
              aria-label="Select row"
            />
          ),
          size: 28,
          enableSorting: false,
        },
        {
          header: ({ column }) => (
            <Button
              variant="ghost"
              className="-ml-4"
              onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
              Product Name
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="ml-2 h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="ml-2 h-4 w-4" />
              ) : null}
            </Button>
          ),
          accessorKey: 'product_name',
          cell: ({ row }) => <div className="font-medium">{row.getValue('product_name')}</div>,
        },
        {
          header: 'Price',
          accessorKey: 'price',
          cell: ({ row }) => <div className="font-medium">{row.getValue('price')}</div>,
        },
        {
          header: 'Availability',
          accessorKey: 'availability',
          cell: ({ row }) => {
            const availability = row.getValue('availability') as string

            const styles = {
              'In Stock':
                'bg-green-600/10 text-success-alt focus-visible:ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40',
              'Out of Stock':
                'bg-destructive/10 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive',
              Limited:
                'bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:focus-visible:ring-amber-400/40',
            }[availability]

            return (
              <Badge className={cn('rounded-full border-none focus-visible:outline-none', styles)}>
                {row.getValue('availability')}
              </Badge>
            )
          },
        },
      ],
      []
    )

    const [rowSelection, setRowSelection] = React.useState({})

    const table = useReactTable({
      data,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onSortingChange: setSorting,
      onPaginationChange: setPagination,
      onRowSelectionChange: setRowSelection,
      state: {
        sorting,
        pagination,
        rowSelection,
      },
    })

    return (
      <div className="w-full space-y-4">
        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && 'selected'}
                    className="border-b border-border"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-3">
            <Label htmlFor={id} className="max-sm:sr-only">
              Rows per page
            </Label>
            <Select
              value={table.getState().pagination.pageSize.toString()}
              onValueChange={(value) => {
                table.setPageSize(Number(value))
              }}
            >
              <SelectTrigger id={id} className="w-fit whitespace-nowrap">
                <SelectValue placeholder="Select number of results" />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 25, 50].map((pageSize) => (
                  <SelectItem key={pageSize} value={pageSize.toString()}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="text-muted-foreground flex grow justify-end text-sm whitespace-nowrap order-3 sm:order-2">
            <p className="text-muted-foreground text-sm whitespace-nowrap" aria-live="polite">
              <span className="text-foreground">
                {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}-
                {Math.min(
                  Math.max(
                    table.getState().pagination.pageIndex *
                      table.getState().pagination.pageSize +
                      table.getState().pagination.pageSize,
                    0
                  ),
                  table.getRowCount()
                )}
              </span>{' '}
              of <span className="text-foreground">{table.getRowCount().toString()}</span>
            </p>
          </div>

          <div className="order-2 sm:order-3">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <Button
                    size="icon"
                    variant="outline"
                    className="disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => table.firstPage()}
                    disabled={!table.getCanPreviousPage()}
                    aria-label="Go to first page"
                  >
                    <ChevronFirstIcon size={16} aria-hidden="true" />
                  </Button>
                </PaginationItem>

                <PaginationItem>
                  <Button
                    size="icon"
                    variant="outline"
                    className="disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                    aria-label="Go to previous page"
                  >
                    <ChevronLeftIcon size={16} aria-hidden="true" />
                  </Button>
                </PaginationItem>

                <PaginationItem>
                  <Button
                    size="icon"
                    variant="outline"
                    className="disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                    aria-label="Go to next page"
                  >
                    <ChevronRightIcon size={16} aria-hidden="true" />
                  </Button>
                </PaginationItem>

                <PaginationItem>
                  <Button
                    size="icon"
                    variant="outline"
                    className="disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => table.lastPage()}
                    disabled={!table.getCanNextPage()}
                    aria-label="Go to last page"
                  >
                    <ChevronLastIcon size={16} aria-hidden="true" />
                  </Button>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Paginated data table with first/previous/next/last navigation buttons. Features sortable columns, row selection, and customizable page size. Loads data from API.',
      },
    },
  },
}

// ==================== Story: Smart Pagination with Ellipsis ====================

function usePagination(currentPage: number, totalPages: number) {
  return React.useMemo(() => {
    const delta = 2
    const range: (number | string)[] = []
    const rangeWithDots: (number | string)[] = []

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i)
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...')
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages)
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages)
    }

    return rangeWithDots
  }, [currentPage, totalPages])
}

export const DataTableWithPagination: Story = {
  render: () => {
    const id = React.useId()
    const [pagination, setPagination] = React.useState<PaginationState>({
      pageIndex: 0,
      pageSize: 5,
    })
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [data, setData] = React.useState<PaginatedItem[]>(mockPaginatedData)

    React.useEffect(() => {
      async function fetchPosts() {
        try {
          const res = await fetch(
            'https://cdn.jsdelivr.net/gh/themeselection/fy-assets/assets/json/mobile-stock.json'
          )
          if (res.ok) {
            const fetchedData = await res.json()
            if (Array.isArray(fetchedData) && fetchedData.length > 0) {
              setData(fetchedData)
            }
          }
        } catch (error) {
          // Use mock data on error
          console.log('Using mock data')
        }
      }
      fetchPosts()
    }, [])

    const columns = React.useMemo<ColumnDef<PaginatedItem>[]>(
      () => [
        {
          header: ({ column }) => (
            <Button
              variant="ghost"
              className="-ml-4"
              onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
              Product Name
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="ml-2 h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="ml-2 h-4 w-4" />
              ) : null}
            </Button>
          ),
          accessorKey: 'product_name',
          cell: ({ row }) => <div className="font-medium">{row.getValue('product_name')}</div>,
        },
        {
          header: 'Price',
          accessorKey: 'price',
          cell: ({ row }) => <div className="font-medium">{row.getValue('price')}</div>,
        },
        {
          header: 'Availability',
          accessorKey: 'availability',
          cell: ({ row }) => {
            const availability = row.getValue('availability') as string
            const styles = {
              'In Stock':
                'bg-green-600/10 text-success-alt dark:bg-green-400/10 dark:text-green-400',
              'Out of Stock': 'bg-destructive/10 text-destructive',
              Limited: 'bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400',
            }[availability]

            return (
              <Badge className={cn('rounded-full border-none', styles)}>
                {row.getValue('availability')}
              </Badge>
            )
          },
        },
      ],
      []
    )

    const table = useReactTable({
      data,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onSortingChange: setSorting,
      onPaginationChange: setPagination,
      state: {
        sorting,
        pagination,
      },
    })

    const pageNumbers = usePagination(
      table.getState().pagination.pageIndex + 1,
      table.getPageCount()
    )

    return (
      <div className="w-full space-y-4">
        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} className="border-b border-border">
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-3">
            <Label htmlFor={id} className="max-sm:sr-only">
              Rows per page
            </Label>
            <Select
              value={table.getState().pagination.pageSize.toString()}
              onValueChange={(value) => table.setPageSize(Number(value))}
            >
              <SelectTrigger id={id} className="w-fit whitespace-nowrap">
                <SelectValue placeholder="Select page size" />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 25, 50].map((pageSize) => (
                  <SelectItem key={pageSize} value={pageSize.toString()}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="text-muted-foreground flex grow justify-end text-sm whitespace-nowrap order-3 sm:order-2">
            <p className="text-sm whitespace-nowrap">
              <span className="text-foreground">
                {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}-
                {Math.min(
                  (table.getState().pagination.pageIndex + 1) *
                    table.getState().pagination.pageSize,
                  table.getRowCount()
                )}
              </span>{' '}
              of <span className="text-foreground">{table.getRowCount()}</span>
            </p>
          </div>

          <div className="order-2 sm:order-3">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                    aria-label="Go to previous page"
                    className="disabled:pointer-events-none disabled:opacity-50"
                  />
                </PaginationItem>

                {pageNumbers.map((pageNumber, i) =>
                  pageNumber === '...' ? (
                    <PaginationItem key={`ellipsis-${i}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={pageNumber}>
                      <PaginationLink
                        isActive={table.getState().pagination.pageIndex === Number(pageNumber) - 1}
                        onClick={() => table.setPageIndex(Number(pageNumber) - 1)}
                      >
                        {pageNumber}
                      </PaginationLink>
                    </PaginationItem>
                  )
                )}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                    aria-label="Go to next page"
                    className="disabled:pointer-events-none disabled:opacity-50"
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with smart pagination featuring numbered page buttons and ellipsis indicators for large page counts. Uses custom usePagination hook for page range calculation.',
      },
    },
  },
}
