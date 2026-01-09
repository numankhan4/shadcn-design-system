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
import { ChevronUpIcon, ChevronDownIcon } from '@c4/shad-icons'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui'
import { Button } from '@c4/reactui'
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

type OrganizationAccount = {
  id: string;
  accountInfo: string;
  cardholderName: string;
  cardNumber: string;
  assignedLimit: number;
  availableLimit: number;
  subRows?: OrganizationAccount[];
};

const nestedRowsExpandedData: OrganizationAccount[] = [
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
      },
      {
        id: "1-2",
        accountInfo: "Marketing",
        cardholderName: "",
        cardNumber: "",
        assignedLimit: 20000.0,
        availableLimit: 15000.0,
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
    subRows: [
      {
        id: "2-1",
        accountInfo: "",
        cardholderName: "John Anderson",
        cardNumber: "8765 •••• •••• 7421",
        assignedLimit: 5000.0,
        availableLimit: 4250.0,
      },
      {
        id: "2-2",
        accountInfo: "",
        cardholderName: "Emma Wilson",
        cardNumber: "8765 •••• •••• 7421",
        assignedLimit: 3000.0,
        availableLimit: 2900.0,
      },
    ],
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
        accountInfo: "",
        cardholderName: "Sarah Johnson",
        cardNumber: "4532 •••• •••• 7499",
        assignedLimit: 2500.0,
        availableLimit: 1800.0,
      },
      {
        id: "3-2",
        accountInfo: "",
        cardholderName: "Michael Chen",
        cardNumber: "4532 •••• •••• 7499",
        assignedLimit: 2500.0,
        availableLimit: 2100.0,
      },
    ],
  },
];

const nestedRowsExpandedColumns: ColumnDef<OrganizationAccount>[] = [
  {
    accessorKey: "accountInfo",
    header: "Account Info",
    cell: ({ row }) => {
      const depth = row.depth;
      const value = row.getValue("accountInfo") as string;

      if (!value) return null;

      return (
        <div
          className="flex items-center"
          style={{ paddingLeft: depth > 0 ? `${depth * 1.5}rem` : "0" }}
        >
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

export const NestedRowsExpanded: Story = {
  render: () => {
    const table = useReactTable({
      data: nestedRowsExpandedData,
      columns: nestedRowsExpandedColumns,
      getCoreRowModel: getCoreRowModel(),
      getExpandedRowModel: getExpandedRowModel(),
      getSubRows: (row) => row.subRows,
      initialState: {
        expanded: true, // Expand all rows by default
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
                        ? "border-b border-border bg-muted/30"
                        : "border-b border-border bg-background font-medium"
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
                    colSpan={nestedRowsExpandedColumns.length}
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
          All nested rows automatically expanded
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Hierarchical data table with all nested rows automatically expanded and visible. No chevron icons - perfect for displaying complete organizational hierarchy at a glance.",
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
      },
      {
        id: "1-2",
        accountInfo: "Marketing",
        cardholderName: "",
        cardNumber: "",
        assignedLimit: 20000.00,
        availableLimit: 15000.00,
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
    subRows: [
      {
        id: "2-1",
        accountInfo: "",
        cardholderName: "John Anderson",
        cardNumber: "8765 •••• •••• 7421",
        assignedLimit: 5000.00,
        availableLimit: 4250.00,
      },
      {
        id: "2-2",
        accountInfo: "",
        cardholderName: "Emma Wilson",
        cardNumber: "8765 •••• •••• 7421",
        assignedLimit: 3000.00,
        availableLimit: 2900.00,
      },
    ],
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
        accountInfo: "",
        cardholderName: "Sarah Johnson",
        cardNumber: "4532 •••• •••• 7499",
        assignedLimit: 2500.00,
        availableLimit: 1800.00,
      },
      {
        id: "3-2",
        accountInfo: "",
        cardholderName: "Michael Chen",
        cardNumber: "4532 •••• •••• 7499",
        assignedLimit: 2500.00,
        availableLimit: 2100.00,
      },
    ],
  },
];

const columns: ColumnDef<OrganizationAccount>[] = [
  {
    accessorKey: "accountInfo",
    header: "Account Info",
    cell: ({ row }) => {
      const depth = row.depth;
      const value = row.getValue("accountInfo") as string;
      
      if (!value) return null;
      
      return (
        <div 
          className="flex items-center"
          style={{ paddingLeft: depth > 0 ? \`\${depth * 1.5}rem\` : '0' }}
        >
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

export default function NestedRowsExpandedDemo() {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getSubRows: row => row.subRows,
    initialState: {
      expanded: true, // Expand all rows by default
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
                <TableRow 
                  key={row.id}
                  className={row.depth > 0 ? "border-b border-border bg-muted/30" : "border-b border-border bg-background font-medium"}
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className="dark:bg-background text-xs">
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
