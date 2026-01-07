'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react'
import {
  ColumnDef,
  ExpandedState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ChevronUpIcon, ChevronDownIcon, ChevronRightIcon } from '@c4/shad-icons'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui/components/ui/table'
import { Button } from '@c4/reactui/components/ui/Button'
import { Badge } from '@c4/reactui/components/ui/badge'
import { cn } from './datatable-shared'

const meta: Meta = {
  title: 'Components/Basic/DataTable/Advanced',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Story: Row Separators ====================

type CategoryData = {
  id: string
  name: string
  category: string
  price: number
  stock: number
  isSeparator?: boolean
  label?: string
}

const categoryData: CategoryData[] = [
  { id: 'sep1', name: '', category: '', price: 0, stock: 0, isSeparator: true, label: 'Electronics' },
  { id: '1', name: 'Laptop Pro', category: 'Electronics', price: 1299, stock: 45 },
  { id: '2', name: 'Wireless Mouse', category: 'Electronics', price: 29, stock: 150 },
  { id: '3', name: 'USB-C Hub', category: 'Electronics', price: 49, stock: 89 },
  { id: 'sep2', name: '', category: '', price: 0, stock: 0, isSeparator: true, label: 'Furniture' },
  { id: '4', name: 'Office Chair', category: 'Furniture', price: 299, stock: 23 },
  { id: '5', name: 'Standing Desk', category: 'Furniture', price: 599, stock: 12 },
  { id: 'sep3', name: '', category: '', price: 0, stock: 0, isSeparator: true, label: 'Accessories' },
  { id: '6', name: 'Desk Lamp', category: 'Accessories', price: 45, stock: 67 },
  { id: '7', name: 'Monitor Stand', category: 'Accessories', price: 35, stock: 94 },
]

export const DataTableWithRowSeparators: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([])

    const columns = React.useMemo<ColumnDef<CategoryData>[]>(
      () => [
        {
          accessorKey: 'name',
          header: ({ column }) => (
            <Button
              variant="ghost"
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
          cell: ({ row }) => <div className="font-medium">{row.getValue('name')}</div>,
        },
        {
          accessorKey: 'category',
          header: 'Category',
        },
        {
          accessorKey: 'price',
          header: () => <div className="text-right">Price</div>,
          cell: ({ row }) => {
            const amount = parseFloat(row.getValue('price'))
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(amount)
            return <div className="text-right font-medium">{formatted}</div>
          },
        },
        {
          accessorKey: 'stock',
          header: () => <div className="text-right">Stock</div>,
          cell: ({ row }) => {
            const stock = row.getValue('stock') as number
            return (
              <div className="text-right">
                <Badge
                  variant={stock > 50 ? 'default' : stock > 20 ? 'secondary' : 'destructive'}
                >
                  {stock}
                </Badge>
              </div>
            )
          },
        },
      ],
      []
    )

    const table = useReactTable({
      data: categoryData,
      columns,
      getCoreRowModel: getCoreRowModel(),
      onSortingChange: setSorting,
      getSortedRowModel: getSortedRowModel(),
      state: {
        sorting,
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
                table.getRowModel().rows.map((row) =>
                  row.original.isSeparator ? (
                    <TableRow key={row.id} className="bg-muted/50 hover:bg-muted/50">
                      <TableCell colSpan={columns.length} className="h-12 font-semibold">
                        {row.original.label}
                      </TableCell>
                    </TableRow>
                  ) : (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  )
                )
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
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with row separators to group related items. Separator rows span the full width and have a distinct background color to visually separate sections of data.',
      },
    },
  },
}

// ==================== Story: Rich Cells ====================

type DeviceData = {
  id: string
  deviceName: string
  deviceId: string
  category: string
  lastUpdated: string
  status: 'online' | 'offline' | 'maintenance'
}

const deviceData: DeviceData[] = [
  {
    id: '1',
    deviceName: 'Temperature Sensor A1',
    deviceId: 'DEV-001-A1',
    category: 'IoT Sensor',
    lastUpdated: '2024-01-07 10:30 AM',
    status: 'online',
  },
  {
    id: '2',
    deviceName: 'Humidity Monitor B2',
    deviceId: 'DEV-002-B2',
    category: 'IoT Sensor',
    lastUpdated: '2024-01-07 09:15 AM',
    status: 'offline',
  },
  {
    id: '3',
    deviceName: 'Motion Detector C3',
    deviceId: 'DEV-003-C3',
    category: 'Security',
    lastUpdated: '2024-01-07 11:45 AM',
    status: 'online',
  },
  {
    id: '4',
    deviceName: 'Smart Thermostat D4',
    deviceId: 'DEV-004-D4',
    category: 'Climate Control',
    lastUpdated: '2024-01-06 08:20 PM',
    status: 'maintenance',
  },
]

export const DataTableWithRichCells: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([])

    const columns = React.useMemo<ColumnDef<DeviceData>[]>(
      () => [
        {
          accessorKey: 'deviceName',
          header: 'Device',
          cell: ({ row }) => (
            <div className="space-y-1">
              <div className="font-medium">{row.original.deviceName}</div>
              <div className="text-xs text-muted-foreground">ID: {row.original.deviceId}</div>
            </div>
          ),
        },
        {
          accessorKey: 'category',
          header: 'Category',
          cell: ({ row }) => (
            <div>
              <Badge variant="outline">{row.getValue('category')}</Badge>
            </div>
          ),
        },
        {
          accessorKey: 'lastUpdated',
          header: 'Last Activity',
          cell: ({ row }) => (
            <div className="space-y-1">
              <div className="text-sm">{row.getValue('lastUpdated')}</div>
              <div className="text-xs text-muted-foreground">Last sync</div>
            </div>
          ),
        },
        {
          accessorKey: 'status',
          header: 'Status',
          cell: ({ row }) => {
            const status = row.getValue('status') as string
            return (
              <Badge
                className={cn(
                  'rounded-full',
                  status === 'online' && 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
                  status === 'offline' && 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
                  status === 'maintenance' && 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                )}
              >
                {status}
              </Badge>
            )
          },
        },
      ],
      []
    )

    const table = useReactTable({
      data: deviceData,
      columns,
      getCoreRowModel: getCoreRowModel(),
      onSortingChange: setSorting,
      getSortedRowModel: getSortedRowModel(),
      state: {
        sorting,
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
                  <TableRow key={row.id}>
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
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with rich cell content featuring labels, subtext, and supporting information. Demonstrates complex cell layouts with multiple lines and styled elements.',
      },
    },
  },
}

