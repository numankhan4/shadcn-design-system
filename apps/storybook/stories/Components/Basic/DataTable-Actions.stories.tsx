'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react'
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  DownloadIcon,
  FileTextIcon,
  FileSpreadsheetIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  RefreshCwIcon,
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
import { Checkbox } from '@c4/reactui/components/ui/checkbox'
import { Input } from '@c4/reactui/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@c4/reactui/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@c4/reactui/components/ui/dropdown-menu'
import { cn } from './datatable-shared'
import paymentsData from './data/payments.json'

// External libraries for export functionality
// npm install papaparse xlsx
// npm install -D @types/papaparse
import Papa from 'papaparse'
import * as XLSX from 'xlsx'

const meta: Meta = {
  title: 'Components/Basic/DataTable/Actions',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Types ====================

type Payment = {
  id: string
  name: string
  amount: number
  status: 'pending' | 'processing' | 'success' | 'failed'
  email: string
}

type EditableTask = {
  id: string
  task: string
  status: 'pending' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  progress: number
}

// ==================== Mock Data ====================

const initialTasks: EditableTask[] = [
  { id: '1', task: 'Design Homepage', status: 'in-progress', priority: 'high', progress: 75 },
  { id: '2', task: 'Implement Authentication', status: 'completed', priority: 'high', progress: 100 },
  { id: '3', task: 'Write Documentation', status: 'pending', priority: 'medium', progress: 0 },
  { id: '4', task: 'Setup CI/CD Pipeline', status: 'in-progress', priority: 'high', progress: 60 },
  { id: '5', task: 'Code Review', status: 'pending', priority: 'low', progress: 0 },
  { id: '6', task: 'Bug Fixes', status: 'in-progress', priority: 'medium', progress: 40 },
  { id: '7', task: 'Performance Optimization', status: 'pending', priority: 'low', progress: 0 },
  { id: '8', task: 'Mobile Responsiveness', status: 'completed', priority: 'high', progress: 100 },
]

// ==================== Story: Export to CSV/Excel/JSON ====================

export const DataTableWithExport: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = React.useState({})
    const [globalFilter, setGlobalFilter] = React.useState('')

    const columns = React.useMemo<ColumnDef<Payment>[]>(
      () => [
        {
          id: 'select',
          header: ({ table }) => (
            <Checkbox
              checked={
                table.getIsAllPageRowsSelected() ||
                (table.getIsSomePageRowsSelected() ? 'indeterminate' : false)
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
          accessorKey: 'name',
          header: ({ column }) => (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
              Name
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="ml-2 h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="ml-2 h-4 w-4" />
              ) : null}
            </Button>
          ),
          cell: ({ row }) => <div className="font-medium">{row.getValue('name')}</div>,
        },
        {
          accessorKey: 'email',
          header: 'Email',
          cell: ({ row }) => <div className="lowercase">{row.getValue('email')}</div>,
        },
        {
          accessorKey: 'amount',
          header: () => <div className="text-right">Amount</div>,
          cell: ({ row }) => {
            const amount = parseFloat(row.getValue('amount'))
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(amount)
            return <div className="text-right font-medium">{formatted}</div>
          },
        },
        {
          accessorKey: 'status',
          header: 'Status',
          cell: ({ row }) => (
            <div className="capitalize">{row.getValue('status')}</div>
          ),
        },
      ],
      []
    )

    const table = useReactTable({
      data: paymentsData,
      columns,
      onSortingChange: setSorting,
      onColumnFiltersChange: setColumnFilters,
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      onColumnVisibilityChange: setColumnVisibility,
      onRowSelectionChange: setRowSelection,
      onGlobalFilterChange: setGlobalFilter,
      state: {
        sorting,
        columnFilters,
        columnVisibility,
        rowSelection,
        globalFilter,
      },
    })

    const exportToCSV = () => {
      const rows = table.getFilteredSelectedRowModel().rows.length
        ? table.getFilteredSelectedRowModel().rows
        : table.getFilteredRowModel().rows

      const data = rows.map((row) => row.original)
      const csv = Papa.unparse(data)
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'export.csv'
      link.click()
    }

    const exportToExcel = () => {
      const rows = table.getFilteredSelectedRowModel().rows.length
        ? table.getFilteredSelectedRowModel().rows
        : table.getFilteredRowModel().rows

      const data = rows.map((row) => row.original)
      const worksheet = XLSX.utils.json_to_sheet(data)
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Data')
      XLSX.writeFile(workbook, 'export.xlsx')
    }

    const exportToJSON = () => {
      const rows = table.getFilteredSelectedRowModel().rows.length
        ? table.getFilteredSelectedRowModel().rows
        : table.getFilteredRowModel().rows

      const data = rows.map((row) => row.original)
      const json = JSON.stringify(data, null, 2)
      const blob = new Blob([json], { type: 'application/json' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'export.json'
      link.click()
    }

    return (
      <div className="w-full space-y-4">
        <div className="flex items-center justify-between gap-4">
          <Input
            placeholder="Search all columns..."
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="max-w-sm"
          />
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  Columns
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {table
                  .getAllColumns()
                  .filter((column) => column.getCanHide())
                  .map((column) => {
                    return (
                      <DropdownMenuCheckboxItem
                        key={column.id}
                        className="capitalize"
                        checked={column.getIsVisible()}
                        onCheckedChange={(value) => column.toggleVisibility(!!value)}
                      >
                        {column.id}
                      </DropdownMenuCheckboxItem>
                    )
                  })}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <DownloadIcon className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuCheckboxItem onClick={exportToCSV}>
                  <FileTextIcon className="mr-2 h-4 w-4" />
                  Export to CSV
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem onClick={exportToExcel}>
                  <FileSpreadsheetIcon className="mr-2 h-4 w-4" />
                  Export to Excel
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem onClick={exportToJSON}>
                  <FileTextIcon className="mr-2 h-4 w-4" />
                  Export to JSON
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="rounded-md border">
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

        <div className="flex items-center justify-end space-x-2 py-4">
          <div className="flex-1 text-sm text-muted-foreground">
            {table.getFilteredSelectedRowModel().rows.length} of{' '}
            {table.getFilteredRowModel().rows.length} row(s) selected.
          </div>
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with export functionality supporting CSV, Excel, and JSON formats. Exports either selected rows or all filtered data. Requires papaparse and xlsx libraries.',
      },
    },
  },
}

