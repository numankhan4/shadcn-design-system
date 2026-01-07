'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react'
import {
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { restrictToHorizontalAxis } from '@dnd-kit/modifiers'
import {
  arrayMove,
  horizontalListSortingStrategy,
  SortableContext,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  ChevronUpIcon,
  ChevronDownIcon,
  GripVerticalIcon,
  PinOffIcon,
  EllipsisIcon,
  ArrowLeftFromLineIcon,
  ArrowRightFromLineIcon,
} from '@c4/shad-icons'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui/components/ui/table'
import { Button } from '@c4/reactui/components/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@c4/reactui/components/ui/dropdown-menu'
import { type Payment } from './datatable-shared'
import paymentData from './data/payments.json'
import employeeData from './data/employees.json'

const meta: Meta = {
  title: 'Components/Basic/DataTable/Columns',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Story: Resizable Columns ====================

const resizableData = paymentData.slice(0, 5).map((p) => ({
  ...p,
  dueDate: '2023-10-01',
}))

export const ResizableColumns: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [rowSelection, setRowSelection] = React.useState({})

    const columns = React.useMemo<ColumnDef<Payment & { dueDate: string }>[]>(
      () => [
        {
          accessorKey: 'name',
          header: () => <div className="truncate">Name</div>,
          cell: ({ row }) => <div className="truncate font-medium">{row.getValue('name')}</div>,
        },
        {
          accessorKey: 'status',
          header: () => <div className="truncate">Status</div>,
          cell: ({ row }) => (
            <div className="truncate capitalize">{row.getValue('status')}</div>
          ),
        },
        {
          accessorKey: 'email',
          header: () => <div className="truncate">Email</div>,
          cell: ({ row }) => <div className="truncate lowercase">{row.getValue('email')}</div>,
        },
        {
          accessorKey: 'dueDate',
          header: () => <div className="truncate">Due Date</div>,
          cell: ({ row }) => <div className="truncate">{row.getValue('dueDate')}</div>,
        },
        {
          accessorKey: 'amount',
          header: () => <div className="truncate text-right">Amount</div>,
          cell: ({ row }) => {
            const amount = parseFloat(row.getValue('amount'))
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(amount)
            return <div className="truncate text-right font-medium">{formatted}</div>
          },
        },
      ],
      []
    )

    const table = useReactTable({
      data: resizableData,
      columns,
      onSortingChange: setSorting,
      onColumnFiltersChange: setColumnFilters,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      onRowSelectionChange: setRowSelection,
      columnResizeMode: 'onChange',
      enableColumnResizing: true,
      state: { sorting, columnFilters, rowSelection },
    })

    return (
      <div className="w-full max-w-3xl mx-auto space-y-4">
        <div className="rounded-md border overflow-hidden">
          <Table
            className="table-fixed"
            style={{
              width: table.getCenterTotalSize(),
            }}
          >
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead
                        key={header.id}
                        className="group/head relative h-10 select-none last:[&>.cursor-col-resize]:opacity-0"
                        colSpan={header.colSpan}
                        style={{
                          width: header.getSize(),
                        }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getCanResize() && (
                          <div
                            onDoubleClick={() => header.column.resetSize()}
                            onMouseDown={header.getResizeHandler()}
                            onTouchStart={header.getResizeHandler()}
                            className="group-last/head:hidden absolute top-0 h-full w-4 cursor-col-resize user-select-none touch-none -right-2 z-10 flex justify-center before:absolute before:w-px before:inset-y-0 before:bg-border before:translate-x-px"
                          />
                        )}
                      </TableHead>
                    )
                  })}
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
                      <TableCell key={cell.id} className="truncate">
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
          Drag column borders to resize. Double-click to reset.
        </p>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with resizable columns. Drag the column borders to resize, double-click to reset to original size.',
      },
    },
  },
}

// ==================== Story: Pinnable Columns ====================

type PinnableProduct = {
  productId: number
  productName: string
  category: string
  stockQuantity: number
  price: number
  supplier: string
  discontinued: 'no' | 'yes'
}

