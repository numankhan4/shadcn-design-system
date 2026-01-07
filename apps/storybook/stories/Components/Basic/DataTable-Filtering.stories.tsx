'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react'
import {
  ColumnDef,
  Column,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
} from '@tanstack/react-table'
import { ChevronUpIcon, ChevronDownIcon, SearchIcon } from '@c4/shad-icons'
import { Checkbox } from '@c4/reactui/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui/components/ui/table'
import { Input } from '@c4/reactui/components/ui/Input'
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui/components/ui/avatar'
import { Label } from '@c4/reactui/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@c4/reactui/components/ui/select'
import { cn, type Payment, type Product } from './datatable-shared'
import paymentData from './data/payments.json'
import productData from './data/products.json'

const meta: Meta = {
  title: 'Components/Basic/DataTable/Filtering',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Column Filter Components ====================

function ColumnFilterComponent({ column }: { column: Column<any, unknown> }) {
  const id = React.useId()
  const columnFilterValue = column.getFilterValue()
  const { filterVariant } = column.columnDef.meta ?? {}
  const columnHeader =
    typeof column.columnDef.header === 'string' ? column.columnDef.header : ''

  const sortedUniqueValues = React.useMemo(() => {
    if (filterVariant === 'range') return []
    const values = Array.from(column.getFacetedUniqueValues().keys())
    const flattenedValues = values.reduce((acc: string[], curr) => {
      if (Array.isArray(curr)) {
        return [...acc, ...curr]
      }
      return [...acc, curr]
    }, [])
    return flattenedValues.slice(0, 5000).sort()
  }, [column.getFacetedUniqueValues(), filterVariant])

  if (filterVariant === 'range') {
    return (
      <div className="flex space-x-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor={`${id}-min`} className="text-xs font-medium">
            Min
          </Label>
          <Input
            id={`${id}-min`}
            type="number"
            value={((columnFilterValue as [number, number])?.[0] ?? '') as string}
            onChange={(e) =>
              column.setFilterValue((old: [number, number]) => [e.target.value, old?.[1]])
            }
            placeholder="Min"
            className="h-9 w-24"
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor={`${id}-max`} className="text-xs font-medium">
            Max
          </Label>
          <Input
            id={`${id}-max`}
            type="number"
            value={((columnFilterValue as [number, number])?.[1] ?? '') as string}
            onChange={(e) =>
              column.setFilterValue((old: [number, number]) => [old?.[0], e.target.value])
            }
            placeholder="Max"
            className="h-9 w-24"
          />
        </div>
      </div>
    )
  }

  if (filterVariant === 'select') {
    return (
      <Select
        value={(columnFilterValue ?? '') as string}
        onValueChange={(value) => column.setFilterValue(value)}
      >
        <SelectTrigger className="h-9">
          <SelectValue placeholder={`Select ${columnHeader.toLowerCase()}`} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value=" ">All</SelectItem>
          {sortedUniqueValues.map((value) => (
            <SelectItem key={value} value={value}>
              {value} ({column.getFacetedUniqueValues().get(value)})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  }

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={`${id}-input`} className="text-xs font-medium">
        {columnHeader}
      </Label>
      <div className="relative">
        <Input
          id={`${id}-input`}
          className="peer pl-9"
          value={(columnFilterValue ?? '') as string}
          onChange={(e) => column.setFilterValue(e.target.value)}
          placeholder={`Search ${columnHeader.toLowerCase()}`}
          type="text"
        />
        <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
          <SearchIcon size={16} />
        </div>
      </div>
    </div>
  )
}

// ==================== Story: Column Filtering with Sorting ====================

export const ColumnFiltering: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = React.useState({})

    const columns = React.useMemo<ColumnDef<Product>[]>(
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
          enableSorting: false,
          enableHiding: false,
        },
        {
          accessorKey: 'product',
          header: ({ column }) => (
            <div
              className={cn(
                'flex items-center gap-1',
                column.getCanSort() && 'cursor-pointer select-none'
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === 'asc'
                    ? 'Sort ascending'
                    : column.getNextSortingOrder() === 'desc'
                      ? 'Sort descending'
                      : 'Clear sort'
                  : undefined
              }
            >
              Product
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => (
            <div className="flex items-center gap-2">
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={row.original.productImage}
                  alt={row.getValue('product')}
                />
                <AvatarFallback>{row.original.fallback}</AvatarFallback>
              </Avatar>
              <div className="font-medium">{row.getValue('product')}</div>
            </div>
          ),
          meta: { filterVariant: 'text' },
        },
        {
          accessorKey: 'price',
          header: ({ column }) => (
            <div
              className={cn(
                'flex items-center justify-end gap-1',
                column.getCanSort() && 'cursor-pointer select-none'
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === 'asc'
                    ? 'Sort ascending'
                    : column.getNextSortingOrder() === 'desc'
                      ? 'Sort descending'
                      : 'Clear sort'
                  : undefined
              }
            >
              Price
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => {
            const price = parseFloat(row.getValue('price'))
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(price)
            return <div className="text-right font-medium">{formatted}</div>
          },
          meta: { filterVariant: 'range' },
        },
        {
          accessorKey: 'availability',
          header: ({ column }) => (
            <div
              className={cn(
                'flex items-center gap-1',
                column.getCanSort() && 'cursor-pointer select-none'
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === 'asc'
                    ? 'Sort ascending'
                    : column.getNextSortingOrder() === 'desc'
                      ? 'Sort descending'
                      : 'Clear sort'
                  : undefined
              }
            >
              Availability
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => <div>{row.getValue('availability')}</div>,
          meta: { filterVariant: 'select' },
        },
        {
          accessorKey: 'rating',
          header: ({ column }) => (
            <div
              className={cn(
                'flex items-center justify-end gap-1',
                column.getCanSort() && 'cursor-pointer select-none'
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === 'asc'
                    ? 'Sort ascending'
                    : column.getNextSortingOrder() === 'desc'
                      ? 'Sort descending'
                      : 'Clear sort'
                  : undefined
              }
            >
              Rating
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => <div className="text-right">{row.getValue('rating')}</div>,
          meta: { filterVariant: 'range' },
        },
      ],
      []
    )

    const table = useReactTable({
      data: productData,
      columns,
      onSortingChange: setSorting,
      onColumnFiltersChange: setColumnFilters,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      onColumnVisibilityChange: setColumnVisibility,
      onRowSelectionChange: setRowSelection,
      getFacetedRowModel: getFacetedRowModel(),
      getFacetedUniqueValues: getFacetedUniqueValues(),
      getFacetedMinMaxValues: getFacetedMinMaxValues(),
      state: { sorting, columnFilters, columnVisibility, rowSelection },
    })

    return (
      <div className="w-full max-w-5xl mx-auto px-4 space-y-4">
        <div className="flex flex-wrap gap-4">
          {table
            .getAllColumns()
            .filter((column) => column.getCanFilter() && column.columnDef.meta?.filterVariant)
            .map((column) => (
              <div key={column.id}>
                <ColumnFilterComponent column={column} />
              </div>
            ))}
        </div>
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
        <p className="text-muted-foreground mt-4 text-center text-sm">
          Use filters above to search. Click column headers to sort.
        </p>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with column filtering (text, range, select) and sortable columns. Demonstrates multiple filter types working together with sorting.',
      },
    },
  },
}

// ==================== Story: Sortable Columns ====================

export const SortableColumns: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([])

    const columns = React.useMemo<ColumnDef<Payment>[]>(
      () => [
        {
          accessorKey: 'name',
          header: ({ column }) => (
            <div
              className={cn(
                'flex items-center gap-1',
                column.getCanSort() && 'cursor-pointer select-none'
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === 'asc'
                    ? 'Sort ascending'
                    : column.getNextSortingOrder() === 'desc'
                      ? 'Sort descending'
                      : 'Clear sort'
                  : undefined
              }
            >
              Name
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => <div className="font-medium">{row.getValue('name')}</div>,
        },
        {
          accessorKey: 'status',
          header: ({ column }) => (
            <div
              className={cn(
                'flex items-center gap-1',
                column.getCanSort() && 'cursor-pointer select-none'
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === 'asc'
                    ? 'Sort ascending'
                    : column.getNextSortingOrder() === 'desc'
                      ? 'Sort descending'
                      : 'Clear sort'
                  : undefined
              }
            >
              Status
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => <div className="capitalize">{row.getValue('status')}</div>,
        },
        {
          accessorKey: 'email',
          header: ({ column }) => (
            <div
              className={cn(
                'flex items-center gap-1',
                column.getCanSort() && 'cursor-pointer select-none'
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === 'asc'
                    ? 'Sort ascending'
                    : column.getNextSortingOrder() === 'desc'
                      ? 'Sort descending'
                      : 'Clear sort'
                  : undefined
              }
            >
              Email
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => <div className="lowercase">{row.getValue('email')}</div>,
        },
        {
          accessorKey: 'amount',
          header: ({ column }) => (
            <div
              className={cn(
                'flex items-center justify-end gap-1',
                column.getCanSort() && 'cursor-pointer select-none'
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === 'asc'
                    ? 'Sort ascending'
                    : column.getNextSortingOrder() === 'desc'
                      ? 'Sort descending'
                      : 'Clear sort'
                  : undefined
              }
            >
              Amount
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => {
            const amount = parseFloat(row.getValue('amount'))
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(amount)
            return <div className="text-right font-medium">{formatted}</div>
          },
        },
      ],
      []
    )

    const table = useReactTable({
      data: paymentData,
      columns,
      onSortingChange: setSorting,
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      enableSorting: true,
      state: {
        sorting,
      },
    })

    return (
      <div className="w-full">
        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="bg-muted/50 dark:bg-muted/50 text-sm font-medium"
                    >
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
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className="bg-background dark:bg-background text-xs"
                      >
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
        <p className="text-muted-foreground mt-4 text-center text-sm">
          Click column headers to sort ascending/descending
        </p>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with sortable columns. Click column headers to sort ascending/descending. Each column shows sort indicators when active.',
      },
    },
  },
}