// ==================== Story: Dual Headers ====================

type MetricsData = {
  service: string
  units: number
  rate: number
  total: number
  cardLimit: number
  errors: number
  warnings: number
}

const metricsData: MetricsData[] = [
  { service: 'API Gateway', units: 1250, rate: 0.002, total: 2500, cardLimit: 10000, errors: 3, warnings: 12 },
  { service: 'Database', units: 850, rate: 0.0015, total: 1275, cardLimit: 5000, errors: 0, warnings: 5 },
  { service: 'Storage', units: 3200, rate: 0.001, total: 3200, cardLimit: 15000, errors: 1, warnings: 8 },
  { service: 'Compute', units: 620, rate: 0.005, total: 3100, cardLimit: 8000, errors: 0, warnings: 3 },
]

export const DataTableWithDualHeaders: Story = {
  render: () => {
    const table = useReactTable({
      data: metricsData,
      columns: [
        {
          accessorKey: 'service',
          header: 'Services',
        },
        {
          id: 'units-group',
          header: 'Units',
          columns: [
            {
              accessorKey: 'units',
              header: 'Count',
              cell: ({ row }) => <div className="text-right">{row.getValue('units')}</div>,
            },
            {
              accessorKey: 'rate',
              header: 'Rate',
              cell: ({ row }) => <div className="text-right">${row.getValue('rate')}</div>,
            },
          ],
        },
        {
          id: 'values-group',
          header: 'Values',
          columns: [
            {
              accessorKey: 'total',
              header: 'Total',
              cell: ({ row }) => {
                const formatted = new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(row.getValue('total'))
                return <div className="text-right font-medium">{formatted}</div>
              },
            },
          ],
        },
        {
          accessorKey: 'cardLimit',
          header: 'Card Limit',
          cell: ({ row }) => {
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(row.getValue('cardLimit'))
            return <div className="text-right">{formatted}</div>
          },
        },
        {
          id: 'alerts-group',
          header: 'Alerts',
          columns: [
            {
              accessorKey: 'errors',
              header: 'Errors',
              cell: ({ row }) => {
                const value = row.getValue('errors') as number
                return (
                  <div className="text-center">
                    <Badge variant={value > 0 ? 'destructive' : 'secondary'}>{value}</Badge>
                  </div>
                )
              },
            },
            {
              accessorKey: 'warnings',
              header: 'Warnings',
              cell: ({ row }) => {
                const value = row.getValue('warnings') as number
                return (
                  <div className="text-center">
                    <Badge variant={value > 5 ? 'default' : 'secondary'}>{value}</Badge>
                  </div>
                )
              },
            },
          ],
        },
      ],
      getCoreRowModel: getCoreRowModel(),
    })

    return (
      <div className="w-full space-y-4">
        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      className={cn(
                        'text-center',
                        header.depth === 0 && 'bg-muted/50 font-semibold'
                      )}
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
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with dual header rows featuring grouped column headers. The first row contains group labels that span multiple columns for better data structure visualization.',
      },
    },
  },
}