const pinnableProductData: PinnableProduct[] = [
  {
    productId: 1,
    productName: 'Apple iPhone 14',
    category: 'Smartphones',
    stockQuantity: 4550,
    price: 1500,
    supplier: 'Dixon Electronics',
    discontinued: 'no',
  },
  {
    productId: 2,
    productName: 'Metal frame table',
    category: 'Furniture',
    stockQuantity: 150,
    price: 540,
    supplier: 'Milton Furniture',
    discontinued: 'no',
  },
  {
    productId: 3,
    productName: 'Xiaomi A series',
    category: 'electronics',
    stockQuantity: 1500,
    price: 2200,
    supplier: 'Xiaomi Electronics',
    discontinued: 'yes',
  },
  {
    productId: 4,
    productName: 'RC Monster Truck',
    category: 'Toys',
    stockQuantity: 10500,
    price: 250,
    supplier: 'Lego Toys',
    discontinued: 'no',
  },
  {
    productId: 5,
    productName: 'Glass Water Bottle',
    category: 'Kitchenware',
    stockQuantity: 5503,
    price: 69,
    supplier: 'Kitchen Essentials',
    discontinued: 'no',
  },
  {
    productId: 6,
    productName: 'BenQ Monitor 24',
    category: 'Electronics',
    stockQuantity: 600,
    price: 1000,
    supplier: 'BenQ Electronics',
    discontinued: 'yes',
  },
]

const getPinningStyles = (column: any): React.CSSProperties => {
  const isPinned = column.getIsPinned()
  return {
    left: isPinned === 'left' ? `${column.getStart('left')}px` : undefined,
    right: isPinned === 'right' ? `${column.getAfter('right')}px` : undefined,
    position: isPinned ? 'sticky' : 'relative',
    zIndex: isPinned ? 1 : 0,
  }
}

export const PinnableColumns: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([])

    const columns = React.useMemo<ColumnDef<PinnableProduct>[]>(
      () => [
        {
          header: 'Product Name',
          accessorKey: 'productName',
          cell: ({ row }) => <div className="font-medium">{row.getValue('productName')}</div>,
        },
        {
          header: 'Category',
          accessorKey: 'category',
          cell: ({ row }) => <div>{row.getValue('category')}</div>,
        },
        {
          header: 'Stock Quantity',
          accessorKey: 'stockQuantity',
          cell: ({ row }) => <div>{row.getValue('stockQuantity')}</div>,
        },
        {
          header: 'Price',
          accessorKey: 'price',
          cell: ({ row }) => {
            const price = parseFloat(row.getValue('price'))
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(price)
            return <div>{formatted}</div>
          },
        },
        {
          header: 'Supplier',
          accessorKey: 'supplier',
          cell: ({ row }) => <div>{row.getValue('supplier')}</div>,
        },
        {
          header: 'Discontinued',
          accessorKey: 'discontinued',
          cell: ({ row }) => <div className="capitalize">{row.getValue('discontinued')}</div>,
        },
      ],
      []
    )

    const table = useReactTable({
      data: pinnableProductData,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onSortingChange: setSorting,
      state: {
        sorting,
      },
      enableSortingRemoval: false,
    })

    return (
      <div className="w-full">
        <div className="rounded-md border overflow-hidden">
          <Table className="[&_td]:border-border [&_th]:border-border border-separate border-spacing-0 [&_tfoot_td]:border-t [&_th]:border-b [&_tr]:border-none [&_tr:not(:last-child)_td]:border-b">
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const { column } = header
                    const isPinned = column.getIsPinned()
                    const isLastLeftPinned = isPinned === 'left' && column.getIsLastColumn('left')
                    const isFirstRightPinned =
                      isPinned === 'right' && column.getIsFirstColumn('right')

                    return (
                      <TableHead
                        key={header.id}
                        className="data-pinned:bg-muted relative h-10 truncate [&:not([data-pinned]):has(+[data-pinned])_div.cursor-col-resize:last-child]:opacity-0 [&[data-last-col=left]_div.cursor-col-resize:last-child]:opacity-0 [&[data-pinned=right]:last-child_div.cursor-col-resize:last-child]:opacity-0"
                        colSpan={header.colSpan}
                        style={{ ...getPinningStyles(column) }}
                        data-pinned={isPinned || undefined}
                        data-last-col={
                          isLastLeftPinned ? 'left' : isFirstRightPinned ? 'right' : undefined
                        }
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate">
                            {header.isPlaceholder
                              ? null
                              : flexRender(header.column.columnDef.header, header.getContext())}
                          </span>

                          {!header.isPlaceholder &&
                            header.column.getCanPin() &&
                            (header.column.getIsPinned() ? (
                              <Button
                                size="icon"
                                variant="ghost"
                                className="-mr-1 size-7 shadow-none"
                                onClick={() => header.column.pin(false)}
                                aria-label={`Unpin ${header.column.columnDef.header as string} column`}
                                title={`Unpin ${header.column.columnDef.header as string} column`}
                              >
                                <PinOffIcon className="opacity-60" size={16} aria-hidden="true" />
                              </Button>
                            ) : (
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="-mr-1 size-7 shadow-none"
                                    aria-label={`Pin options for ${header.column.columnDef.header as string} column`}
                                    title={`Pin options for ${header.column.columnDef.header as string} column`}
                                  >
                                    <EllipsisIcon
                                      className="opacity-60"
                                      size={16}
                                      aria-hidden="true"
                                    />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => header.column.pin('left')}>
                                    <ArrowLeftFromLineIcon
                                      size={16}
                                      className="opacity-60"
                                      aria-hidden="true"
                                    />
                                    Stick to left
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => header.column.pin('right')}>
                                    <ArrowRightFromLineIcon
                                      size={16}
                                      className="opacity-60"
                                      aria-hidden="true"
                                    />
                                    Stick to right
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            ))}
                        </div>
                      </TableHead>
                    )
                  })}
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
                    {row.getVisibleCells().map((cell) => {
                      const { column } = cell
                      const isPinned = column.getIsPinned()
                      const isLastLeftPinned =
                        isPinned === 'left' && column.getIsLastColumn('left')
                      const isFirstRightPinned =
                        isPinned === 'right' && column.getIsFirstColumn('right')

                      return (
                        <TableCell
                          key={cell.id}
                          className="data-pinned:bg-background truncate"
                          style={{ ...getPinningStyles(column) }}
                          data-pinned={isPinned || undefined}
                          data-last-col={
                            isLastLeftPinned ? 'left' : isFirstRightPinned ? 'right' : undefined
                          }
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      )
                    })}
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
          Click menu icon to pin columns left or right. Click unpin icon to release.
        </p>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: `Data table with pinnable columns. Click the menu icon to pin columns to left or right. Click unpin icon to release. Pinned columns use sticky positioning.`,
      },
    },
  },
}

