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
  ColumnFiltersState,
  getFilteredRowModel,
} from '@tanstack/react-table'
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


// ===== Data Table with Row Separators =====

type ServiceItem = {
  id: string;
  services: string;
  value: string;
  unit: string;
  valueAmount: string;
  minValue: string;
  maxValue: string;
  extraPercent: string;
  alerts: string;
  fraudCenter: string;
  cardLimit: string;
  isSeparator?: boolean;
  separatorLabel?: string;
};

const rowSeparatorData: ServiceItem[] = [
  {
    id: "sep-1",
    services: "Cardholder",
    value: "",
    unit: "",
    valueAmount: "",
    minValue: "",
    maxValue: "",
    extraPercent: "",
    alerts: "",
    fraudCenter: "",
    cardLimit: "",
    isSeparator: true,
    separatorLabel: "Cardholder",
  },
  {
    id: "1",
    services: "Restrict ATM Transaction",
    value: "4",
    unit: "Boundary",
    valueAmount: "3",
    minValue: "2",
    maxValue: "8",
    extraPercent: "12.0",
    alerts: "Active",
    fraudCenter: "Active",
    cardLimit: "",
  },
  {
    id: "sep-2",
    services: "Cardholder Spending Limits",
    value: "",
    unit: "",
    valueAmount: "",
    minValue: "",
    maxValue: "",
    extraPercent: "",
    alerts: "",
    fraudCenter: "",
    cardLimit: "",
    isSeparator: true,
    separatorLabel: "Cardholder Spending Limits",
  },
  {
    id: "2",
    services: "CH Maximum Cash Withdrawal Amount in Given Interval",
    value: "1",
    unit: "Life Time",
    valueAmount: "1",
    minValue: "4",
    maxValue: "2",
    extraPercent: "3.0",
    alerts: "Inactive",
    fraudCenter: "Active",
    cardLimit: "",
  },
  {
    id: "3",
    services: "CH Maximum Daily Purchase Amount",
    value: "3",
    unit: "Boundary",
    valueAmount: "2",
    minValue: "15",
    maxValue: "8",
    extraPercent: "2.0",
    alerts: "Active",
    fraudCenter: "Inactive",
    cardLimit: "",
  },
  {
    id: "sep-3",
    services: "Cardholder Spending Limits",
    value: "",
    unit: "",
    valueAmount: "",
    minValue: "",
    maxValue: "",
    extraPercent: "",
    alerts: "",
    fraudCenter: "",
    cardLimit: "",
    isSeparator: true,
    separatorLabel: "Cardholder Spending Limits",
  },
  {
    id: "4",
    services: "CH Maximum Cash Withdrawal Amount in Given Interval",
    value: "13",
    unit: "Life Time",
    valueAmount: "1",
    minValue: "20",
    maxValue: "12",
    extraPercent: "2.0",
    alerts: "Active",
    fraudCenter: "Active",
    cardLimit: "",
  },
  {
    id: "5",
    services: "CH Maximum Daily Purchase Amount",
    value: "1",
    unit: "Boundary",
    valueAmount: "1",
    minValue: "4",
    maxValue: "8",
    extraPercent: "4.0",
    alerts: "Inactive",
    fraudCenter: "Active",
    cardLimit: "",
  },
  {
    id: "6",
    services: "CH Maximum Daily Purchase Amount",
    value: "2",
    unit: "Hour",
    valueAmount: "4",
    minValue: "100",
    maxValue: "10",
    extraPercent: "5.5",
    alerts: "Active",
    fraudCenter: "Inactive",
    cardLimit: "",
  },
  {
    id: "7",
    services: "CH Maximum Daily Purchase Amount",
    value: "10",
    unit: "Boundary",
    valueAmount: "1",
    minValue: "4",
    maxValue: "8",
    extraPercent: "2.0",
    alerts: "Active",
    fraudCenter: "Active",
    cardLimit: "",
  },
];

const rowSeparatorColumns: ColumnDef<ServiceItem>[] = [
  {
    accessorKey: "services",
    header: "Services",
    cell: ({ row }) => {
      if (row.original.isSeparator) {
        return null;
      }
      return <div>{row.getValue("services")}</div>;
    },
  },
  {
    accessorKey: "value",
    header: "Value",
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue("value")}</div>;
    },
  },
  {
    accessorKey: "unit",
    header: "Unit",
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue("unit")}</div>;
    },
  },
  {
    accessorKey: "valueAmount",
    header: "Value",
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue("valueAmount")}</div>;
    },
  },
  {
    accessorKey: "minValue",
    header: "Min. Value",
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue("minValue")}</div>;
    },
  },
  {
    accessorKey: "maxValue",
    header: "Max. Value",
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue("maxValue")}</div>;
    },
  },
  {
    accessorKey: "extraPercent",
    header: "% Extra",
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue("extraPercent")}</div>;
    },
  },
  {
    accessorKey: "alerts",
    header: "Alerts",
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      const value = row.getValue("alerts") as string;
      return (
        <span
          className={
            value === "Active" ? "text-success-alt" : "text-muted-foreground"
          }
        >
          {value}
        </span>
      );
    },
  },
];