// ==================== Story: Nested Table ====================

type MemberWithCards = {
  id: string
  name: string
  email: string
  cards: Array<{
    cardNumber: string
    type: string
    limit: number
    balance: number
  }>
}

const membersWithCards: MemberWithCards[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    cards: [
      { cardNumber: '**** 4242', type: 'Visa', limit: 5000, balance: 1234 },
      { cardNumber: '**** 8888', type: 'Mastercard', limit: 10000, balance: 3456 },
    ],
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    cards: [
      { cardNumber: '**** 1234', type: 'Amex', limit: 15000, balance: 8900 },
    ],
  },
  {
    id: '3',
    name: 'Carol White',
    email: 'carol@example.com',
    cards: [
      { cardNumber: '**** 5678', type: 'Visa', limit: 7500, balance: 2100 },
      { cardNumber: '**** 9012', type: 'Mastercard', limit: 12000, balance: 5600 },
      { cardNumber: '**** 3456', type: 'Discover', limit: 8000, balance: 1200 },
    ],
  },
]

export const DataTableWithNestedTable: Story = {
  render: () => {
    const [expanded, setExpanded] = React.useState<ExpandedState>({})

    const columns = React.useMemo<ColumnDef<MemberWithCards>[]>(
      () => [
        {
          id: 'expander',
          header: () => null,
          cell: ({ row }) => (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={row.getToggleExpandedHandler()}
            >
              <ChevronRightIcon
                className={cn('h-4 w-4 transition-transform', row.getIsExpanded() && 'rotate-90')}
              />
            </Button>
          ),
          size: 40,
        },
        {
          accessorKey: 'name',
          header: 'Member Name',
          cell: ({ row }) => <div className="font-medium">{row.getValue('name')}</div>,
        },
        {
          accessorKey: 'email',
          header: 'Email',
          cell: ({ row }) => <div className="text-muted-foreground">{row.getValue('email')}</div>,
        },
        {
          id: 'cards',
          header: 'Cards',
          cell: ({ row }) => (
            <Badge variant="secondary">{row.original.cards.length} card(s)</Badge>
          ),
        },
      ],
      []
    )

    const table = useReactTable({
      data: membersWithCards,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getExpandedRowModel: getExpandedRowModel(),
      onExpandedChange: setExpanded,
      state: {
        expanded,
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
                  <React.Fragment key={row.id}>
                    <TableRow>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                    {row.getIsExpanded() && (
                      <TableRow>
                        <TableCell colSpan={columns.length} className="bg-muted/30 p-0">
                          <div className="p-4">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Card Number</TableHead>
                                  <TableHead>Type</TableHead>
                                  <TableHead className="text-right">Limit</TableHead>
                                  <TableHead className="text-right">Balance</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {row.original.cards.map((card, idx) => (
                                  <TableRow key={idx}>
                                    <TableCell className="font-mono">{card.cardNumber}</TableCell>
                                    <TableCell>
                                      <Badge variant="outline">{card.type}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                      {new Intl.NumberFormat('en-US', {
                                        style: 'currency',
                                        currency: 'USD',
                                      }).format(card.limit)}
                                    </TableCell>
                                    <TableCell className="text-right font-medium">
                                      {new Intl.NumberFormat('en-US', {
                                        style: 'currency',
                                        currency: 'USD',
                                      }).format(card.balance)}
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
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
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Data table with expandable rows containing nested tables. When a row is expanded, it reveals a detailed table showing related records like cards, orders, or any hierarchical data.',
      },
    },
  },
}