// ==================== Story: Draggable Columns ====================

type Employee = {
  employeeId: number
  firstName: string
  lastName: string
  jobTitle: string
  department: string
  salary: number
}

export const DraggableColumns: Story = {
  render: () => {
    const DraggableTableHeader = ({ header }: { header: any }) => {
      const { attributes, isDragging, listeners, setNodeRef, transform, transition } = useSortable(
        {
          id: header.column.id,
        }
      )

      const style: React.CSSProperties = {
        opacity: isDragging ? 0.8 : 1,
        position: 'relative',
        transform: CSS.Translate.toString(transform),
        transition,
        whiteSpace: 'nowrap',
        width: header.column.getSize(),
        zIndex: isDragging ? 1 : 0,
      }

      return (
        <TableHead
          ref={setNodeRef}
          className="before:bg-border relative h-10 border-t before:absolute before:inset-y-0 before:left-0 before:w-px first:before:bg-transparent"
          style={style}
          aria-sort={
            header.column.getIsSorted() === 'asc'
              ? 'ascending'
              : header.column.getIsSorted() === 'desc'
                ? 'descending'
                : 'none'
          }
        >
          <div className="flex items-center justify-start gap-0.5">
            <Button
              size="icon"
              variant="ghost"
              className="-ml-2 size-7 shadow-none"
              {...attributes}
              {...listeners}
              aria-label="Drag to reorder"
            >
              <GripVerticalIcon className="opacity-60" size={16} aria-hidden="true" />
            </Button>
            <span className="grow truncate">
              {header.isPlaceholder
                ? null
                : flexRender(header.column.columnDef.header, header.getContext())}
            </span>
            <Button
              size="icon"
              variant="ghost"
              className="group -mr-1 size-7 shadow-none"
              onClick={header.column.getToggleSortingHandler()}
              aria-label="Toggle sorting"
            >
              {{
                asc: (
                  <ChevronUpIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />
                ),
                desc: (
                  <ChevronDownIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />
                ),
              }[header.column.getIsSorted() as string] ?? (
                <ChevronUpIcon
                  className="shrink-0 opacity-0 group-hover:opacity-60"
                  size={16}
                  aria-hidden="true"
                />
              )}
            </Button>
          </div>
        </TableHead>
      )
    }

    const DragAlongCell = ({ cell }: { cell: any }) => {
      const { isDragging, setNodeRef, transform, transition } = useSortable({
        id: cell.column.id,
      })

      const style: React.CSSProperties = {
        opacity: isDragging ? 0.8 : 1,
        position: 'relative',
        transform: CSS.Translate.toString(transform),
        transition,
        width: cell.column.getSize(),
        zIndex: isDragging ? 1 : 0,
      }

      return (
        <TableCell ref={setNodeRef} className="truncate" style={style}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      )
    }

    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnOrder, setColumnOrder] = React.useState<string[]>([
      'firstName',
      'lastName',
      'jobTitle',
      'department',
      'salary',
    ])

    const columns = React.useMemo<ColumnDef<Employee>[]>(
      () => [
        {
          id: 'firstName',
          header: 'First Name',
          accessorKey: 'firstName',
          cell: ({ row }) => <div className="font-medium">{row.getValue('firstName')}</div>,
        },
        {
          id: 'lastName',
          header: 'Last Name',
          accessorKey: 'lastName',
          cell: ({ row }) => <div>{row.getValue('lastName')}</div>,
        },
        {
          id: 'jobTitle',
          header: 'Job Title',
          accessorKey: 'jobTitle',
          cell: ({ row }) => <div>{row.getValue('jobTitle')}</div>,
        },
        {
          id: 'department',
          header: 'Department',
          accessorKey: 'department',
          cell: ({ row }) => <div>{row.getValue('department')}</div>,
        },
        {
          id: 'salary',
          header: 'Salary',
          accessorKey: 'salary',
          cell: ({ row }) => {
            const salary = parseFloat(row.getValue('salary'))
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(salary)
            return <div>{formatted}</div>
          },
        },
      ],
      []
    )

    const table = useReactTable({
      data: employeeData,
      columns,
      columnResizeMode: 'onChange',
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onSortingChange: setSorting,
      onColumnOrderChange: setColumnOrder,
      state: {
        sorting,
        columnOrder,
      },
      enableSortingRemoval: false,
    })

    function handleDragEnd(event: DragEndEvent) {
      const { active, over } = event

      if (active && over && active.id !== over.id) {
        setColumnOrder((columnOrder) => {
          const oldIndex = columnOrder.indexOf(active.id as string)
          const newIndex = columnOrder.indexOf(over.id as string)
          return arrayMove(columnOrder, oldIndex, newIndex)
        })
      }
    }

    const sensors = useSensors(
      useSensor(MouseSensor, {}),
      useSensor(TouchSensor, {}),
      useSensor(KeyboardSensor, {})
    )

    return (
      <div className="w-full">
        <div className="rounded-md border overflow-hidden">
          <DndContext
            id={React.useId()}
            collisionDetection={closestCenter}
            modifiers={[restrictToHorizontalAxis]}
            onDragEnd={handleDragEnd}
            sensors={sensors}
          >
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id} className="bg-muted/50 [&>th]:border-t-0">
                    <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
                      {headerGroup.headers.map((header) => (
                        <DraggableTableHeader key={header.id} header={header} />
                      ))}
                    </SortableContext>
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
                        <SortableContext
                          key={cell.id}
                          items={columnOrder}
                          strategy={horizontalListSortingStrategy}
                        >
                          <DragAlongCell key={cell.id} cell={cell} />
                        </SortableContext>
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
          </DndContext>
        </div>
        <p className="text-muted-foreground mt-4 text-center text-sm">
          Drag column headers to reorder. Click sort icons to sort.
        </p>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with draggable columns using @dnd-kit. Drag column headers to reorder columns. Also supports sorting.',
      },
    },
  },
}