const DataTableWithRowSeparatorsDemo = () => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );

  const table = useReactTable({
    data: rowSeparatorData,
    columns: rowSeparatorColumns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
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
              table.getRowModel().rows.map((row) => {
                if (row.original.isSeparator) {
                  return (
                    <TableRow
                      key={row.id}
                      className="bg-muted/50 hover:bg-muted/50"
                    >
                      <TableCell
                        colSpan={rowSeparatorColumns.length}
                        className="font-medium py-3 text-xs"
                      >
                        {row.original.separatorLabel}
                      </TableCell>
                    </TableRow>
                  );
                }
                return (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                    className="border-b border-border"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={rowSeparatorColumns.length}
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
        Row separators to group related items
      </p>
    </div>
  );
};

export const DataTableWithRowSeparators: Story = {
  render: () => <DataTableWithRowSeparatorsDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "Data table with row separators to group related items. Separator rows span the full width and have a distinct background color to visually separate sections of data.",
      },
      source: {
        code: `'use client'

import * as React from 'react';
import type { ColumnDef, ColumnFiltersState, SortingState } from '@tanstack/react-table';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type ServiceItem = {
  id: string;
  services: string;
  value: string;
  unit: string;
  valueAmount: string;
  minValue: string;
  maxValue: string;
  extraPercent: string;
  alerts: string;
  fraudCenter: string;
  cardLimit: string;
  isSeparator?: boolean;
  separatorLabel?: string;
};

const data: ServiceItem[] = [
  {
    id: 'sep-1',
    services: 'Cardholder',
    value: '',
    unit: '',
    valueAmount: '',
    minValue: '',
    maxValue: '',
    extraPercent: '',
    alerts: '',
    fraudCenter: '',
    cardLimit: '',
    isSeparator: true,
    separatorLabel: 'Cardholder'
  },
  {
    id: '1',
    services: 'Restrict ATM Transaction',
    value: '4',
    unit: 'Boundary',
    valueAmount: '3',
    minValue: '2',
    maxValue: '8',
    extraPercent: '12.0',
    alerts: 'Active',
    fraudCenter: 'Active',
    cardLimit: ''
  },
  {
    id: 'sep-2',
    services: 'Cardholder Spending Limits',
    value: '',
    unit: '',
    valueAmount: '',
    minValue: '',
    maxValue: '',
    extraPercent: '',
    alerts: '',
    fraudCenter: '',
    cardLimit: '',
    isSeparator: true,
    separatorLabel: 'Cardholder Spending Limits'
  },
  {
    id: '2',
    services: 'CH Maximum Cash Withdrawal Amount in Given Interval',
    value: '1',
    unit: 'Life Time',
    valueAmount: '1',
    minValue: '4',
    maxValue: '2',
    extraPercent: '3.0',
    alerts: 'Inactive',
    fraudCenter: 'Active',
    cardLimit: ''
  }
];

const columns: ColumnDef<ServiceItem>[] = [
  {
    accessorKey: 'services',
    header: 'Services',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue('services')}</div>;
    }
  },
  {
    accessorKey: 'value',
    header: 'Value',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue('value')}</div>;
    }
  },
  {
    accessorKey: 'unit',
    header: 'Unit',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue('unit')}</div>;
    }
  },
  {
    accessorKey: 'valueAmount',
    header: 'Value',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue('valueAmount')}</div>;
    }
  },
  {
    accessorKey: 'minValue',
    header: 'Min. Value',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue('minValue')}</div>;
    }
  },
  {
    accessorKey: 'maxValue',
    header: 'Max. Value',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue('maxValue')}</div>;
    }
  },
  {
    accessorKey: 'extraPercent',
    header: '% Extra',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue('extraPercent')}</div>;
    }
  },
  {
    accessorKey: 'alerts',
    header: 'Alerts',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      const value = row.getValue('alerts') as string;
      return (
        <span className={value === 'Active' ? 'text-success-alt' : 'text-muted-foreground'}>
          {value}
        </span>
      );
    }
  },
  {
    accessorKey: 'fraudCenter',
    header: 'Fraud Center',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      const value = row.getValue('fraudCenter') as string;
      return (
        <span className={value === 'Active' ? 'text-success-alt' : 'text-muted-foreground'}>
          {value}
        </span>
      );
    }
  },
  {
    accessorKey: 'cardLimit',
    header: 'Card Limit',
    cell: ({ row }) => {
      if (row.original.isSeparator) return null;
      return <div>{row.getValue('cardLimit')}</div>;
    }
  }
];

export default function DataTableWithRowSeparatorsDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters
    }
  });

  return (
    <div className='w-full'>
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
              table.getRowModel().rows.map(row => {
                if (row.original.isSeparator) {
                  return (
                    <TableRow key={row.id} className='bg-muted/50 hover:bg-muted/50'>
                      <TableCell 
                        colSpan={columns.length} 
                        className='font-medium py-3 text-xs'
                      >
                        {row.original.separatorLabel}
                      </TableCell>
                    </TableRow>
                  );
                }
                return (
                  <TableRow key={row.id} className='border-b border-border'>
                    {row.getVisibleCells().map(cell => (
                      <TableCell key={cell.id} className="bg-background dark:bg-background text-xs">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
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
    </div>
  );
}`,
      },
    },
  },
};