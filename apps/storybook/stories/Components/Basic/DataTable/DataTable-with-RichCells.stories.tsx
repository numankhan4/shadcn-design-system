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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@c4/reactui"
import { Checkbox } from '@c4/reactui'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Story: Rich Cells ====================

type DeviceInfo = {
  id: string;
  deviceName: string;
  deviceId: string;
  deviceCategory: string;
  tokenId: string;
  type: string;
  location: string;
  status:
    | "Active"
    | "Inactive"
    | "Deactivated"
    | "Suspended"
    | "Discarded/Deleted";
  expiryDate: string;
  created: string;
  statusChanged: string;
  lastActivity: string;
};

const richCellData: DeviceInfo[] = [
  {
    id: "1",
    deviceName: "iPhone 16 Pro Max",
    deviceId: "00000000-89ABCDEF-01234567-89ABCDEF",
    deviceCategory: "Mobile Phone",
    tokenId: "1284654",
    type: "Domestic Appliances",
    location: "78 East 4th Street, Tucson, AZ 85701",
    status: "Inactive",
    expiryDate: "Dec 15, 2025",
    created: "Jan 10, 2025",
    statusChanged: "Feb 20, 2025",
    lastActivity: "Mar 5, 2025",
  },
  {
    id: "2",
    deviceName: "Samsung Galaxy Tab",
    deviceId: "00000000-00000000-01234567-89ABCDEF",
    deviceCategory: "Tablet",
    tokenId: "1284654",
    type: "Vehicle",
    location: "2715 Ash Dr. San Jose, South Dakota 57117",
    status: "Discarded/Deleted",
    expiryDate: "Jan 5, 2026",
    created: "Mar 15, 2025",
    statusChanged: "",
    lastActivity: "",
  },
  {
    id: "3",
    deviceName: "Samsung Galaxy S25 Edge",
    deviceId: "01234567-89ABCDEF-01234567-89ABCDEF",
    deviceCategory: "Mobile Phone",
    tokenId: "1284654",
    type: "Gaming Device",
    location: "3891 Ranchview Dr. Richardson, TX 75080",
    status: "Deactivated",
    expiryDate: "Sep 20, 2025",
    created: "Feb 5, 2025",
    statusChanged: "Apr 10, 2025",
    lastActivity: "May 25, 2025",
  },
  {
    id: "4",
    deviceName: "Samsung Galaxy Z Flip6",
    deviceId: "00000000-00000000-00000000-89ABCDEF",
    deviceCategory: "Mobile Phone",
    tokenId: "1284654",
    type: "VR Headset",
    location: "4517 Washington Ave. Manchester, KY 40962",
    status: "Active",
    expiryDate: "Nov 30, 2025",
    created: "Apr 20, 2025",
    statusChanged: "",
    lastActivity: "",
  },
  {
    id: "5",
    deviceName: "Google Pixel 9 Pro",
    deviceId: "00000000-00000000-01234567-89ABCDEF",
    deviceCategory: "Mobile Phone",
    tokenId: "1284532",
    type: "Wirstband",
    location: "2464 Royal Ln. Mesa, New Jersey 08520",
    status: "Suspended",
    expiryDate: "Aug 10, 2025",
    created: "May 1, 2025",
    statusChanged: "Jun 15, 2025",
    lastActivity: "Jul 20, 2025",
  },
];

const richCellColumns: ColumnDef<DeviceInfo>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
            ? "indeterminate"
            : false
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
    accessorKey: "deviceName",
    header: "Device Info",
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        <div className="font-medium">{row.original.deviceName}</div>
        <div className="text-xs text-muted-foreground">
          {row.original.deviceId}
        </div>
        <div className="text-xs text-muted-foreground">
          {row.original.deviceCategory}
        </div>
      </div>
    ),
  },
  {
    accessorKey: "tokenId",
    header: "Token ID",
    cell: ({ row }) => <div>{row.getValue("tokenId")}</div>,
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => <div>{row.getValue("type")}</div>,
  },
  {
    accessorKey: "location",
    header: "Location",
    cell: ({ row }) => {
      const location = row.getValue("location") as string;
      const truncatedLocation = location.length > 30 ? location.slice(0, 30) + "..." : location;
      
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1 cursor-help">
                <svg
                  className="h-4 w-4 text-muted-foreground shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-sm truncate">{truncatedLocation}</span>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs">{location}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const statusStyles =
        {
          Active: "text-success-alt",
          Inactive: "text-muted-foreground",
          Deactivated: "text-destructive-alt",
          Suspended: "text-info-alt",
          "Discarded/Deleted": "text-destructive-alt",
        }[status] || "text-muted-foreground";

      return <span className={statusStyles}>{status}</span>;
    },
  },
  {
    accessorKey: "expiryDate",
    header: ({ column }) => (
      <div className="flex items-center gap-1">
        <span>TimeStamps</span>
        <button
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="ml-1"
          aria-label="Sort by timestamps"
        >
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
              d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
            />
          </svg>
        </button>
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex flex-col gap-0.5 text-sm">
        <div>
          <span className="font-medium">Expiry Date:</span>{" "}
          {row.original.expiryDate}
        </div>
        <div className="text-muted-foreground">
          Created: {row.original.created}
        </div>
        {row.original.statusChanged && (
          <div className="text-muted-foreground">
            Status Changed: {row.original.statusChanged}
          </div>
        )}
        {row.original.lastActivity && (
          <div className="text-muted-foreground">
            Last Activity: {row.original.lastActivity}
          </div>
        )}
      </div>
    ),
    enableSorting: true,
  },
  {
    id: "actions",
    header: "Action",
    cell: () => (
      <button className="p-1 hover:bg-muted rounded" aria-label="Refresh device">
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
      </button>
    ),
  },
];

