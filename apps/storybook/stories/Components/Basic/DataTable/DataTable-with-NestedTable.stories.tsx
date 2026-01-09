'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react-vite'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ChevronRightIcon, ChevronDownIcon } from '@c4/shad-icons'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui'
import { Badge } from '@c4/reactui'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ===== Data Table with Nested Table in Expandable Rows =====

type CardDetail = {
  cardNumber: string;
  programType: string;
  status: string;
  amount: string;
  actions: string;
};

type MemberData = {
  id: string;
  fullName: string;
  ssn: string;
  numberOfCards: number;
  memberId: string;
  cards?: CardDetail[];
};

const nestedTableData: MemberData[] = [
  {
    id: "1",
    fullName: "Jason Lee",
    ssn: "••••8374",
    numberOfCards: 4,
    memberId: "5840001858",
    cards: [
      {
        cardNumber: "••65",
        programType: "Prepaid",
        status: "Inactive",
        amount: "$230,000.00",
        actions: "Continue",
      },
      {
        cardNumber: "••98",
        programType: "Debit",
        status: "Active",
        amount: "$25,00.00",
        actions: "Continue",
      },
      {
        cardNumber: "••21",
        programType: "Credit",
        status: "Active",
        amount: "$1,000.00",
        actions: "Continue",
      },
      {
        cardNumber: "••12",
        programType: "Prepaid",
        status: "Active",
        amount: "$1,000.00",
        actions: "Continue",
      },
    ],
  },
  {
    id: "2",
    fullName: "Sophia Martinez",
    ssn: "••••3214",
    numberOfCards: 1,
    memberId: "5840001859",
    cards: [
      {
        cardNumber: "••45",
        programType: "Credit",
        status: "Active",
        amount: "$5,000.00",
        actions: "Continue",
      },
    ],
  },
  {
    id: "3",
    fullName: "Oliver Thompson",
    ssn: "••••5843",
    numberOfCards: 1,
    memberId: "5840001860",
    cards: [
      {
        cardNumber: "••89",
        programType: "Debit",
        status: "Active",
        amount: "$15,000.00",
        actions: "Continue",
      },
    ],
  },
  {
    id: "4",
    fullName: "Emma Wilson",
    ssn: "••••7865",
    numberOfCards: 3,
    memberId: "5840001861",
    cards: [
      {
        cardNumber: "••34",
        programType: "Prepaid",
        status: "Active",
        amount: "$2,000.00",
        actions: "Continue",
      },
      {
        cardNumber: "••56",
        programType: "Credit",
        status: "In Active",
        amount: "$10,000.00",
        actions: "Continue",
      },
      {
        cardNumber: "••78",
        programType: "Debit",
        status: "Active",
        amount: "$8,500.00",
        actions: "Continue",
      },
    ],
  },
  {
    id: "5",
    fullName: "Noah Brown",
    ssn: "••••9012",
    numberOfCards: 2,
    memberId: "5840001862",
    cards: [
      {
        cardNumber: "••23",
        programType: "Credit",
        status: "Active",
        amount: "$12,000.00",
        actions: "Continue",
      },
      {
        cardNumber: "••67",
        programType: "Prepaid",
        status: "Active",
        amount: "$3,500.00",
        actions: "Continue",
      },
    ],
  },
];

const nestedTableColumns: ColumnDef<MemberData>[] = [
  {
    id: "expander",
    header: () => null,
    cell: ({ row }) => (
      <button
        onClick={row.getToggleExpandedHandler()}
        className="flex items-center justify-center hover:bg-muted rounded p-1"
        aria-label={row.getIsExpanded() ? "Collapse row" : "Expand row"}
      >
        {row.getIsExpanded() ? (
          <ChevronDownIcon className="h-4 w-4" />
        ) : (
          <ChevronRightIcon className="h-4 w-4" />
        )}
      </button>
    ),
  },
  {
    accessorKey: "fullName",
    header: "Full Name",
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("fullName")}</div>
    ),
  },
  {
    accessorKey: "ssn",
    header: "SSN",
    cell: ({ row }) => <div className="font-mono tabular-nums">{row.getValue("ssn")}</div>,
  },
  {
    accessorKey: "numberOfCards",
    header: () => <div className="text-center">Number Of Cards</div>,
    cell: ({ row }) => (
      <div className="text-center">{row.getValue("numberOfCards")}</div>
    ),
  },
];

