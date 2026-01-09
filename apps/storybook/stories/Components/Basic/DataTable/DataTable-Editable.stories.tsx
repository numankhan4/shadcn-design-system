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
  VisibilityState,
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
import { Button } from '@c4/reactui'
import { Checkbox } from '@c4/reactui'
import { Input } from '@c4/reactui'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@c4/reactui'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ===== Editable Data Table =====

type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  status: "active" | "inactive" | "pending";
  progress: number;
};

const initialPersonData: Person[] = [
  {
    id: "1",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    status: "active",
    progress: 75,
  },
  {
    id: "2",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    status: "inactive",
    progress: 45,
  },
  {
    id: "3",
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.johnson@example.com",
    status: "active",
    progress: 90,
  },
  {
    id: "4",
    firstName: "Alice",
    lastName: "Brown",
    email: "alice.brown@example.com",
    status: "pending",
    progress: 60,
  },
  {
    id: "5",
    firstName: "Charlie",
    lastName: "Wilson",
    email: "charlie.wilson@example.com",
    status: "active",
    progress: 80,
  },
];

// Editable cell component for text inputs
const EditableTextCell = ({
  getValue,
  row: { index },
  column: { id },
  table,
}: {
  getValue: () => unknown;
  row: { index: number };
  column: { id: string };
  table: any;
}) => {
  const initialValue = getValue() as string;
  const [value, setValue] = React.useState(initialValue);

  const onBlur = () => {
    table.options.meta?.updateData(index, id, value);
  };

  React.useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <Input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={onBlur}
      className="focus-visible:ring-ring h-8 w-full border-0 bg-transparent p-1 focus-visible:ring-1"
      aria-label="editable-text-input"
    />
  );
};

// Editable cell component for select inputs
const EditableSelectCell = ({
  getValue,
  row: { index },
  column: { id },
  table,
}: {
  getValue: () => unknown;
  row: { index: number };
  column: { id: string };
  table: any;
}) => {
  const initialValue = getValue() as string;

  const handleValueChange = (newValue: string) => {
    table.options.meta?.updateData(index, id, newValue);
  };

  return (
    <Select value={initialValue} onValueChange={handleValueChange}>
      <SelectTrigger
        className="focus:ring-ring h-8 w-full border-0 bg-transparent p-1 focus:ring-1"
        aria-label={`select-status-${id}`}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="active">Active</SelectItem>
        <SelectItem value="inactive">Inactive</SelectItem>
        <SelectItem value="pending">Pending</SelectItem>
      </SelectContent>
    </Select>
  );
};

// Editable cell component for progress (0-100%)
const EditableProgressCell = ({
  getValue,
  row: { index },
  column: { id },
  table,
}: {
  getValue: () => unknown;
  row: { index: number };
  column: { id: string };
  table: any;
}) => {
  const initialValue = getValue() as number;
  const [value, setValue] = React.useState(initialValue.toString());

  const onBlur = () => {
    const numValue = parseFloat(value);
    const clampedValue = Math.max(
      0,
      Math.min(100, isNaN(numValue) ? initialValue : numValue)
    );

    table.options.meta?.updateData(index, id, clampedValue);
  };

  React.useEffect(() => {
    setValue(initialValue.toString());
  }, [initialValue]);

  return (
    <div className="flex items-center space-x-2">
      <Input
        type="number"
        min="0"
        max="100"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={onBlur}
        className="focus-visible:ring-ring h-8 w-20 border-0 bg-transparent p-1 focus-visible:ring-1"
        aria-label="editable-progress-input"
      />
      <span className="text-muted-foreground text-sm">%</span>
    </div>
  );
};

// Column definitions with editable cells
const editablePersonColumns: ColumnDef<Person>[] = [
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
    accessorKey: "firstName",
    header: "First Name",
    cell: EditableTextCell,
  },
  {
    accessorKey: "lastName",
    header: "Last Name",
    cell: EditableTextCell,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: EditableTextCell,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: EditableSelectCell,
  },
  {
    accessorKey: "progress",
    header: "Progress",
    cell: EditableProgressCell,
  },
];

