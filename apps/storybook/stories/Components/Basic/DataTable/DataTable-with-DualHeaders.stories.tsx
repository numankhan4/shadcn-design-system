'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react-vite'
import {
  ColumnDef,
  SortingState,
  getCoreRowModel,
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

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ===== Data Table with Dual Headers =====

type DualHeaderServiceData = {
  id: string;
  services: string;
  unitsValue: string;
  unitsUnit: string;
  valuesValue: string;
  valuesMinValue: string;
  valuesMaxValue: string;
  valuesExtraPercent: string;
  alertsAlerts: string;
  alertsFraudCenter: string;
  cardLimit: string;
};

const dualHeaderData: DualHeaderServiceData[] = [
  {
    id: "1",
    services: "Restrict ATM Transaction",
    unitsValue: "4",
    unitsUnit: "Boundary",
    valuesValue: "3",
    valuesMinValue: "2",
    valuesMaxValue: "8",
    valuesExtraPercent: "12.0",
    alertsAlerts: "Active",
    alertsFraudCenter: "Active",
    cardLimit: "",
  },
  {
    id: "2",
    services: "CH Maximum Cash Withdrawal Amount",
    unitsValue: "1",
    unitsUnit: "Life Time",
    valuesValue: "1",
    valuesMinValue: "4",
    valuesMaxValue: "2",
    valuesExtraPercent: "3.0",
    alertsAlerts: "Inactive",
    alertsFraudCenter: "Active",
    cardLimit: "",
  },
  {
    id: "3",
    services: "CH Maximum Daily Purchase Amount",
    unitsValue: "3",
    unitsUnit: "Boundary",
    valuesValue: "2",
    valuesMinValue: "15",
    valuesMaxValue: "8",
    valuesExtraPercent: "2.0",
    alertsAlerts: "Active",
    alertsFraudCenter: "Inactive",
    cardLimit: "",
  },
];

const dualHeaderColumns: ColumnDef<DualHeaderServiceData>[] = [
  {
    accessorKey: "services",
    header: "Services",
    cell: ({ row }) => <div>{row.getValue("services")}</div>,
  },
  {
    accessorKey: "unitsValue",
    header: "Value",
    cell: ({ row }) => <div>{row.getValue("unitsValue")}</div>,
  },
  {
    accessorKey: "unitsUnit",
    header: "Unit",
    cell: ({ row }) => <div>{row.getValue("unitsUnit")}</div>,
  },
  {
    accessorKey: "valuesValue",
    header: "Value",
    cell: ({ row }) => <div>{row.getValue("valuesValue")}</div>,
  },
  {
    accessorKey: "valuesMinValue",
    header: "Min. Value",
    cell: ({ row }) => <div>{row.getValue("valuesMinValue")}</div>,
  },
  {
    accessorKey: "valuesMaxValue",
    header: "Max. Value",
    cell: ({ row }) => <div>{row.getValue("valuesMaxValue")}</div>,
  },
  {
    accessorKey: "valuesExtraPercent",
    header: "% Extra",
    cell: ({ row }) => <div>{row.getValue("valuesExtraPercent")}</div>,
  },
  {
    accessorKey: "alertsAlerts",
    header: "Alerts",
    cell: ({ row }) => {
      const value = row.getValue("alertsAlerts") as string;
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
  {
    accessorKey: "alertsFraudCenter",
    header: "Fraud Center",
    cell: ({ row }) => {
      const value = row.getValue("alertsFraudCenter") as string;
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
  {
    accessorKey: "cardLimit",
    header: "Card Limit",
    cell: ({ row }) => <div>{row.getValue("cardLimit")}</div>,
  },
];

const DataTableWithDualHeadersDemo = () => {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable({
    data: dualHeaderData,
    columns: dualHeaderColumns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
    },
  });

  return (
    <div className="w-full max-w-5xl mx-auto px-4 space-y-4">
      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            {/* First header row - Group headers */}
            <TableRow>
              <TableHead
                rowSpan={2}
                className="border-b border-r align-middle"
              >
                Services
              </TableHead>
              <TableHead
                colSpan={2}
                className="text-center font-medium border-b border-r"
              >
                Units
              </TableHead>
              <TableHead
                colSpan={4}
                className="text-center font-medium border-b border-r"
              >
                Values
              </TableHead>
              <TableHead
                colSpan={2}
                className="text-center font-medium border-b border-r"
              >
                Alerts
              </TableHead>
              <TableHead rowSpan={2} className="border-b align-middle">
                Card Limit
              </TableHead>
            </TableRow>
            {/* Second header row - Individual column headers */}
            <TableRow>
              <TableHead className="border-b border-r">Value</TableHead>
              <TableHead className="border-b border-r">Unit</TableHead>
              <TableHead className="border-b border-r">Value</TableHead>
              <TableHead className="border-b border-r">Min. Value</TableHead>
              <TableHead className="border-b border-r">Max. Value</TableHead>
              <TableHead className="border-b border-r">% Extra</TableHead>
              <TableHead className="border-b border-r">Alerts</TableHead>
              <TableHead className="border-b border-r">
                Fraud Center
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="border-b border-border"
                >
                  <TableCell className="border-r">
                    {row.getValue("services")}
                  </TableCell>
                  <TableCell className="border-r">{row.getValue("unitsValue")}</TableCell>
                  <TableCell className="border-r">
                    {row.getValue("unitsUnit")}
                  </TableCell>
                  <TableCell className="border-r">{row.getValue("valuesValue")}</TableCell>
                  <TableCell className="border-r">{row.getValue("valuesMinValue")}</TableCell>
                  <TableCell className="border-r">{row.getValue("valuesMaxValue")}</TableCell>
                  <TableCell className="border-r">
                    {row.getValue("valuesExtraPercent")}
                  </TableCell>
                  <TableCell className="border-r">
                    <span
                      className={
                        row.getValue("alertsAlerts") === "Active"
                          ? "text-success-alt"
                          : "text-muted-foreground"
                      }
                    >
                      {row.getValue("alertsAlerts")}
                    </span>
                  </TableCell>
                  <TableCell className="border-r">
                    <span
                      className={
                        row.getValue("alertsFraudCenter") === "Active"
                          ? "text-success-alt"
                          : "text-muted-foreground"
                      }
                    >
                      {row.getValue("alertsFraudCenter")}
                    </span>
                  </TableCell>
                  <TableCell>{row.getValue("cardLimit")}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={dualHeaderColumns.length}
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
        Dual header rows with grouped columns
      </p>
    </div>
  );
};

export const DataTableWithDualHeaders: Story = {
  render: () => <DataTableWithDualHeadersDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "Data table with dual header rows featuring grouped column headers. The first row contains group labels (Units, Values, Alerts) that span multiple columns, while the second row shows individual column headers. Services and Card Limit columns use rowSpan to extend across both header rows. This pattern organizes related columns under common categories for better data structure visualization.",
      },
      source: {
        code: `'use client'

import * as React from 'react';
import type { ColumnDef, SortingState } from '@tanstack/react-table';
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type DualHeaderServiceData = {
  id: string;
  services: string;
  unitsValue: string;
  unitsUnit: string;
  valuesValue: string;
  valuesMinValue: string;
  valuesMaxValue: string;
  valuesExtraPercent: string;
  alertsAlerts: string;
  alertsFraudCenter: string;
  cardLimit: string;
};

const data: DualHeaderServiceData[] = [
  {
    id: '1',
    services: 'Restrict ATM Transaction',
    unitsValue: '4',
    unitsUnit: 'Boundary',
    valuesValue: '3',
    valuesMinValue: '2',
    valuesMaxValue: '8',
    valuesExtraPercent: '12.0',
    alertsAlerts: 'Active',
    alertsFraudCenter: 'Active',
    cardLimit: ''
  },
  {
    id: '2',
    services: 'CH Maximum Cash Withdrawal Amount',
    unitsValue: '1',
    unitsUnit: 'Life Time',
    valuesValue: '1',
    valuesMinValue: '4',
    valuesMaxValue: '2',
    valuesExtraPercent: '3.0',
    alertsAlerts: 'Inactive',
    alertsFraudCenter: 'Active',
    cardLimit: ''
  },
  {
    id: '3',
    services: 'CH Maximum Daily Purchase Amount',
    unitsValue: '3',
    unitsUnit: 'Boundary',
    valuesValue: '2',
    valuesMinValue: '15',
    valuesMaxValue: '8',
    valuesExtraPercent: '2.0',
    alertsAlerts: 'Active',
    alertsFraudCenter: 'Inactive',
    cardLimit: ''
  }
];

const columns: ColumnDef<DualHeaderServiceData>[] = [
  {
    accessorKey: 'services',
    header: 'Services',
    cell: ({ row }) => <div>{row.getValue('services')}</div>
  },
  {
    accessorKey: 'unitsValue',
    header: 'Value',
    cell: ({ row }) => <div>{row.getValue('unitsValue')}</div>
  },
  {
    accessorKey: 'unitsUnit',
    header: 'Unit',
    cell: ({ row }) => <div>{row.getValue('unitsUnit')}</div>
  },
  {
    accessorKey: 'valuesValue',
    header: 'Value',
    cell: ({ row }) => <div>{row.getValue('valuesValue')}</div>
  },
  {
    accessorKey: 'valuesMinValue',
    header: 'Min. Value',
    cell: ({ row }) => <div>{row.getValue('valuesMinValue')}</div>
  },
  {
    accessorKey: 'valuesMaxValue',
    header: 'Max. Value',
    cell: ({ row }) => <div>{row.getValue('valuesMaxValue')}</div>
  },
  {
    accessorKey: 'valuesExtraPercent',
    header: '% Extra',
    cell: ({ row }) => <div>{row.getValue('valuesExtraPercent')}</div>
  },
  {
    accessorKey: 'alertsAlerts',
    header: 'Alerts',
    cell: ({ row }) => {
      const value = row.getValue('alertsAlerts') as string;
      return (
        <span className={value === 'Active' ? 'text-success-alt' : 'text-muted-foreground'}>
          {value}
        </span>
      );
    }
  },
  {
    accessorKey: 'alertsFraudCenter',
    header: 'Fraud Center',
    cell: ({ row }) => {
      const value = row.getValue('alertsFraudCenter') as string;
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
    cell: ({ row }) => <div>{row.getValue('cardLimit')}</div>
  }
];

export default function DataTableWithDualHeadersDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting
    }
  });

  return (
    <div className='w-full'>
      <div className='rounded-md border overflow-hidden'>
        <Table>
          <TableHeader>
            {/* First header row - Group headers */}
            <TableRow>
              <TableHead rowSpan={2} className='border-b-2 border-r align-middle'>Services</TableHead>
              <TableHead colSpan={2} className='text-center font-medium border-b border-r'>
                Units
              </TableHead>
              <TableHead colSpan={4} className='text-center font-medium border-b border-r'>
                Values
              </TableHead>
              <TableHead colSpan={2} className='text-center font-medium border-b border-r'>
                Alerts
              </TableHead>
              <TableHead rowSpan={2} className='border-b-2 align-middle'>Card Limit</TableHead>
            </TableRow>
            {/* Second header row - Individual column headers */}
            <TableRow>
              <TableHead className='border-b-2'>Value</TableHead>
              <TableHead className='border-b-2 border-r'>Unit</TableHead>
              <TableHead className='border-b-2'>Value</TableHead>
              <TableHead className='border-b-2'>Min. Value</TableHead>
              <TableHead className='border-b-2'>Max. Value</TableHead>
              <TableHead className='border-b-2 border-r'>% Extra</TableHead>
              <TableHead className='border-b-2'>Alerts</TableHead>
              <TableHead className='border-b-2 border-r'>Fraud Center</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} className='border-b border-border'>
                  <TableCell className='border-r'>{row.getValue('services')}</TableCell>
                  <TableCell>{row.getValue('unitsValue')}</TableCell>
                  <TableCell className='border-r'>{row.getValue('unitsUnit')}</TableCell>
                  <TableCell>{row.getValue('valuesValue')}</TableCell>
                  <TableCell>{row.getValue('valuesMinValue')}</TableCell>
                  <TableCell>{row.getValue('valuesMaxValue')}</TableCell>
                  <TableCell className='border-r'>{row.getValue('valuesExtraPercent')}</TableCell>
                  <TableCell>
                    <span className={row.getValue('alertsAlerts') === 'Active' ? 'text-success-alt' : 'text-muted-foreground'}>
                      {row.getValue('alertsAlerts')}
                    </span>
                  </TableCell>
                  <TableCell className='border-r'>
                    <span className={row.getValue('alertsFraudCenter') === 'Active' ? 'text-success-alt' : 'text-muted-foreground'}>
                      {row.getValue('alertsFraudCenter')}
                    </span>
                  </TableCell>
                  <TableCell>{row.getValue('cardLimit')}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={dualHeaderColumns.length} className='h-24 text-center'>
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