const DataTableWithRichCellsDemo = () => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data: richCellData,
    columns: richCellColumns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      rowSelection,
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
                  className="border-b border-border"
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
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={richCellColumns.length}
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
        Rich cell content with multi-line layouts
      </p>
    </div>
  );
};

export const DataTableWithRichCells: Story = {
  render: () => <DataTableWithRichCellsDemo />,
 parameters: {
    docs: {
      description: {
        story:
          "Data table with rich cell content featuring labels, subtext, and supporting information. Demonstrates complex cell layouts with device information including primary label, device ID, category, timestamps, and status indicators.",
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

import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type DeviceInfo = {
  id: string;
  deviceName: string;
  deviceId: string;
  deviceCategory: string;
  tokenId: string;
  type: string;
  location: string;
  status: 'Active' | 'Inactive' | 'Deactivated' | 'Suspended' | 'Discarded/Deleted';
  expiryDate: string;
  created: string;
  statusChanged: string;
  lastActivity: string;
};

const data: DeviceInfo[] = [
  {
    id: '1',
    deviceName: 'iPhone 16 Pro Max',
    deviceId: '00000000-89ABCDEF-01234567-89ABCDEF',
    deviceCategory: 'Mobile Phone',
    tokenId: '1284654',
    type: 'Domestic Appliances',
    location: '78 East 4th Street, Tucson, AZ 85701',
    status: 'Inactive',
    expiryDate: 'Oct 25, 2025',
    created: 'Oct 25, 2025',
    statusChanged: 'Oct 25, 2025',
    lastActivity: 'Oct 25, 2025'
  },
  {
    id: '2',
    deviceName: 'Samsung Galaxy Tab',
    deviceId: '00000000-00000000-01234567-89ABCDEF',
    deviceCategory: 'Tablet',
    tokenId: '1284654',
    type: 'Vehicle',
    location: '2715 Ash Dr. San Jose, South Dakota 57117',
    status: 'Discarded/Deleted',
    expiryDate: 'Oct 25, 2025',
    created: 'Oct 25, 2025',
    statusChanged: '',
    lastActivity: ''
  }
];

const columns: ColumnDef<DeviceInfo>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
              ? 'indeterminate'
              : false
        }
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label='Select row'
      />
    ),
    enableSorting: false,
    enableHiding: false
  },
  {
    accessorKey: 'deviceName',
    header: 'Device Info',
    cell: ({ row }) => (
      <div className='flex flex-col gap-1'>
        <div className='font-medium'>{row.original.deviceName}</div>
        <div className='text-xs text-muted-foreground'>{row.original.deviceId}</div>
        <div className='text-xs text-muted-foreground'>{row.original.deviceCategory}</div>
      </div>
    )
  },
  {
    accessorKey: 'tokenId',
    header: 'Token ID',
    cell: ({ row }) => <div>{row.getValue('tokenId')}</div>
  },
  {
    accessorKey: 'type',
    header: 'Type',
    cell: ({ row }) => <div>{row.getValue('type')}</div>
  },
  {
    accessorKey: 'location',
    header: 'Location',
    cell: ({ row }) => {
      const location = row.getValue('location') as string;
      const truncatedLocation = location.length > 30 ? location.slice(0, 30) + '...' : location;
      
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className='flex items-center gap-1 cursor-help'>
                <svg className='h-4 w-4 text-muted-foreground shrink-0' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 11a3 3 0 11-6 0 3 3 0 016 0z' />
                </svg>
                <span className='text-sm truncate'>{truncatedLocation}</span>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className='max-w-xs'>{location}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      const statusStyles = {
        'Active': 'text-success-alt',
        'Inactive': 'text-muted-foreground',
        'Deactivated': 'text-destructive',
        'Suspended': 'text-purple-600',
        'Discarded/Deleted': 'text-destructive'
      }[status] || 'text-muted-foreground';
      
      return <span className={statusStyles}>{status}</span>;
    }
  },
  {
    accessorKey: 'expiryDate',
    header: ({ column }) => (
      <div className='flex items-center gap-1'>
        <span>TimeStamps</span>
        <button
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className='ml-1'
        >
          <svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4' />
          </svg>
        </button>
      </div>
    ),
    cell: ({ row }) => (
      <div className='flex flex-col gap-0.5 text-sm'>
        <div>
          <span className='font-medium'>Expiry Date:</span> {row.original.expiryDate}
        </div>
        <div className='text-muted-foreground'>
          Created: {row.original.created}
        </div>
        {row.original.statusChanged && (
          <div className='text-muted-foreground'>
            Status Changed: {row.original.statusChanged}
          </div>
        )}
        {row.original.lastActivity && (
          <div className='text-muted-foreground'>
            Last Activity: {row.original.lastActivity}
          </div>
        )}
      </div>
    )
  },
  {
    id: 'actions',
    header: 'Action',
    cell: () => (
      <button className='p-1 hover:bg-muted rounded'>
        <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
        </svg>
      </button>
    )
  }
];

export default function DataTableWithRichCellsDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      rowSelection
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
              table.getRowModel().rows.map(row => (
                <TableRow 
                  key={row.id} 
                  data-state={row.getIsSelected() && 'selected'}
                  className='border-b border-border'
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className="bg-background dark:bg-background text-xs">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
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
    </div>
  );
}`,
      },
    },
  },
}