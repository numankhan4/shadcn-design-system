'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react'
import {
  ColumnDef,
  ExpandedState,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ChevronUpIcon, ChevronDownIcon } from '@c4/shad-icons'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui/components/ui/table'
import { Button } from '@c4/reactui/components/ui/Button'
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui/components/ui/avatar'

const meta: Meta = {
  title: 'Components/Basic/DataTable/Nested',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Types ====================

type Member = {
  name: string
  role: string
  email: string
  hireDate: string
  dob: string
}

type Team = {
  teamName: string
  department: string
  location: string
  nextMilestone: string
  budget: number
  members: Member[]
}

type NestedRowData = {
  id: string
  status: string
  amount: number
  subRows?: NestedRowData[]
}

// ==================== Mock Data ====================

const teamData: Team[] = [
  {
    teamName: 'Digital Marketing',
    department: 'Marketing',
    location: 'London',
    nextMilestone: 'Launch New Campaign',
    budget: 30000,
    members: [
      {
        name: 'Alice Johnson',
        role: 'Lead Strategist',
        email: 'alice.johnson@example.com',
        hireDate: '2020-01-15',
        dob: '1990-01-01',
      },
      {
        name: 'Bob Smith',
        role: 'Content Creator',
        email: 'bob.smith@example.com',
        hireDate: '2021-03-22',
        dob: '1992-05-15',
      },
      {
        name: 'Charlie Brown',
        role: 'SEO Specialist',
        email: 'charlie.brown@example.com',
        hireDate: '2022-07-30',
        dob: '1995-11-20',
      },
    ],
  },
  {
    teamName: 'Product Development',
    department: 'Engineering',
    location: 'San Francisco',
    nextMilestone: 'Release Version 2.0',
    budget: 50000,
    members: [
      {
        name: 'David Wilson',
        role: 'Product Manager',
        email: 'david.wilson@example.com',
        hireDate: '2019-05-10',
        dob: '1988-02-25',
      },
      {
        name: 'Emma Johnson',
        role: 'UX Designer',
        email: 'emma.johnson@example.com',
        hireDate: '2020-08-15',
        dob: '1990-11-30',
      },
      {
        name: 'Frank Miller',
        role: 'QA Engineer',
        email: 'frank.miller@example.com',
        hireDate: '2021-01-20',
        dob: '1993-06-10',
      },
    ],
  },
  {
    teamName: 'Sales Team',
    department: 'Sales',
    location: 'New York',
    nextMilestone: 'Close Q3 Deals',
    budget: 40000,
    members: [
      {
        name: 'Grace Lee',
        role: 'Sales Executive',
        email: 'grace.lee@example.com',
        hireDate: '2021-05-12',
        dob: '1995-03-22',
      },
      {
        name: 'Henry Davis',
        role: 'Account Manager',
        email: 'henry.davis@example.com',
        hireDate: '2020-11-01',
        dob: '1992-07-15',
      },
      {
        name: 'Ivy Garcia',
        role: 'Sales Analyst',
        email: 'ivy.garcia@example.com',
        hireDate: '2021-09-15',
        dob: '1994-02-10',
      },
    ],
  },
]

const nestedRowsData: NestedRowData[] = [
  {
    id: 'payment-001',
    status: 'Success',
    amount: 500,
    subRows: [
      { id: 'sub-001-1', status: 'Pending', amount: 150 },
      { id: 'sub-001-2', status: 'Failed', amount: 200 },
      { id: 'sub-001-3', status: 'Success', amount: 150 },
    ],
  },
  {
    id: 'payment-002',
    status: 'Pending',
    amount: 300,
    subRows: [
      { id: 'sub-002-1', status: 'Success', amount: 100 },
      { id: 'sub-002-2', status: 'Pending', amount: 200 },
    ],
  },
  {
    id: 'payment-003',
    status: 'Failed',
    amount: 700,
    subRows: [
      { id: 'sub-003-1', status: 'Failed', amount: 300 },
      { id: 'sub-003-2', status: 'Success', amount: 200 },
      { id: 'sub-003-3', status: 'Pending', amount: 200 },
    ],
  },
]

// ==================== Story: Expanding Sub-Rows ====================

export const ExpandingSubRows: Story = {
  render: () => {
    const [expanded, setExpanded] = React.useState<ExpandedState>({})

    const columns = React.useMemo<ColumnDef<Team>[]>(
      () => [
        {
          id: 'expander',
          header: () => null,
          cell: ({ row }) => {
            return row.getCanExpand() ? (
              <Button
                className="size-7 shadow-none text-muted-foreground"
                onClick={row.getToggleExpandedHandler()}
                aria-expanded={row.getIsExpanded()}
                aria-label={
                  row.getIsExpanded()
                    ? `Collapse details for ${row.original.teamName}`
                    : `Expand details for ${row.original.teamName}`
                }
                size="icon"
                variant="ghost"
              >
                {row.getIsExpanded() ? (
                  <ChevronUpIcon className="h-4 w-4" />
                ) : (
                  <ChevronDownIcon className="h-4 w-4" />
                )}
              </Button>
            ) : null
          },
          size: 40,
        },
        {
          header: 'Team Name',
          accessorKey: 'teamName',
          cell: ({ row }) => <div className="font-medium">{row.getValue('teamName')}</div>,
        },
        {
          header: 'Department',
          accessorKey: 'department',
          cell: ({ row }) => <div>{row.getValue('department')}</div>,
        },
        {
          header: 'Location',
          accessorKey: 'location',
          cell: ({ row }) => <div>{row.getValue('location')}</div>,
        },
        {
          header: 'Next Milestone',
          accessorKey: 'nextMilestone',
          cell: ({ row }) => <div>{row.getValue('nextMilestone')}</div>,
        },
        {
          header: 'Budget',
          accessorKey: 'budget',
          cell: ({ row }) => {
            const amount = parseFloat(row.getValue('budget'))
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
      data: teamData,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getExpandedRowModel: getExpandedRowModel(),
      onExpandedChange: setExpanded,
      getSubRows: (row) => row.members as any,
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
                    <TableRow data-state={row.getIsSelected() && 'selected'}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                    {row.getIsExpanded() && row.original.members && (
                      <TableRow>
                        <TableCell colSpan={columns.length} className="bg-muted/50 p-0">
                          <div className="p-4">
                            <h4 className="text-sm font-semibold mb-3">Team Members</h4>
                            <div className="space-y-3">
                              {row.original.members.map((member, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-2 rounded-lg bg-background">
                                  <Avatar className="h-8 w-8">
                                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} />
                                    <AvatarFallback>
                                      {member.name.split(' ').map((n) => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1 grid grid-cols-4 gap-4 text-sm">
                                    <div>
                                      <div className="font-medium">{member.name}</div>
                                      <div className="text-muted-foreground text-xs">{member.role}</div>
                                    </div>
                                    <div className="text-muted-foreground">{member.email}</div>
                                    <div className="text-muted-foreground">Hired: {member.hireDate}</div>
                                    <div className="text-muted-foreground">DOB: {member.dob}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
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
          'Data table with expanding sub-rows. Click the chevron icon to expand/collapse team member details within each row.',
      },
    },
  },
}

// ==================== Story: Nested Rows (Collapsible) ====================

export const NestedRows: Story = {
  render: () => {
    const [expanded, setExpanded] = React.useState<ExpandedState>({})

    const columns = React.useMemo<ColumnDef<NestedRowData>[]>(
      () => [
        {
          id: 'expander',
          header: () => null,
          cell: ({ row }) => {
            return row.getCanExpand() ? (
              <Button
                className="size-7 shadow-none text-muted-foreground"
                onClick={row.getToggleExpandedHandler()}
                size="icon"
                variant="ghost"
                style={{ marginLeft: `${row.depth * 1.5}rem` }}
              >
                {row.getIsExpanded() ? (
                  <ChevronUpIcon className="h-4 w-4" />
                ) : (
                  <ChevronDownIcon className="h-4 w-4" />
                )}
              </Button>
            ) : (
              <div style={{ marginLeft: `${row.depth * 1.5}rem` }} className="w-7" />
            )
          },
          size: 40,
        },
        {
          header: 'ID',
          accessorKey: 'id',
          cell: ({ row }) => (
            <div className="font-medium" style={{ paddingLeft: `${row.depth * 1.5}rem` }}>
              {row.getValue('id')}
            </div>
          ),
        },
        {
          header: 'Status',
          accessorKey: 'status',
          cell: ({ row }) => <div>{row.getValue('status')}</div>,
        },
        {
          header: 'Amount',
          accessorKey: 'amount',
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
      data: nestedRowsData,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getExpandedRowModel: getExpandedRowModel(),
      onExpandedChange: setExpanded,
      getSubRows: (row) => row.subRows,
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
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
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
          'Data table with hierarchical nested rows. Rows can contain sub-rows with indentation to show the hierarchy. All rows are initially collapsed.',
      },
    },
  },
}

// ==================== Story: Nested Rows Expanded ====================

export const NestedRowsExpanded: Story = {
  render: () => {
    const columns = React.useMemo<ColumnDef<NestedRowData>[]>(
      () => [
        {
          id: 'expander',
          header: () => null,
          cell: ({ row }) => {
            return row.getCanExpand() ? (
              <Button
                className="size-7 shadow-none text-muted-foreground"
                onClick={row.getToggleExpandedHandler()}
                size="icon"
                variant="ghost"
                style={{ marginLeft: `${row.depth * 1.5}rem` }}
              >
                {row.getIsExpanded() ? (
                  <ChevronUpIcon className="h-4 w-4" />
                ) : (
                  <ChevronDownIcon className="h-4 w-4" />
                )}
              </Button>
            ) : (
              <div style={{ marginLeft: `${row.depth * 1.5}rem` }} className="w-7" />
            )
          },
          size: 40,
        },
        {
          header: 'ID',
          accessorKey: 'id',
          cell: ({ row }) => (
            <div className="font-medium" style={{ paddingLeft: `${row.depth * 1.5}rem` }}>
              {row.getValue('id')}
            </div>
          ),
        },
        {
          header: 'Status',
          accessorKey: 'status',
          cell: ({ row }) => <div>{row.getValue('status')}</div>,
        },
        {
          header: 'Amount',
          accessorKey: 'amount',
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
      data: nestedRowsData,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getExpandedRowModel: getExpandedRowModel(),
      getSubRows: (row) => row.subRows,
      initialState: {
        expanded: true,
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
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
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
          'Data table with hierarchical nested rows expanded by default. Same structure as NestedRows but all rows are initially expanded to show the full hierarchy.',
      },
    },
  },
}
