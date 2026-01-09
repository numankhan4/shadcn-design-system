'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react-vite'
import {
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui'
import { type Payment } from './datatable-shared'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Story: Resizable Columns ====================

const resizableData: Array<Payment & { dueDate: string }> = [
  {
    id: "1",
    name: "Shang Chain",
    amount: 699,
    status: "success",
    email: "shang07@yahoo.com",
    dueDate: "2023-10-01",
  },
  {
    id: "2",
    name: "Kevin Lincoln",
    amount: 242,
    status: "success",
    email: "kevinli09@gmail.com",
    dueDate: "2023-10-01",
  },
  {
    id: "3",
    name: "Milton Rose",
    amount: 655,
    status: "processing",
    email: "rose96@gmail.com",
    dueDate: "2023-10-01",
  },
  {
    id: "4",
    name: "Silas Ryan",
    amount: 874,
    status: "success",
    email: "silas22@gmail.com",
    dueDate: "2023-10-01",
  },
  {
    id: "5",
    name: "Ben Tenison",
    amount: 541,
    status: "failed",
    email: "bent@hotmail.com",
    dueDate: "2023-10-01",
  },
];

const resizableColumns: ColumnDef<Payment & { dueDate: string }>[] = [
  {
    accessorKey: "name",
    header: () => <div className="truncate">Name</div>,
    cell: ({ row }) => (
      <div className="truncate font-medium">{row.getValue("name")}</div>
    ),
  },
  {
    accessorKey: "status",
    header: () => <div className="truncate">Status</div>,
    cell: ({ row }) => (
      <div className="truncate capitalize">{row.getValue("status")}</div>
    ),
  },
  {
    accessorKey: "email",
    header: () => <div className="truncate">Email</div>,
    cell: ({ row }) => (
      <div className="truncate lowercase">{row.getValue("email")}</div>
    ),
  },
  {
    accessorKey: "amount",
    header: () => <div className="truncate">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return <div className="font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "dueDate",
    header: () => <div className="truncate">Due Date</div>,
    cell: ({ row }) => (
      <div className="truncate lowercase">{row.getValue("dueDate")}</div>
    ),
  },
];

function ResizableColumnsDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data: resizableData,
    columns: resizableColumns,
    columnResizeMode: "onChange", // Official TanStack pattern
    enableColumnResizing: true, // Enable column resizing globally
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      rowSelection,
    },
  });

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
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                      {header.column.getCanResize() && (
                        <div
                          onDoubleClick={() => header.column.resetSize()}
                          onMouseDown={header.getResizeHandler()}
                          onTouchStart={header.getResizeHandler()}
                          className="group-last/head:hidden absolute top-0 h-full w-4 cursor-col-resize user-select-none touch-none -right-2 z-10 flex justify-center before:absolute before:w-px before:inset-y-0 before:bg-border before:translate-x-px"
                        />
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="border-b border-border"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="truncate">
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
                  colSpan={resizableColumns.length}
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
        Data table with resizable columns
      </p>
    </div>
  );
}

export const ResizableColumns: Story = {
  render: () => <ResizableColumnsDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "Data table with resizable columns - drag the column borders to resize, double-click to reset.",
      },
      source: {
        code: `'use client'

import { useState } from "react";
import type { ColumnDef, ColumnFiltersState, SortingState, VisibilityState } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui/components/ui/table';

type Payment = {
  id: string;
  name: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
  dueDate: string;
};

const data: Payment[] = [
  { id: "1", name: "Shang Chain", amount: 699, status: "success", email: "shang07@yahoo.com", dueDate: "2023-10-01" },
  { id: "2", name: "Kevin Lincoln", amount: 242, status: "success", email: "kevinli09@gmail.com", dueDate: "2023-10-01" },
  { id: "3", name: "Milton Rose", amount: 655, status: "processing", email: "rose96@gmail.com", dueDate: "2023-10-01" },
  { id: "4", name: "Silas Ryan", amount: 874, status: "success", email: "silas22@gmail.com", dueDate: "2023-10-01" },
  { id: "5", name: "Ben Tenison", amount: 541, status: "failed", email: "bent@hotmail.com", dueDate: "2023-10-01" }
];

const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "name",
    header: () => <div className="truncate">Name</div>,
    cell: ({ row }) => <div className="truncate font-medium">{row.getValue("name")}</div>
  },
  {
    accessorKey: "status",
    header: () => <div className="truncate">Status</div>,
    cell: ({ row }) => <div className="truncate capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: () => <div className="truncate">Email</div>,
    cell: ({ row }) => <div className="truncate lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "dueDate",
    header: () => <div className="truncate">Due Date</div>,
    cell: ({ row }) => <div className="truncate">{row.getValue("dueDate")}</div>
  },
  {
    accessorKey: "amount",
    header: () => <div className="truncate text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      }).format(amount);
      return <div className="truncate text-right font-medium">{formatted}</div>;
    }
  }
];

export default function ResizableColumnsDemo() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    columnResizeMode: "onChange",
    state: { sorting, columnFilters, columnVisibility, rowSelection }
  });

  return (
    <div className="w-full">
      <div className="rounded-md border overflow-hidden">
        <Table style={{ tableLayout: "fixed", width: "100%" }}>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    style={{ width: header.getSize(), position: "relative" }}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    <div
                      onDoubleClick={() => header.column.resetSize()}
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={\`absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none bg-border opacity-0 hover:opacity-100 \${
                        header.column.getIsResizing() ? "bg-primary opacity-100" : ""
                      }\`}
                    />
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} style={{ width: cell.column.getSize() }}>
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