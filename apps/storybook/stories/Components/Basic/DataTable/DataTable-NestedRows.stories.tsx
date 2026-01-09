'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react-vite'
import {
  ColumnDef,
  ExpandedState,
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

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Types ====================

type OrganizationAccount = {
  id: string;
  accountInfo: string;
  cardholderName: string;
  cardNumber: string;
  assignedLimit: number;
  availableLimit: number;
  subRows?: OrganizationAccount[];
};

const nestedRowsData: OrganizationAccount[] = [
  {
    id: "1",
    accountInfo: "Community Bank of the Chesapeake",
    cardholderName: "Community Bank of the Chesapeake",
    cardNumber: "9534 •••• •••• 7484",
    assignedLimit: 250000.0,
    availableLimit: 199605.0,
    subRows: [
      {
        id: "1-1",
        accountInfo: "Engineering",
        cardholderName: "",
        cardNumber: "",
        assignedLimit: 230000.0,
        availableLimit: 299790.0,
        subRows: [
          {
            id: "1-1-1",
            accountInfo: "Digital Design",
            cardholderName: "",
            cardNumber: "",
            assignedLimit: 25000.0,
            availableLimit: 19605.0,
            subRows: [
              {
                id: "1-1-1-1",
                accountInfo: "Product Design",
                cardholderName: "",
                cardNumber: "",
                assignedLimit: 25.0,
                availableLimit: 19.6,
                subRows: [
                  {
                    id: "1-1-1-1-1",
                    accountInfo: "",
                    cardholderName: "Bonita Barrett",
                    cardNumber: "9534 •••• •••• 7484",
                    assignedLimit: 1000.0,
                    availableLimit: 699.0,
                  },
                  {
                    id: "1-1-1-1-2",
                    accountInfo: "",
                    cardholderName: "David Belman",
                    cardNumber: "9534 •••• •••• 7484",
                    assignedLimit: 1000.0,
                    availableLimit: 750.0,
                  },
                  {
                    id: "1-1-1-1-3",
                    accountInfo: "",
                    cardholderName: "Donna Bowling-Goldey",
                    cardNumber: "9534 •••• •••• 7484",
                    assignedLimit: 1000.0,
                    availableLimit: 1000.0,
                  },
                  {
                    id: "1-1-1-1-4",
                    accountInfo: "",
                    cardholderName: "Erin Burch",
                    cardNumber: "9534 •••• •••• 7484",
                    assignedLimit: 1000.0,
                    availableLimit: 699.0,
                  },
                  {
                    id: "1-1-1-1-5",
                    accountInfo: "",
                    cardholderName: "James Burke",
                    cardNumber: "9534 •••• •••• 7484",
                    assignedLimit: 1000.0,
                    availableLimit: 750.0,
                  },
                ],
              },
            ],
          },
          {
            id: "1-1-2",
            accountInfo: "Video Production",
            cardholderName: "",
            cardNumber: "",
            assignedLimit: 25.0,
            availableLimit: 19.6,
            subRows: [
              {
                id: "1-1-2-1",
                accountInfo: "",
                cardholderName: "David Belman",
                cardNumber: "9534 •••• •••• 7484",
                assignedLimit: 1000.0,
                availableLimit: 1000.0,
              },
              {
                id: "1-1-2-2",
                accountInfo: "",
                cardholderName: "Erin Burch",
                cardNumber: "9534 •••• •••• 7484",
                assignedLimit: 1000.0,
                availableLimit: 750.0,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "2",
    accountInfo: "First National Bank",
    cardholderName: "First National Bank",
    cardNumber: "8765 •••• •••• 7421",
    assignedLimit: 150000.0,
    availableLimit: 145000.0,
  },
  {
    id: "3",
    accountInfo: "Tech Startup Inc",
    cardholderName: "Tech Startup Inc",
    cardNumber: "4532 •••• •••• 7499",
    assignedLimit: 75000.0,
    availableLimit: 68500.0,
    subRows: [
      {
        id: "3-1",
        accountInfo: "Marketing",
        cardholderName: "",
        cardNumber: "",
        assignedLimit: 30000.0,
        availableLimit: 22000.0,
        subRows: [
          {
            id: "3-1-1",
            accountInfo: "",
            cardholderName: "Sarah Johnson",
            cardNumber: "4532 •••• •••• 7499",
            assignedLimit: 2500.0,
            availableLimit: 1800.0,
          },
          {
            id: "3-1-2",
            accountInfo: "",
            cardholderName: "Michael Chen",
            cardNumber: "4532 •••• •••• 7499",
            assignedLimit: 2500.0,
            availableLimit: 2100.0,
          },
        ],
      },
    ],
  },
  {
    id: "4",
    accountInfo: "",
    cardholderName: "John Anderson",
    cardNumber: "6011 •••• •••• 7443",
    assignedLimit: 5000.0,
    availableLimit: 4250.0,
  },
  {
    id: "5",
    accountInfo: "",
    cardholderName: "Emma Wilson",
    cardNumber: "3782 •••• •••• 7467",
    assignedLimit: 3000.0,
    availableLimit: 2900.0,
  },
];

const nestedRowsColumns: ColumnDef<OrganizationAccount>[] = [
  {
    accessorKey: "accountInfo",
    header: "Account Info",
    cell: ({ row }) => {
      const depth = row.depth;
      const value = row.getValue("accountInfo") as string;
      const hasSubRows = row.getCanExpand();

      if (!value) return null;

      return (
        <div
          className="flex items-center gap-1 font-medium"
          style={{ paddingLeft: `${depth * 1.5}rem` }}
        >
          {hasSubRows ? (
            <button
              onClick={row.getToggleExpandedHandler()}
              className="flex items-center justify-center hover:bg-muted rounded p-0.5 -ml-1"
              aria-label={row.getIsExpanded() ? "Collapse row" : "Expand row"}
            >
              {row.getIsExpanded() ? (
                <ChevronDownIcon className="h-4 w-4 shrink-0" />
              ) : (
                <ChevronRightIcon className="h-4 w-4 shrink-0" />
              )}
            </button>
          ) : (
            <span className="w-5" />
          )}
          <span>{value}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "cardholderName",
    header: "Cardholder Name",
    cell: ({ row }) => {
      const value = row.getValue("cardholderName") as string;
      if (!value) return null;
      return <div>{value}</div>;
    },
  },
  {
    accessorKey: "cardNumber",
    header: "Card Number",
    cell: ({ row }) => {
      const value = row.getValue("cardNumber") as string;
      if (!value) return null;
      return <div className="font-mono tabular-nums">{value}</div>;
    },
  },
  {
    accessorKey: "assignedLimit",
    header: () => <div className="text-right">Assigned Limit</div>,
    cell: ({ row }) => {
      const amount = row.getValue("assignedLimit") as number;
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "availableLimit",
    header: () => <div className="text-right">Available Limit</div>,
    cell: ({ row }) => {
      const amount = row.getValue("availableLimit") as number;
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
];

export const NestedRows: Story = {
  render: () => {
    const [expanded, setExpanded] = React.useState({});

    const table = useReactTable({
      data: nestedRowsData,
      columns: nestedRowsColumns,
      getCoreRowModel: getCoreRowModel(),
      getExpandedRowModel: getExpandedRowModel(),
      onExpandedChange: setExpanded,
      getSubRows: (row) => row.subRows,
      state: {
        expanded,
      },
    });

    return (
      <div className="w-full max-w-5xl mx-auto px-4 space-y-4">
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
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                    className={
                      row.depth > 0
                        ? "bg-muted/30 border-b border-border"
                        : "border-b border-border"
                    }
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="dark:bg-background text-xs">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={nestedRowsColumns.length}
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
          Nested rows with expandable hierarchy
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Hierarchical data table with expandable nested rows showing organizational structure with accounts, departments, and cardholders.",
      },
      source: {
        code: `'use client'

import * as React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronDownIcon, ChevronRightIcon } from "@c4/shad-icons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui/components/ui/table';

type OrganizationAccount = {
  id: string;
  accountInfo: string;
  cardholderName: string;
  cardNumber: string;
  assignedLimit: number;
  availableLimit: number;
  subRows?: OrganizationAccount[];
};

const data: OrganizationAccount[] = [
  {
    id: "1",
    accountInfo: "Community Bank of the Chesapeake",
    cardholderName: "Community Bank of the Chesapeake",
    cardNumber: "9534 •••• •••• 7484",
    assignedLimit: 250000.00,
    availableLimit: 199605.00,
    subRows: [
      {
        id: "1-1",
        accountInfo: "Engineering",
        cardholderName: "",
        cardNumber: "",
        assignedLimit: 230000.00,
        availableLimit: 299790.00,
        subRows: [
          {
            id: "1-1-1",
            accountInfo: "Digital Design",
            cardholderName: "",
            cardNumber: "",
            assignedLimit: 25000.00,
            availableLimit: 19605.00,
            subRows: [
              {
                id: "1-1-1-1",
                accountInfo: "Product Design",
                cardholderName: "",
                cardNumber: "",
                assignedLimit: 25.00,
                availableLimit: 19.60,
                subRows: [
                  {
                    id: "1-1-1-1-1",
                    accountInfo: "",
                    cardholderName: "Bonita Barrett",
                    cardNumber: "9534 •••• •••• 7484",
                    assignedLimit: 1000.00,
                    availableLimit: 699.00,
                  },
                  {
                    id: "1-1-1-1-2",
                    accountInfo: "",
                    cardholderName: "David Belman",
                    cardNumber: "9534 •••• •••• 7484",
                    assignedLimit: 1000.00,
                    availableLimit: 750.00,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "2",
    accountInfo: "First National Bank",
    cardholderName: "First National Bank",
    cardNumber: "8765 •••• •••• 7421",
    assignedLimit: 150000.00,
    availableLimit: 145000.00,
  },
  {
    id: "3",
    accountInfo: "Tech Startup Inc",
    cardholderName: "Tech Startup Inc",
    cardNumber: "4532 •••• •••• 7499",
    assignedLimit: 75000.00,
    availableLimit: 68500.00,
    subRows: [
      {
        id: "3-1",
        accountInfo: "Marketing",
        cardholderName: "",
        cardNumber: "",
        assignedLimit: 30000.00,
        availableLimit: 22000.00,
        subRows: [
          {
            id: "3-1-1",
            accountInfo: "",
            cardholderName: "Sarah Johnson",
            cardNumber: "4532 •••• •••• 7499",
            assignedLimit: 2500.00,
            availableLimit: 1800.00,
          },
          {
            id: "3-1-2",
            accountInfo: "",
            cardholderName: "Michael Chen",
            cardNumber: "4532 •••• •••• 7499",
            assignedLimit: 2500.00,
            availableLimit: 2100.00,
          },
        ],
      },
    ],
  },
  {
    id: "4",
    accountInfo: "",
    cardholderName: "John Anderson",
    cardNumber: "6011 •••• •••• 7443",
    assignedLimit: 5000.00,
    availableLimit: 4250.00,
  },
  {
    id: "5",
    accountInfo: "",
    cardholderName: "Emma Wilson",
    cardNumber: "3782 •••• •••• 7467",
    assignedLimit: 3000.00,
    availableLimit: 2900.00,
  },
];

const columns: ColumnDef<OrganizationAccount>[] = [
  {
    accessorKey: "accountInfo",
    header: "Account Info",
    cell: ({ row }) => {
      const depth = row.depth;
      const value = row.getValue("accountInfo") as string;
      const hasSubRows = row.getCanExpand();
      
      if (!value) return null;
      
      return (
        <div 
          className="flex items-center gap-1 font-medium"
          style={{ paddingLeft: \`\${depth * 1.5}rem\` }}
        >
          {hasSubRows ? (
            <button
              onClick={row.getToggleExpandedHandler()}
              className="flex items-center justify-center hover:bg-muted rounded p-0.5 -ml-1"
              aria-label={row.getIsExpanded() ? "Collapse row" : "Expand row"}
            >
              {row.getIsExpanded() ? (
                <ChevronDownIcon className="h-4 w-4 shrink-0" />
              ) : (
                <ChevronRightIcon className="h-4 w-4 shrink-0" />
              )}
            </button>
          ) : (
            <span className="w-5" />
          )}
          <span>{value}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "cardholderName",
    header: "Cardholder Name",
    cell: ({ row }) => {
      const value = row.getValue("cardholderName") as string;
      if (!value) return null;
      return <div>{value}</div>;
    },
  },
  {
    accessorKey: "cardNumber",
    header: "Card Number",
    cell: ({ row }) => {
      const value = row.getValue("cardNumber") as string;
      if (!value) return null;
      return <div className="font-mono tabular-nums">{value}</div>;
    },
  },
  {
    accessorKey: "assignedLimit",
    header: () => <div className="text-right">Assigned Limit</div>,
    cell: ({ row }) => {
      const amount = row.getValue("assignedLimit") as number;
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "availableLimit",
    header: () => <div className="text-right">Available Limit</div>,
    cell: ({ row }) => {
      const amount = row.getValue("availableLimit") as number;
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
];

export default function NestedRowsDemo() {
  const [expanded, setExpanded] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    onExpandedChange: setExpanded,
    getSubRows: row => row.subRows,
    state: {
      expanded,
    },
  });

  return (
    <div className="w-full">
      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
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
              table.getRowModel().rows.map(row => (
                <TableRow 
                  key={row.id}
                  className={row.depth > 0 ? "bg-muted/30 border-b" : "border-b"}
                >
                  {row.getVisibleCells().map(cell => (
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
  );
}`,
      },
    },
  },
};