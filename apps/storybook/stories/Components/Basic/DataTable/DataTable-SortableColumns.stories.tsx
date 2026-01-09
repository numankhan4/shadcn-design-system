'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react-vite'
import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ChevronUpIcon, ChevronDownIcon} from '@c4/shad-icons'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui'
import { cn, type Payment} from './datatable-shared'
import paymentData from './data/payments.json'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj


// ==================== Story: Sortable Columns ====================

export const SortableColumns: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([]);

    // Define sortable columns with memoization (official TanStack pattern)
    const sortableColumns = React.useMemo<ColumnDef<Payment>[]>(
      () => [
        {
          accessorKey: "name",
          header: ({ column }) => (
            <div
              className={cn(
                "flex items-center gap-1",
                column.getCanSort() && "cursor-pointer select-none"
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === "asc"
                    ? "Sort ascending"
                    : column.getNextSortingOrder() === "desc"
                    ? "Sort descending"
                    : "Clear sort"
                  : undefined
              }
            >
              Name
              {column.getIsSorted() === "asc" ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => (
            <div className="font-medium">{row.getValue("name")}</div>
          ),
        },
        {
          accessorKey: "status",
          header: ({ column }) => (
            <div
              className={cn(
                "flex items-center gap-1",
                column.getCanSort() && "cursor-pointer select-none"
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === "asc"
                    ? "Sort ascending"
                    : column.getNextSortingOrder() === "desc"
                    ? "Sort descending"
                    : "Clear sort"
                  : undefined
              }
            >
              Status
              {column.getIsSorted() === "asc" ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => (
            <div className="capitalize">{row.getValue("status")}</div>
          ),
        },
        {
          accessorKey: "email",
          header: ({ column }) => (
            <div
              className={cn(
                "flex items-center gap-1",
                column.getCanSort() && "cursor-pointer select-none"
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === "asc"
                    ? "Sort ascending"
                    : column.getNextSortingOrder() === "desc"
                    ? "Sort descending"
                    : "Clear sort"
                  : undefined
              }
            >
              Email
              {column.getIsSorted() === "asc" ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => (
            <div className="lowercase">{row.getValue("email")}</div>
          ),
        },
        {
          accessorKey: "amount",
          header: ({ column }) => (
            <div
              className={cn(
                "flex items-center justify-end gap-1",
                column.getCanSort() && "cursor-pointer select-none"
              )}
              onClick={column.getToggleSortingHandler()}
              title={
                column.getCanSort()
                  ? column.getNextSortingOrder() === "asc"
                    ? "Sort ascending"
                    : column.getNextSortingOrder() === "desc"
                    ? "Sort descending"
                    : "Clear sort"
                  : undefined
              }
            >
              Amount
              {column.getIsSorted() === "asc" ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : column.getIsSorted() === "desc" ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : null}
            </div>
          ),
          cell: ({ row }) => {
            const amount = parseFloat(row.getValue("amount"));
            const formatted = new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
            }).format(amount);
            return <div className="text-right font-medium">{formatted}</div>;
          },
        },
      ],
      []
    );

    const table = useReactTable({
      data: paymentData as Payment[],
      columns: sortableColumns,
      onSortingChange: setSorting,
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      enableSorting: true, // Global sorting control
      state: {
        sorting,
      },
    });

    return (
      <div className="w-full">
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
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="bg-background dark:bg-background text-xs">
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
                    colSpan={sortableColumns.length}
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
          Click column headers to sort ascending/descending
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Data table with sortable columns - click on column headers to sort ascending/descending.",
      },
      source: {
        code: `'use client'

import { useState } from "react";
import { ChevronUpIcon, ChevronDownIcon } from "@c4/shad-icons";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui/components/ui/table';

type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

const data: Payment[] = [
  { id: "m5gr84i9", amount: 316, status: "success", email: "ken99@yahoo.com" },
  { id: "3u1reuv4", amount: 242, status: "success", email: "Abe45@gmail.com" },
  { id: "derv1ws0", amount: 837, status: "processing", email: "Monserrat44@gmail.com" },
  { id: "5kma53ae", amount: 874, status: "success", email: "Silas22@gmail.com" },
  { id: "bhqecj4p", amount: 721, status: "failed", email: "carmella@hotmail.com" }
];

const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "status",
    header: ({ column }) => (
      <div
        className="flex cursor-pointer select-none items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Status
        <div className="flex flex-col">
          <ChevronUpIcon
            className={\`h-3 w-3 \${column.getIsSorted() === "asc" ? "text-foreground" : "text-muted-foreground/50"}\`}
          />
          <ChevronDownIcon
            className={\`-mt-1 h-3 w-3 \${column.getIsSorted() === "desc" ? "text-foreground" : "text-muted-foreground/50"}\`}
          />
        </div>
      </div>
    ),
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <div
        className="flex cursor-pointer select-none items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Email
        <div className="flex flex-col">
          <ChevronUpIcon
            className={\`h-3 w-3 \${column.getIsSorted() === "asc" ? "text-foreground" : "text-muted-foreground/50"}\`}
          />
          <ChevronDownIcon
            className={\`-mt-1 h-3 w-3 \${column.getIsSorted() === "desc" ? "text-foreground" : "text-muted-foreground/50"}\`}
          />
        </div>
      </div>
    ),
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <div
        className="flex cursor-pointer select-none items-center justify-end gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Amount
        <div className="flex flex-col">
          <ChevronUpIcon
            className={\`h-3 w-3 \${column.getIsSorted() === "asc" ? "text-foreground" : "text-muted-foreground/50"}\`}
          />
          <ChevronDownIcon
            className={\`-mt-1 h-3 w-3 \${column.getIsSorted() === "desc" ? "text-foreground" : "text-muted-foreground/50"}\`}
          />
        </div>
      </div>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    }
  }
];

export default function SortableColumnsDemo() {
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting }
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
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className="bg-background dark:bg-background text-xs">{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