// ==================== Story: Editable Table ====================

export const EditableDataTable: Story = {
  render: () => {
    const [data, setData] = React.useState<EditableTask[]>(initialTasks)
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [rowSelection, setRowSelection] = React.useState({})

    const handleReset = () => {
      setData(initialTasks)
      setRowSelection({})
    }

    const columns = React.useMemo<ColumnDef<EditableTask>[]>(
      () => [
        {
          id: 'select',
          header: ({ table }) => (
            <Checkbox
              checked={
                table.getIsAllPageRowsSelected() ||
                (table.getIsSomePageRowsSelected() ? 'indeterminate' : false)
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
        },
        {
          accessorKey: 'task',
          header: ({ column }) => (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
              Task
              {column.getIsSorted() === 'asc' ? (
                <ChevronUpIcon className="ml-2 h-4 w-4" />
              ) : column.getIsSorted() === 'desc' ? (
                <ChevronDownIcon className="ml-2 h-4 w-4" />
              ) : null}
            </Button>
          ),
          cell: ({ row }) => {
            const [editing, setEditing] = React.useState(false)
            const [value, setValue] = React.useState(row.getValue('task') as string)

            const handleSave = () => {
              setData((old) =>
                old.map((item) =>
                  item.id === row.original.id ? { ...item, task: value } : item
                )
              )
              setEditing(false)
            }

            return editing ? (
              <Input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSave()
                  if (e.key === 'Escape') {
                    setValue(row.getValue('task') as string)
                    setEditing(false)
                  }
                }}
                autoFocus
                className="h-8"
              />
            ) : (
              <div
                onClick={() => setEditing(true)}
                className="cursor-pointer hover:bg-muted/50 rounded px-2 py-1"
              >
                {value}
              </div>
            )
          },
        },
        {
          accessorKey: 'status',
          header: 'Status',
          cell: ({ row }) => (
            <Select
              value={row.original.status}
              onValueChange={(value) => {
                setData((old) =>
                  old.map((item) =>
                    item.id === row.original.id
                      ? { ...item, status: value as EditableTask['status'] }
                      : item
                  )
                )
              }}
            >
              <SelectTrigger className="h-8 w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          ),
        },
        {
          accessorKey: 'priority',
          header: 'Priority',
          cell: ({ row }) => {
            const priority = row.getValue('priority') as string
            return (
              <div
                className={cn(
                  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
                  priority === 'high' && 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
                  priority === 'medium' && 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
                  priority === 'low' && 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                )}
              >
                {priority}
              </div>
            )
          },
        },
        {
          accessorKey: 'progress',
          header: () => <div className="text-right">Progress</div>,
          cell: ({ row }) => {
            const [value, setValue] = React.useState(row.original.progress)

            return (
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={value}
                  onChange={(e) => {
                    const newValue = Math.min(100, Math.max(0, parseInt(e.target.value) || 0))
                    setValue(newValue)
                    setData((old) =>
                      old.map((item) =>
                        item.id === row.original.id ? { ...item, progress: newValue } : item
                      )
                    )
                  }}
                  className="h-8 w-16 text-right"
                />
                <span className="text-sm text-muted-foreground">%</span>
              </div>
            )
          },
        },
      ],
      []
    )

    const table = useReactTable({
      data,
      columns,
      onSortingChange: setSorting,
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onRowSelectionChange: setRowSelection,
      state: {
        sorting,
        rowSelection,
      },
    })

    return (
      <div className="w-full space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Editable Task Table</h3>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RefreshCwIcon className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>

        <div className="rounded-md border">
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

        <div className="flex items-center justify-end text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of{' '}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Editable data table with inline editing capabilities. Click on task names to edit, select status from dropdown, or adjust progress values. Features sortable columns and row selection.',
      },
    },
  },
}