const DataTableWithNestedTableDemo = () => {
  const [expanded, setExpanded] = React.useState({});

  const table = useReactTable({
    data: nestedTableData,
    columns: nestedTableColumns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: (row) =>
      !!row.original.cards && row.original.cards.length > 0,
    onExpandedChange: setExpanded,
    state: {
      expanded,
    },
  });

  return (
    <div className="w-full max-w-5xl mx-auto px-4 space-y-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            Members
          </h3>
        </div>
      </div>
      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="bg-muted/50 dark:bg-muted/50 text-sm font-medium">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <React.Fragment key={row.id}>
                  <TableRow
                    data-state={row.getIsSelected() && "selected"}
                    className="border-b border-border hover:bg-muted/50"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="bg-background dark:bg-background text-xs">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                  {row.getIsExpanded() && row.original.cards && (
                    <TableRow>
                      <TableCell
                        colSpan={nestedTableColumns.length}
                        className="p-0 bg-blue-50/50"
                      >
                        <div className="p-4">
                          <div className="rounded-md border overflow-hidden">
                            <Table>
                              <TableHeader>
                                <TableRow className="border-b">
                                  <TableHead className="bg-muted/50 dark:bg-muted/50 text-sm font-semibold">
                                    Card Number
                                  </TableHead>
                                  <TableHead className="bg-muted/50 dark:bg-muted/50 text-sm font-semibold">
                                    Program Type
                                  </TableHead>
                                  <TableHead className="bg-muted/50 dark:bg-muted/50 text-sm font-semibold">
                                    Status
                                  </TableHead>
                                  <TableHead className="bg-muted/50 dark:bg-muted/50 text-sm font-semibold">
                                    Amount
                                  </TableHead>
                                  <TableHead className="bg-muted/50 dark:bg-muted/50 text-sm font-semibold">
                                    Actions
                                  </TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {row.original.cards.map((card, idx) => (
                                  <TableRow
                                    key={idx}
                                    className="border-b border-border bg-background"
                                  >
                                    <TableCell className="bg-background dark:bg-background text-xs">
                                      <div className="flex items-center gap-3">
                                        <div
                                          className={`w-12 h-7 rounded-sm ${
                                            card.cardNumber === "••65"
                                              ? "bg-orange-500"
                                              : card.cardNumber === "••98"
                                              ? "bg-blue-400"
                                              : card.cardNumber === "••21"
                                              ? "bg-gray-900"
                                              : card.cardNumber === "••12"
                                              ? "bg-blue-700"
                                              : "bg-gray-600"
                                          }`}
                                        ></div>
                                        <span className="font-mono text-sm">
                                          {card.cardNumber}
                                        </span>
                                      </div>
                                    </TableCell>
                                    <TableCell className="bg-background dark:bg-background text-xs">
                                      {card.programType}
                                    </TableCell>
                                    <TableCell className="bg-background dark:bg-background text-xs">
                                      {card.status === "Active" ? (
                                        <Badge variant="default" className="bg-green-100 text-green-700 hover:bg-green-100">
                                          Active
                                        </Badge>
                                      ) : (
                                        <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-100">
                                          Inactive
                                        </Badge>
                                      )}
                                    </TableCell>
                                    <TableCell className="bg-background dark:bg-background text-xs font-semibold">
                                      <div className="flex items-center gap-1">
                                        {card.amount}
                                        <svg
                                          className="h-4 w-4 text-blue-600"
                                          fill="none"
                                          viewBox="0 0 24 24"
                                          stroke="currentColor"
                                        >
                                          <circle
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            strokeWidth="2"
                                          />
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                          />
                                        </svg>
                                      </div>
                                    </TableCell>
                                    <TableCell className="bg-background dark:bg-background text-xs">
                                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1">
                                        Continue
                                        <svg
                                          className="h-4 w-4"
                                          fill="none"
                                          viewBox="0 0 24 24"
                                          stroke="currentColor"
                                        >
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                          />
                                        </svg>
                                      </button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={nestedTableColumns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="text-muted-foreground mt-4 text-center text-sm">
        Expandable rows with nested card details
      </p>
    </div>
  );
};

export const DataTableWithNestedTable: Story = {
  render: () => <DataTableWithNestedTableDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "Data table with expandable rows containing nested tables. When a row is expanded, it reveals a detailed table showing related records. This pattern is ideal for master-detail relationships like members and their cards, orders and line items, or any hierarchical data structure. Features include expandable row indicators, nested table styling, color-coded visual elements, and status indicators.",
      },
      source: {
        code: `'use client'

import * as React from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable
} from '@tanstack/react-table';
import { ChevronDownIcon, ChevronRightIcon } from '@c4/shad-icons';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type CardDetail = {
  cardNumber: string;
  programType: string;
  status: string;
  amount: string;
  actions: string;
};

type MemberData = {
  id: string;
  fullName: string;
  ssn: string;
  numberOfCards: number;
  memberId: string;
  cards?: CardDetail[];
};

const data: MemberData[] = [
  {
    id: '1',
    fullName: 'Jason Lee',
    ssn: '••••8374',
    numberOfCards: 4,
    memberId: '5840001858',
    cards: [
      {
        cardNumber: '••65',
        programType: 'Prepaid',
        status: 'Inactive',
        amount: '$230,000.00',
        actions: 'Continue'
      },
      {
        cardNumber: '••98',
        programType: 'Debit',
        status: 'Active',
        amount: '$25,00.00',
        actions: 'Continue'
      },
      {
        cardNumber: '••21',
        programType: 'Credit',
        status: 'Active',
        amount: '$1,000.00',
        actions: 'Continue'
      },
      {
        cardNumber: '••12',
        programType: 'Prepaid',
        status: 'Active',
        amount: '$1,000.00',
        actions: 'Continue'
      }
    ]
  },
  {
    id: '2',
    fullName: 'Sophia Martinez',
    ssn: '••••3214',
    numberOfCards: 1,
    memberId: '5840001859',
    cards: [
      {
        cardNumber: '••45',
        programType: 'Credit',
        status: 'Active',
        amount: '$5,000.00',
        actions: 'Continue'
      }
    ]
  }
];

const columns: ColumnDef<MemberData>[] = [
  {
    id: 'expander',
    header: () => null,
    cell: ({ row }) => (
      <button
        onClick={row.getToggleExpandedHandler()}
        className='flex items-center justify-center hover:bg-muted rounded p-1'
        aria-label={row.getIsExpanded() ? "Collapse row" : "Expand row"}
      >
        {row.getIsExpanded() ? (
          <ChevronDownIcon className='h-4 w-4' />
        ) : (
          <ChevronRightIcon className='h-4 w-4' />
        )}
      </button>
    )
  },
  {
    accessorKey: 'fullName',
    header: 'Full Name',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('fullName')}</div>
  },
  {
    accessorKey: 'ssn',
    header: 'SSN',
    cell: ({ row }) => <div className='font-mono'>{row.getValue('ssn')}</div>
  },
  {
    accessorKey: 'numberOfCards',
    header: 'Number Of Cards',
    cell: ({ row }) => <div className='text-center'>{row.getValue('numberOfCards')}</div>
  }
];

export default function DataTableWithNestedTableDemo() {
  const [expanded, setExpanded] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: (row) => !!row.original.cards && row.original.cards.length > 0,
    onExpandedChange: setExpanded,
    state: {
      expanded
    }
  });

  return (
    <div className='w-full'>
      <div className='mb-4 flex items-center justify-between'>
        <div>
          <h3 className='text-lg font-semibold flex items-center gap-2'>
            Members
            <span className='inline-flex items-center justify-center w-5 h-5 text-xs bg-muted rounded-full'>
              ?
            </span>
          </h3>
        </div>
        <div className='text-sm text-muted-foreground'>
          Member ID <span className='font-medium text-foreground'>5840001858</span>
        </div>
      </div>
      <div className='rounded-md border overflow-hidden'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id} className="bg-muted/50 dark:bg-muted/50 text-sm font-medium">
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
              table.getRowModel().rows.map(row => (
                <React.Fragment key={row.id}>
                  <TableRow className='border-b border-border hover:bg-muted/50'>
                    {row.getVisibleCells().map(cell => (
                      <TableCell key={cell.id} className="bg-background dark:bg-background text-xs">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                  {row.getIsExpanded() && row.original.cards && (
                    <TableRow>
                      <TableCell colSpan={columns.length} className='p-0 bg-blue-50/50'>
                        <div className='p-4'>
                          <Table>
                            <TableHeader>
                              <TableRow className='border-b'>
                                <TableHead className='bg-muted/50 dark:bg-muted/50 text-sm font-semibold'>Card Number</TableHead>
                                <TableHead className='bg-muted/50 dark:bg-muted/50 text-sm font-semibold'>Program Type</TableHead>
                                <TableHead className='bg-muted/50 dark:bg-muted/50 text-sm font-semibold'>Status</TableHead>
                                <TableHead className='bg-muted/50 dark:bg-muted/50 text-sm font-semibold'>Amount</TableHead>
                                <TableHead className='bg-muted/50 dark:bg-muted/50 text-sm font-semibold'>Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {row.original.cards.map((card, idx) => (
                                <TableRow key={idx} className='border-b border-border bg-background'>
                                  <TableCell className="bg-background dark:bg-background text-xs">
                                    <div className='flex items-center gap-3'>
                                      <div className={\`w-12 h-7 rounded-sm \${
                                        card.cardNumber === '••65' ? 'bg-orange-500' :
                                        card.cardNumber === '••98' ? 'bg-blue-400' :
                                        card.cardNumber === '••21' ? 'bg-gray-900' :
                                        card.cardNumber === '••12' ? 'bg-blue-700' :
                                        'bg-gray-600'
                                      }\`}></div>
                                      <span className='font-mono text-sm'>{card.cardNumber}</span>
                                    </div>
                                  </TableCell>
                                  <TableCell className='text-sm'>{card.programType}</TableCell>
                                  <TableCell>
                                    {card.status === 'Active' ? (
                                      <Badge variant="default" className="bg-green-100 text-green-700 hover:bg-green-100">
                                        Active
                                      </Badge>
                                    ) : (
                                      <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-100">
                                        Inactive
                                      </Badge>
                                    )}
                                  </TableCell>
                                  <TableCell className='font-semibold text-sm'>
                                    <div className='flex items-center gap-1'>
                                      {card.amount}
                                      <svg className='h-4 w-4 text-blue-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                        <circle cx='12' cy='12' r='10' strokeWidth='2'/>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 6v6m0 0v6m0-6h6m-6 0H6'/>
                                      </svg>
                                    </div>
                                  </TableCell>
                                  <TableCell>
                                    <button className='text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1'>
                                      Continue
                                      <svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
                                      </svg>
                                    </button>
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
                <TableCell colSpan={columns.length} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className='flex items-center justify-between mt-4'>
        <div className='flex items-center gap-2'>
          <select className='border rounded px-3 py-1.5 text-sm'>
            <option>10 Records</option>
            <option>25 Records</option>
            <option>50 Records</option>
          </select>
          <span className='text-sm text-muted-foreground'>Showing 1-10 of 465</span>
        </div>
        <div className='flex items-center gap-2'>
          <button className='border rounded px-3 py-1.5 text-sm hover:bg-muted'>Previous</button>
          <span className='text-sm'>Page</span>
          <input type='text' value='1' className='border rounded w-12 px-2 py-1.5 text-sm text-center' readOnly />
          <span className='text-sm'>of 29</span>
          <button className='border rounded px-3 py-1.5 text-sm hover:bg-muted'>Next</button>
        </div>
      </div>
    </div>
  );
}`,
      },
    },
  },
};