const EditableDataTableDemo = () => {
  const [data, setData] = React.useState(() => [...initialPersonData]);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const refreshData = () => setData(() => [...initialPersonData]);

  const table = useReactTable({
    data,
    columns: editablePersonColumns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    meta: {
      updateData: (rowIndex, columnId, value) => {
        setData((old) =>
          old.map((row, index) => {
            if (index === rowIndex) {
              return {
                ...old[rowIndex]!,
                [columnId]: value,
              };
            }

            return row;
          })
        );
      },
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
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
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} colSpan={header.colSpan}>
                      {header.isPlaceholder ? null : (
                        <div>
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                        </div>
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
                    <TableCell key={cell.id}>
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
                  colSpan={editablePersonColumns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="text-muted-foreground flex items-center justify-between gap-2 text-sm max-md:flex-col">
        <div>{table.getRowModel().rows.length} rows total</div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={refreshData}>
            Refresh Data
          </Button>
        </div>
      </div>

      <p className="text-muted-foreground mt-4 text-center text-sm">
        Editable data table - Click on cells to edit values
      </p>
    </div>
  );
};

export const EditableDataTable: Story = {
  render: () => <EditableDataTableDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "Editable data table with inline editing capabilities. Click on cells to edit text fields, select status from dropdown, or adjust progress values. Features sortable columns, row selection, and a refresh button to reset data.",
      },
      source: {
        code: `'use client'

import { useEffect, useState } from 'react';
import type { ColumnDef, ColumnFiltersState, RowData, SortingState, VisibilityState, CellContext } from '@tanstack/react-table';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';

import { Button } from '@c4/reactui/components/ui/Button';
import { Checkbox } from '@c4/reactui/components/ui/checkbox';
import { Input } from '@c4/reactui/components/ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@c4/reactui/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui/components/ui/table';

// Extend TanStack Table's meta interface
declare module '@tanstack/react-table' {
  interface TableMeta<TData extends RowData> {
    updateData: (rowIndex: number, columnId: string, value: string | number) => void;
  }
}

type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  progress: number;
};

const initialData: Person[] = [
  { id: '1', firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', status: 'active', progress: 75 },
  { id: '2', firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', status: 'inactive', progress: 45 },
  { id: '3', firstName: 'Bob', lastName: 'Johnson', email: 'bob.johnson@example.com', status: 'active', progress: 90 },
  { id: '4', firstName: 'Alice', lastName: 'Brown', email: 'alice.brown@example.com', status: 'pending', progress: 60 },
  { id: '5', firstName: 'Charlie', lastName: 'Wilson', email: 'charlie.wilson@example.com', status: 'active', progress: 80 }
];

// Editable cell component for text inputs
const EditableTextCell = ({ getValue, row: { index }, column: { id }, table }: CellContext<Person, unknown>) => {
  const initialValue = getValue() as string;
  const [value, setValue] = useState(initialValue);

  const onBlur = () => {
    table.options.meta?.updateData(index, id, value);
  };

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <Input
      value={value}
      onChange={e => setValue(e.target.value)}
      onBlur={onBlur}
      className='focus-visible:ring-ring h-8 w-full border-0 bg-transparent p-1 focus-visible:ring-1'
      aria-label='editable-text-input'
    />
  );
};

// Editable cell component for select inputs
const EditableSelectCell = ({ getValue, row: { index }, column: { id }, table }: CellContext<Person, unknown>) => {
  const initialValue = getValue() as string;

  const handleValueChange = (newValue: string) => {
    table.options.meta?.updateData(index, id, newValue);
  };

  return (
    <Select value={initialValue} onValueChange={handleValueChange}>
      <SelectTrigger className='focus:ring-ring h-8 w-full border-0 bg-transparent p-1 focus:ring-1'>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value='active'>Active</SelectItem>
        <SelectItem value='inactive'>Inactive</SelectItem>
        <SelectItem value='pending'>Pending</SelectItem>
      </SelectContent>
    </Select>
  );
};

// Editable cell component for progress (0-100%)
const EditableProgressCell = ({ getValue, row: { index }, column: { id }, table }: CellContext<Person, unknown>) => {
  const initialValue = getValue() as number;
  const [value, setValue] = useState(initialValue.toString());

  const onBlur = () => {
    const numValue = parseFloat(value);
    const clampedValue = Math.max(0, Math.min(100, isNaN(numValue) ? initialValue : numValue));
    table.options.meta?.updateData(index, id, clampedValue);
  };

  useEffect(() => {
    setValue(initialValue.toString());
  }, [initialValue]);

  return (
    <div className='flex items-center space-x-2'>
      <Input
        type='number'
        min='0'
        max='100'
        value={value}
        onChange={e => setValue(e.target.value)}
        onBlur={onBlur}
        className='focus-visible:ring-ring h-8 w-20 border-0 bg-transparent p-1 focus-visible:ring-1'
        aria-label='editable-progress-input'
      />
      <span className='text-muted-foreground text-sm'>%</span>
    </div>
  );
};

const columns: ColumnDef<Person>[] = [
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
  { accessorKey: 'firstName', header: 'First Name', cell: EditableTextCell },
  { accessorKey: 'lastName', header: 'Last Name', cell: EditableTextCell },
  { accessorKey: 'email', header: 'Email', cell: EditableTextCell },
  { accessorKey: 'status', header: 'Status', cell: EditableSelectCell },
  { accessorKey: 'progress', header: 'Progress', cell: EditableProgressCell }
];

export default function EditableDataTableDemo() {
  const [data, setData] = useState(() => [...initialData]);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});

  const refreshData = () => setData(() => [...initialData]);

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    meta: {
      updateData: (rowIndex, columnId, value) => {
        setData(old =>
          old.map((row, index) => {
            if (index === rowIndex) {
              return { ...old[rowIndex]!, [columnId]: value };
            }
            return row;
          })
        );
      }
    },
    state: { sorting, columnFilters, columnVisibility, rowSelection }
  });

  return (
    <div className='w-full space-y-4'>
      <div className='rounded-md border overflow-hidden'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder ? null : (
                      <div>{flexRender(header.column.columnDef.header, header.getContext())}</div>
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'} className="border-b border-border">
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
      <div className='text-muted-foreground flex items-center justify-between gap-2 text-sm max-md:flex-col'>
        <div>{table.getRowModel().rows.length} rows total</div>
        <Button variant='outline' size='sm' onClick={refreshData}>
          Refresh Data
        </Button>
      </div>
    </div>
  );
}`,
      },
    },
  },
};
