import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ColumnDef,
  Column,
  RowData,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  PaginationState,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
  getExpandedRowModel,
} from "@tanstack/react-table";
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { restrictToHorizontalAxis } from "@dnd-kit/modifiers";
import { arrayMove, horizontalListSortingStrategy, SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Checkbox } from "../../../components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { SearchIcon,Rows2Icon, Rows3Icon, Rows4Icon, ChevronUpIcon, ChevronDownIcon, ArrowLeftFromLineIcon, ArrowRightFromLineIcon, EllipsisIcon, PinOffIcon, GripVerticalIcon, ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon, DownloadIcon, FileTextIcon, FileSpreadsheetIcon } from "@c4/shad-icons";
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator
} from "../../../components/ui/dropdown-menu";
import { Pagination, PaginationContent, PaginationItem, PaginationEllipsis } from "../../../components/ui/pagination";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
import { Badge } from "../../../components/ui/badge";
import { Label } from "../../../components/ui/label";

// Extend TanStack Table types for column meta and table meta
declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface TableMeta<TData extends RowData> {
    updateData?: (rowIndex: number, columnId: string, value: string | number) => void;
  }
}

// Utility function for classnames (cn)
function cn(...classes: Array<string | undefined | null | false | Record<string, boolean>>) {
  return classes
    .map(cls => {
      if (typeof cls === "string") return cls;
      if (typeof cls === "object" && cls !== null) {
        return Object.entries(cls)
          .filter(([_, value]) => Boolean(value))
          .map(([key]) => key)
          .join(" ");
      }
      return "";
    })
    .filter(Boolean)
    .join(" ");
}

export type Payment = {
  id: string;
  name: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

const data: Payment[] = [
  { id: "1", name: "Shang Chain", amount: 699, status: "success", email: "shang07@yahoo.com" },
  { id: "2", name: "Kevin Lincoln", amount: 242, status: "success", email: "kevinli09@gmail.com" },
  { id: "3", name: "Milton Rose", amount: 655, status: "processing", email: "rose96@gmail.com" },
  { id: "4", name: "Silas Ryan", amount: 874, status: "success", email: "silas22@gmail.com" },
  { id: "5", name: "Ben Tenison", amount: 541, status: "failed", email: "bent@hotmail.com" },
];

const columns: ColumnDef<Payment>[] = [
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
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected() ? true : row.getIsSomeSelected() ? "indeterminate" : false}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
];

function DataTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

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
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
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
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
      <p className="text-muted-foreground mt-4 text-center text-sm">Default data table</p>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Basic/DataTable",
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: "Data table examples from shadcn/ui documentation with various features like sorting, filtering, column visibility, and density controls."
      }
    }
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <DataTableDemo />,
  parameters: {
    docs: {
      description: {
        story: "Default data table example with sorting, filtering, pagination, column visibility, and row selection."
      },
      source: {
        code: `'use client'

import * as React from "react";
import type { ColumnDef, SortingState, ColumnFiltersState, VisibilityState } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Payment = {
  id: string;
  name: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

const data: Payment[] = [
  { id: "1", name: "Shang Chain", amount: 699, status: "success", email: "shang07@yahoo.com" },
  { id: "2", name: "Kevin Lincoln", amount: 242, status: "success", email: "kevinli09@gmail.com" },
  { id: "3", name: "Milton Rose", amount: 655, status: "processing", email: "rose96@gmail.com" },
  { id: "4", name: "Silas Ryan", amount: 874, status: "success", email: "silas22@gmail.com" },
  { id: "5", name: "Ben Tenison", amount: 541, status: "failed", email: "bent@hotmail.com" }
];

const columns: ColumnDef<Payment>[] = [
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
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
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

export default function DataTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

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
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection
    }
  });

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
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
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
}`
      }
    }
  }
};

export const Density: Story = {
  render: () => {
    const [density, setDensity] = React.useState<string>();
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});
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
      state: {
        sorting,
        columnFilters,
        columnVisibility,
        rowSelection,
      },
    });
    return (
      <div className="w-full">
        <div className="py-4">
          <Select value={density} onValueChange={setDensity}>
            <SelectTrigger className="w-full max-w-3xs" aria-label="Density select">
              <SelectValue placeholder="Density" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Density</SelectLabel>
                <SelectItem value="compact">
                  <div className="flex items-center gap-2">
                    <Rows4Icon className="h-4 w-4" />
                    Compact
                  </div>
                </SelectItem>
                <SelectItem value="standard">
                  <div className="flex items-center gap-2">
                    <Rows3Icon className="h-4 w-4" />
                    Standard
                  </div>
                </SelectItem>
                <SelectItem value="flexible">
                  <div className="flex items-center gap-2">
                    <Rows2Icon className="h-4 w-4" />
                    Flexible
                  </div>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="rounded-md border">
          <Table
            className={cn({
              "[&_td]:py-px [&_th]:py-px": density === "compact",
              "[&_td]:py-1 [&_th]:py-1": density === "standard",
              "[&_td]:py-2 [&_th]:py-1": density === "flexible",
            })}
          >
            <TableHeader>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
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
                      <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
        <p className="text-muted-foreground mt-4 text-center text-sm">
          Density data table{' '}
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Density data table example with compact, standard, and flexible row heights."
      },
      source: {
        code: `'use client'

import { useState } from "react";
import { Rows2Icon, Rows3Icon, Rows4Icon } from "@c4/shad-icons";
import type { ColumnDef, SortingState, ColumnFiltersState, VisibilityState } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";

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
    enableHiding: false
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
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

export default function DensityDemo() {
  const [density, setDensity] = useState<string>();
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
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection
    }
  });

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Select value={density} onValueChange={setDensity}>
          <SelectTrigger className="ml-auto w-[180px]">
            <SelectValue placeholder="Select density" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Density</SelectLabel>
              <SelectItem value="compact">
                <div className="flex items-center gap-2">
                  <Rows2Icon className="h-4 w-4" />
                  Compact
                </div>
              </SelectItem>
              <SelectItem value="standard">
                <div className="flex items-center gap-2">
                  <Rows3Icon className="h-4 w-4" />
                  Standard
                </div>
              </SelectItem>
              <SelectItem value="flexible">
                <div className="flex items-center gap-2">
                  <Rows4Icon className="h-4 w-4" />
                  Flexible
                </div>
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-md border">
        <Table
          className={
            density === "compact"
              ? "[&_td]:py-1.5 [&_th]:py-1.5"
              : density === "flexible"
                ? "[&_td]:py-4 [&_th]:py-4"
                : ""
          }
        >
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
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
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
  );
}`
      }
    }
  }
};

export const ColumnVisibility: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});
    const [search, setSearch] = React.useState("");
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
      state: {
        sorting,
        columnFilters,
        columnVisibility,
        rowSelection,
      },
    });
    const columnList = table.getAllLeafColumns().filter(col => col.id !== "select");
    const filteredColumns = search
      ? columnList.filter(col => col.id.toLowerCase().includes(search.toLowerCase()))
      : columnList;
    return (
      <div className="w-full">
        <div className="flex items-center gap-2 py-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">Columns</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <div className="px-2 py-2">
                <Input
                  placeholder="Search columns..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="mb-2"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full mb-2"
                  onClick={() => {
                    setColumnVisibility({});
                  }}
                >
                  Reset
                </Button>
                <div className="max-h-40 overflow-y-auto">
                  {filteredColumns.map(col => (
                    <div key={col.id} className="flex items-center gap-2 py-1">
                      <Checkbox
                        checked={table.getColumn(col.id)?.getIsVisible()}
                        onCheckedChange={value => table.getColumn(col.id)?.toggleVisibility(!!value)}
                        aria-label={`Toggle ${col.id} column`}
                      />
                      <span className="capitalize text-sm">{col.id}</span>
                    </div>
                  ))}
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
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
                      <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
        <p className="text-muted-foreground mt-4 text-center text-sm">
          Column visibility data table{' '}
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Column visibility data table example with dropdown to show/hide columns, search, and reset."
      },
      source: {
        code: `'use client'

import * as React from "react";
import {
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Rows2Icon, Rows3Icon, Rows4Icon } from "@c4/shad-icons";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SearchIcon } from "@c4/shad-icons";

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
  { id: "bhqecj4p", amount: 721, status: "failed", email: "carmella@hotmail.com" },
];

const columns: ColumnDef<Payment>[] = [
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
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
];

export default function ColumnVisibilityDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [search, setSearch] = React.useState("");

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
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  const allColumns = table.getAllColumns().filter((column) => column.getCanHide());
  const filteredColumns = allColumns.filter((column) =>
    column.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              <Rows3Icon className="mr-2 h-4 w-4" />
              Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px]">
            <div className="p-2">
              <div className="relative">
                <SearchIcon className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search columns..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-9"
                />
              </div>
            </div>
            <div className="max-h-[300px] overflow-y-auto">
              {filteredColumns.map((column) => (
                <DropdownMenuItem
                  key={column.id}
                  className="capitalize cursor-pointer"
                  onClick={() => column.toggleVisibility(!column.getIsVisible())}
                >
                  <Checkbox
                    checked={column.getIsVisible()}
                    className="mr-2"
                    aria-label={\`Toggle \${column.id}\`}
                  />
                  {column.id}
                </DropdownMenuItem>
              ))}
            </div>
            <div className="border-t p-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={() => table.resetColumnVisibility()}
              >
                Reset
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="rounded-md border">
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
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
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
  );
}`
      }
    }
  }
};

// Filter component for ColumnFilter story
function ColumnFilterComponent({ column }: { column: Column<any, unknown> }) {
  const id = React.useId();
  const columnFilterValue = column.getFilterValue();
  const { filterVariant } = column.columnDef.meta ?? {};
  const columnHeader = typeof column.columnDef.header === "string" ? column.columnDef.header : "";
  
  const sortedUniqueValues = React.useMemo(() => {
    if (filterVariant === 'range') return [];

    const values = Array.from(column.getFacetedUniqueValues().keys());

    const flattenedValues = values.reduce((acc: string[], curr) => {
      if (Array.isArray(curr)) {
        return [...acc, ...curr];
      }

      return [...acc, curr];
    }, []);

    return Array.from(new Set(flattenedValues)).sort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [column.getFacetedUniqueValues(), filterVariant]);
  
  if (filterVariant === "range") {
    return (
      <div className="*:not-first:mt-2">
        <Label>{columnHeader}</Label>
        <div className="flex">
          <Input
            id={`${id}-range-1`}
            className="flex-1 rounded-r-none [-moz-appearance:_textfield] focus:z-10 [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
            value={(columnFilterValue as [number, number])?.[0] ?? ""}
            onChange={e => column.setFilterValue((old: [number, number]) => [e.target.value ? Number(e.target.value) : undefined, old?.[1]])}
            placeholder="Min"
            type="number"
            aria-label={`${columnHeader} min`}
          />
          <Input
            id={`${id}-range-2`}
            className="-ms-px flex-1 rounded-l-none [-moz-appearance:_textfield] focus:z-10 [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
            value={(columnFilterValue as [number, number])?.[1] ?? ""}
            onChange={e => column.setFilterValue((old: [number, number]) => [old?.[0], e.target.value ? Number(e.target.value) : undefined])}
            placeholder="Max"
            type="number"
            aria-label={`${columnHeader} max`}
          />
        </div>
      </div>
    );
  }
  
  if (filterVariant === "select") {
    return (
      <div className="*:not-first:mt-2">
        <Label htmlFor={`${id}-select`}>{columnHeader}</Label>
        <Select
          value={columnFilterValue?.toString() ?? "all"}
          onValueChange={value => column.setFilterValue(value === "all" ? undefined : value)}
        >
          <SelectTrigger id={`${id}-select`} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {sortedUniqueValues.map(value => (
              <SelectItem key={String(value)} value={String(value)}>
                {String(value)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }
  
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={`${id}-input`}>{columnHeader}</Label>
      <div className="relative">
        <Input
          id={`${id}-input`}
          className="peer pl-9"
          value={(columnFilterValue ?? "") as string}
          onChange={e => column.setFilterValue(e.target.value)}
          placeholder={`Search ${columnHeader.toLowerCase()}`}
          type="text"
        />
        <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
          <SearchIcon size={16} />
        </div>
      </div>
    </div>
  );
}

// Data and columns for ColumnFilter story - defined outside to prevent re-creation
type ColumnFilterItem = {
  id: string;
  product: string;
  productImage: string;
  fallback: string;
  price: number;
  availability: "In Stock" | "Out of Stock" | "Limited";
  rating: number;
};

const columnFilterItems: ColumnFilterItem[] = [
  { id: "1", product: "Black Chair", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-1.png", fallback: "BC", price: 159, availability: "In Stock", rating: 3.9 },
  { id: "2", product: "Nike Jordan", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-2.png", fallback: "NJ", price: 599, availability: "Limited", rating: 4.4 },
  { id: "3", product: "OnePlus 7 Pro", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-3.png", fallback: "O7P", price: 1299, availability: "Out of Stock", rating: 3.5 },
  { id: "4", product: "Nintendo Switch", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-4.png", fallback: "NS", price: 499, availability: "In Stock", rating: 4.9 },
  { id: "5", product: "Apple magic mouse", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-5.png", fallback: "AMM", price: 970, availability: "Limited", rating: 4.1 },
  { id: "6", product: "Apple watch", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-6.png", fallback: "AW", price: 1500, availability: "Limited", rating: 3.1 },
  { id: "7", product: "Casio G-Shock", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-8.png", fallback: "CGS", price: 194, availability: "Out of Stock", rating: 1.5 },
  { id: "8", product: "RayBan Sunglasses", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-10.png", fallback: "RBS", price: 199, availability: "Out of Stock", rating: 2.4 }
];

const columnFilterColumns: ColumnDef<ColumnFilterItem>[] = [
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
            onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={value => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        header: "Product",
        accessorKey: "product",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Avatar className="rounded-sm">
              <AvatarImage src={row.original.productImage} alt={row.original.fallback} />
              <AvatarFallback className="text-xs">{row.original.fallback}</AvatarFallback>
            </Avatar>
            <div className="font-medium">{row.getValue("product")}</div>
          </div>
        ),
        meta: { filterVariant: "text" },
      },
      {
        header: "Price",
        accessorKey: "price",
        cell: ({ row }) => <div>${row.getValue("price")}</div>,
        enableSorting: false,
        meta: { filterVariant: "range" },
      },
      {
        header: "Availability",
        accessorKey: "availability",
        cell: ({ row }) => {
          const availability = row.getValue("availability") as string;
          const styles = {
            "In Stock": "bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5",
            "Out of Stock": "bg-destructive/10 [a&]:hover:bg-destructive/5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive",
            Limited: "bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:focus-visible:ring-amber-400/40 [a&]:hover:bg-amber-600/5 dark:[a&]:hover:bg-amber-400/5"
          }[availability];
          return (
            <Badge className={cn("rounded-full border-none focus-visible:outline-none", styles)}>
              {row.getValue("availability")}
            </Badge>
          );
        },
        enableSorting: false,
        meta: { filterVariant: "select" },
      },
      {
        header: "Rating",
        accessorKey: "rating",
        cell: ({ row }) => <div>{row.getValue("rating")}</div>,
        meta: { filterVariant: "range" },
      },
];

function ColumnFilterDemo() {
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [sorting, setSorting] = React.useState<SortingState>([{ id: "price", desc: false }]);
    const table = useReactTable({
      data: columnFilterItems,
      columns: columnFilterColumns,
      state: { sorting, columnFilters },
      onColumnFiltersChange: setColumnFilters,
      getCoreRowModel: getCoreRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFacetedRowModel: getFacetedRowModel(),
      getFacetedUniqueValues: getFacetedUniqueValues(),
      getFacetedMinMaxValues: getFacetedMinMaxValues(),
      onSortingChange: setSorting,
      enableSortingRemoval: false,
    });
    return (
      <div className="w-full">
        <div className="rounded-md border">
          <div className="flex flex-wrap gap-3 px-2 py-6">
            <div className="w-44">
              <ColumnFilterComponent column={table.getColumn("product")!} />
            </div>
            <div className="w-36">
              <ColumnFilterComponent column={table.getColumn("price")!} />
            </div>
            <div className="w-44">
              <ColumnFilterComponent column={table.getColumn("availability")!} />
            </div>
            <div className="w-36">
              <ColumnFilterComponent column={table.getColumn("rating")!} />
            </div>
          </div>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id} className="bg-muted/50">
                  {headerGroup.headers.map(header => (
                    <TableHead key={header.id} className="relative h-10 border-t select-none">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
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
                      <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
        <p className="text-muted-foreground mt-4 text-center text-sm">Data table with column filter</p>
      </div>
    );
}

export const ColumnFilter: Story = {
  render: () => <ColumnFilterDemo />,
  parameters: {
    docs: {
      description: {
        story: "Data table with column filter example (text, range, select) as in shadcn/ui."
      },
      source: {
        code: `'use client'

import * as React from "react";
import {
  ColumnDef,
  Column,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues
} from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/Input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SearchIcon } from "@c4/shad-icons";

// Extend TanStack Table types for column meta
declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
  }
}

type Product = {
  id: string;
  product: string;
  productImage: string;
  fallback: string;
  price: number;
  availability: "In Stock" | "Out of Stock" | "Limited";
  rating: number;
};

const data: Product[] = [
  { id: "1", product: "Black Chair", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-1.png", fallback: "BC", price: 159, availability: "In Stock", rating: 3.9 },
  { id: "2", product: "Nike Jordan", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-2.png", fallback: "NJ", price: 599, availability: "Limited", rating: 4.4 },
  { id: "3", product: "Apple MacBook Pro", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-3.png", fallback: "AM", price: 2299, availability: "In Stock", rating: 4.8 },
  { id: "4", product: "Sony WH-1000XM4", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-4.png", fallback: "SW", price: 349, availability: "Out of Stock", rating: 4.6 },
  { id: "5", product: "Samsung Galaxy S21", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-5.png", fallback: "SG", price: 799, availability: "In Stock", rating: 4.3 },
  { id: "6", product: "Dell XPS 13", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-6.png", fallback: "DX", price: 1199, availability: "Limited", rating: 4.5 },
  { id: "7", product: "LG UltraWide Monitor", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-7.png", fallback: "LU", price: 599, availability: "In Stock", rating: 4.2 },
  { id: "8", product: "Logitech MX Master 3", productImage: "https://cdn.shadcnstudio.com/ss-assets/products/product-8.png", fallback: "LM", price: 99, availability: "In Stock", rating: 4.7 }
];

// Filter component for each column
function ColumnFilterComponent({ column }: { column: Column<any, unknown> }) {
  const id = React.useId();
  const columnFilterValue = column.getFilterValue();
  const { filterVariant } = column.columnDef.meta ?? {};
  const columnHeader = typeof column.columnDef.header === "string" ? column.columnDef.header : "";
  
  const sortedUniqueValues = React.useMemo(() => {
    if (filterVariant === 'range') return [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const values = Array.from(column.getFacetedUniqueValues().keys());
    const flattenedValues = values.reduce((acc: string[], curr) => {
      if (Array.isArray(curr)) {
        return [...acc, ...curr];
      }
      return [...acc, curr];
    }, []);
    return flattenedValues.slice(0, 5000).sort();
  }, [column.getFacetedUniqueValues(), filterVariant]);

  if (filterVariant === 'range') {
    return (
      <div className="flex space-x-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor={\`\${id}-min\`} className="text-xs font-medium">Min</Label>
          <Input
            id={\`\${id}-min\`}
            type="number"
            value={((columnFilterValue as [number, number])?.[0] ?? "") as string}
            onChange={e => column.setFilterValue((old: [number, number]) => [e.target.value, old?.[1]])}
            placeholder="Min"
            className="h-9 w-24"
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor={\`\${id}-max\`} className="text-xs font-medium">Max</Label>
          <Input
            id={\`\${id}-max\`}
            type="number"
            value={((columnFilterValue as [number, number])?.[1] ?? "") as string}
            onChange={e => column.setFilterValue((old: [number, number]) => [old?.[0], e.target.value])}
            placeholder="Max"
            className="h-9 w-24"
          />
        </div>
      </div>
    );
  }

  if (filterVariant === 'select') {
    return (
      <Select value={(columnFilterValue ?? "") as string} onValueChange={value => column.setFilterValue(value)}>
        <SelectTrigger className="h-9">
          <SelectValue placeholder={\`Select \${columnHeader.toLowerCase()}\`} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value=" ">All</SelectItem>
          {sortedUniqueValues.map(value => (
            <SelectItem key={value} value={value}>
              {value} ({column.getFacetedUniqueValues().get(value)})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={\`\${id}-input\`} className="text-xs font-medium">{columnHeader}</Label>
      <div className="relative">
        <Input
          id={\`\${id}-input\`}
          className="peer pl-9"
          value={(columnFilterValue ?? "") as string}
          onChange={e => column.setFilterValue(e.target.value)}
          placeholder={\`Search \${columnHeader.toLowerCase()}\`}
          type="text"
        />
        <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
          <SearchIcon size={16} />
        </div>
      </div>
    </div>
  );
}

const columns: ColumnDef<Product>[] = [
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
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false
  },
  {
    accessorKey: "product",
    header: "Product",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Avatar className="h-9 w-9">
          <AvatarImage src={row.original.productImage} alt={row.getValue("product")} />
          <AvatarFallback>{row.original.fallback}</AvatarFallback>
        </Avatar>
        <div className="font-medium">{row.getValue("product")}</div>
      </div>
    ),
    meta: { filterVariant: "text" }
  },
  {
    accessorKey: "price",
    header: () => <div className="text-right">Price</div>,
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
      return <div className="text-right font-medium">{formatted}</div>;
    },
    meta: { filterVariant: "range" }
  },
  {
    accessorKey: "availability",
    header: "Availability",
    cell: ({ row }) => <div>{row.getValue("availability")}</div>,
    meta: { filterVariant: "select" }
  },
  {
    accessorKey: "rating",
    header: () => <div className="text-right">Rating</div>,
    cell: ({ row }) => <div className="text-right">{row.getValue("rating")}</div>,
    meta: { filterVariant: "range" }
  }
];

export default function ColumnFilterDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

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
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    state: { sorting, columnFilters, columnVisibility, rowSelection }
  });

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap gap-4">
        {table.getAllColumns()
          .filter(column => column.getCanFilter() && column.columnDef.meta?.filterVariant)
          .map(column => (
            <div key={column.id}>
              <ColumnFilterComponent column={column} />
            </div>
          ))}
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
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
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
}`
      }
    }
  }
};

export const SortableColumns: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});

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
      state: {
        sorting,
        columnFilters,
        columnVisibility,
        rowSelection,
      },
    });

    return (
      <div className="w-full">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map(header => {
                    return (
                      <TableHead
                        key={header.id}
                        aria-sort={
                          header.column.getIsSorted() === "asc"
                            ? "ascending"
                            : header.column.getIsSorted() === "desc"
                            ? "descending"
                            : "none"
                        }
                      >
                        {header.isPlaceholder ? null : (
                          <div
                            className={cn(
                              header.column.getCanSort() &&
                                "flex h-full cursor-pointer items-center justify-between gap-2 select-none"
                            )}
                            onClick={header.column.getToggleSortingHandler()}
                            onKeyDown={e => {
                              if (header.column.getCanSort() && (e.key === "Enter" || e.key === " ")) {
                                e.preventDefault();
                                header.column.getToggleSortingHandler()?.(e);
                              }
                            }}
                            tabIndex={header.column.getCanSort() ? 0 : undefined}
                          >
                            <span className="truncate">
                              {flexRender(header.column.columnDef.header, header.getContext())}
                            </span>
                            {{
                              asc: <ChevronUpIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />,
                              desc: <ChevronDownIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />
                            }[header.column.getIsSorted() as string] ?? null}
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
                table.getRowModel().rows.map(row => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
                    {row.getVisibleCells().map(cell => (
                      <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
        <p className="text-muted-foreground mt-4 text-center text-sm">Data table with sortable column</p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Data table with sortable columns - click on column headers to sort ascending/descending."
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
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
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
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
}`
      }
    }
  }
};

// Data and columns for ResizableColumns story
const resizableData: Array<Payment & { dueDate: string }> = [
  { id: "1", name: "Shang Chain", amount: 699, status: "success", email: "shang07@yahoo.com", dueDate: "2023-10-01" },
  { id: "2", name: "Kevin Lincoln", amount: 242, status: "success", email: "kevinli09@gmail.com", dueDate: "2023-10-01" },
  { id: "3", name: "Milton Rose", amount: 655, status: "processing", email: "rose96@gmail.com", dueDate: "2023-10-01" },
  { id: "4", name: "Silas Ryan", amount: 874, status: "success", email: "silas22@gmail.com", dueDate: "2023-10-01" },
  { id: "5", name: "Ben Tenison", amount: 541, status: "failed", email: "bent@hotmail.com", dueDate: "2023-10-01" },
];

const resizableColumns: ColumnDef<Payment & { dueDate: string }>[] = [
  {
    accessorKey: "name",
    header: () => <div className="truncate">Name</div>,
    cell: ({ row }) => <div className="truncate font-medium">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "status",
    header: () => <div className="truncate">Status</div>,
    cell: ({ row }) => <div className="truncate capitalize">{row.getValue("status")}</div>,
  },
  {
    accessorKey: "email",
    header: () => <div className="truncate">Email</div>,
    cell: ({ row }) => <div className="truncate lowercase">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "amount",
    header: () => <div className="truncate">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
      return <div className="font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "dueDate",
    header: () => <div className="truncate">Due Date</div>,
    cell: ({ row }) => <div className="truncate lowercase">{row.getValue("dueDate")}</div>,
  },
];

function ResizableColumnsDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data: resizableData,
    columns: resizableColumns,
    columnResizeMode: "onChange",
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      rowSelection,
    },
  });

  return (
    <div className="max-w-3xl max-md:max-w-full">
      <div className="rounded-md border">
        <Table
          className="table-fixed"
          style={{
            width: table.getCenterTotalSize(),
          }}
        >
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead
                      key={header.id}
                      className="group/head relative h-10 select-none last:[&>.cursor-col-resize]:opacity-0"
                      colSpan={header.colSpan}
                      style={{
                        width: header.getSize(),
                      }}
                    >
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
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
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className="truncate">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={resizableColumns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="text-muted-foreground mt-4 text-center text-sm">Data table with resizable columns</p>
    </div>
  );
}

export const ResizableColumns: Story = {
  render: () => <ResizableColumnsDemo />,
  parameters: {
    docs: {
      description: {
        story: "Data table with resizable columns - drag the column borders to resize, double-click to reset."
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
      <div className="rounded-md border">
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
}`
      }
    }
  }
};

// Data and columns for PinnableColumns story
type PinnableProduct = {
  productId: number;
  productName: string;
  category: string;
  stockQuantity: number;
  price: number;
  supplier: string;
  discontinued: "no" | "yes";
};

const pinnableProductData: PinnableProduct[] = [
  { productId: 1, productName: "Apple iPhone 14", category: "Smartphones", stockQuantity: 4550, price: 1500, supplier: "Dixon Electronics", discontinued: "no" },
  { productId: 2, productName: "Metal frame table", category: "Furniture", stockQuantity: 150, price: 540, supplier: "Milton Furniture", discontinued: "no" },
  { productId: 3, productName: "Xiaomi A series", category: "electronics", stockQuantity: 1500, price: 2200, supplier: "Xiaomi Electronics", discontinued: "yes" },
  { productId: 4, productName: "RC Monster Truck", category: "Toys", stockQuantity: 10500, price: 250, supplier: "Lego Toys", discontinued: "no" },
  { productId: 5, productName: "Glass Water Bottle", category: "Kitchenware", stockQuantity: 5503, price: 69, supplier: "Kitchen Essentials", discontinued: "no" },
  { productId: 6, productName: "BenQ Monitor 24", category: "Electronics", stockQuantity: 600, price: 1000, supplier: "BenQ Electronics", discontinued: "yes" },
];

const getPinningStyles = (column: any): React.CSSProperties => {
  const isPinned = column.getIsPinned();
  return {
    left: isPinned === "left" ? `${column.getStart("left")}px` : undefined,
    right: isPinned === "right" ? `${column.getAfter("right")}px` : undefined,
    position: isPinned ? "sticky" : "relative",
    zIndex: isPinned ? 1 : 0,
  };
};

const pinnableProductColumns: ColumnDef<PinnableProduct>[] = [
  {
    header: "Product Name",
    accessorKey: "productName",
    cell: ({ row }) => <div className="font-medium">{row.getValue("productName")}</div>,
  },
  {
    header: "Category",
    accessorKey: "category",
    cell: ({ row }) => <div>{row.getValue("category")}</div>,
  },
  {
    header: "Stock Quantity",
    accessorKey: "stockQuantity",
    cell: ({ row }) => <div>{row.getValue("stockQuantity")}</div>,
  },
  {
    header: "Price",
    accessorKey: "price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
      return <div>{formatted}</div>;
    },
  },
  {
    header: "Supplier",
    accessorKey: "supplier",
    cell: ({ row }) => <div>{row.getValue("supplier")}</div>,
  },
  {
    header: "Discontinued",
    accessorKey: "discontinued",
    cell: ({ row }) => <div className="capitalize">{row.getValue("discontinued")}</div>,
  },
];

function PinnableColumnsDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable({
    data: pinnableProductData,
    columns: pinnableProductColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
    enableSortingRemoval: false,
  });

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table className="[&_td]:border-border [&_th]:border-border border-separate border-spacing-0 [&_tfoot_td]:border-t [&_th]:border-b [&_tr]:border-none [&_tr:not(:last-child)_td]:border-b">
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  const { column } = header;
                  const isPinned = column.getIsPinned();
                  const isLastLeftPinned = isPinned === "left" && column.getIsLastColumn("left");
                  const isFirstRightPinned = isPinned === "right" && column.getIsFirstColumn("right");

                  return (
                    <TableHead
                      key={header.id}
                      className="data-pinned:bg-muted/90 relative h-10 truncate data-pinned:backdrop-blur-xs [&:not([data-pinned]):has(+[data-pinned])_div.cursor-col-resize:last-child]:opacity-0 [&[data-last-col=left]_div.cursor-col-resize:last-child]:opacity-0 [&[data-pinned=right]:last-child_div.cursor-col-resize:last-child]:opacity-0"
                      colSpan={header.colSpan}
                      style={{ ...getPinningStyles(column) }}
                      data-pinned={isPinned || undefined}
                      data-last-col={isLastLeftPinned ? "left" : isFirstRightPinned ? "right" : undefined}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate">
                          {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                        </span>

                        {!header.isPlaceholder &&
                          header.column.getCanPin() &&
                          (header.column.getIsPinned() ? (
                            <Button
                              size="icon"
                              variant="ghost"
                              className="-mr-1 size-7 shadow-none"
                              onClick={() => header.column.pin(false)}
                              aria-label={`Unpin ${header.column.columnDef.header as string} column`}
                              title={`Unpin ${header.column.columnDef.header as string} column`}
                            >
                              <PinOffIcon className="opacity-60" size={16} aria-hidden="true" />
                            </Button>
                          ) : (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="-mr-1 size-7 shadow-none"
                                  aria-label={`Pin options for ${header.column.columnDef.header as string} column`}
                                  title={`Pin options for ${header.column.columnDef.header as string} column`}
                                >
                                  <EllipsisIcon className="opacity-60" size={16} aria-hidden="true" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => header.column.pin("left")}>
                                  <ArrowLeftFromLineIcon size={16} className="opacity-60" aria-hidden="true" />
                                  Stick to left
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => header.column.pin("right")}>
                                  <ArrowRightFromLineIcon size={16} className="opacity-60" aria-hidden="true" />
                                  Stick to right
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          ))}
                      </div>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
                  {row.getVisibleCells().map(cell => {
                    const { column } = cell;
                    const isPinned = column.getIsPinned();
                    const isLastLeftPinned = isPinned === "left" && column.getIsLastColumn("left");
                    const isFirstRightPinned = isPinned === "right" && column.getIsFirstColumn("right");

                    return (
                      <TableCell
                        key={cell.id}
                        className="data-pinned:bg-background/90 truncate data-pinned:backdrop-blur-xs"
                        style={{ ...getPinningStyles(column) }}
                        data-pinned={isPinned || undefined}
                        data-last-col={isLastLeftPinned ? "left" : isFirstRightPinned ? "right" : undefined}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={pinnableProductColumns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="text-muted-foreground mt-4 text-center text-sm">Data table with pinnable columns</p>
    </div>
  );
}

export const PinnableColumns: Story = {
  render: () => <PinnableColumnsDemo />,
  parameters: {
    docs: {
      description: {
        story: `Data table with pinnable columns - click the menu icon to pin columns to left or right, click unpin icon to release.

**Key Features:**
- Pin columns to left or right
- Sticky positioning with backdrop blur
- Unpin functionality
- Visual indicators for pinned state`
      },
      source: {
        code: `'use client'

import * as React from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { PinOffIcon, EllipsisIcon, ArrowLeftFromLineIcon, ArrowRightFromLineIcon } from "@c4/shad-icons";

type PinnableProduct = {
  productId: number;
  productName: string;
  category: string;
  stockQuantity: number;
  price: number;
  supplier: string;
  discontinued: "no" | "yes";
};

const pinnableProductData: PinnableProduct[] = [
  { productId: 1, productName: "Apple iPhone 14", category: "Smartphones", stockQuantity: 4550, price: 1500, supplier: "Dixon Electronics", discontinued: "no" },
  { productId: 2, productName: "Metal frame table", category: "Furniture", stockQuantity: 150, price: 540, supplier: "Milton Furniture", discontinued: "no" },
  { productId: 3, productName: "Xiaomi A series", category: "electronics", stockQuantity: 1500, price: 2200, supplier: "Xiaomi Electronics", discontinued: "yes" },
  { productId: 4, productName: "RC Monster Truck", category: "Toys", stockQuantity: 10500, price: 250, supplier: "Lego Toys", discontinued: "no" },
  { productId: 5, productName: "Glass Water Bottle", category: "Kitchenware", stockQuantity: 5503, price: 69, supplier: "Kitchen Essentials", discontinued: "no" },
  { productId: 6, productName: "BenQ Monitor 24", category: "Electronics", stockQuantity: 600, price: 1000, supplier: "BenQ Electronics", discontinued: "yes" },
];

const getPinningStyles = (column: any): React.CSSProperties => {
  const isPinned = column.getIsPinned();
  return {
    left: isPinned === "left" ? \`\${column.getStart("left")}px\` : undefined,
    right: isPinned === "right" ? \`\${column.getAfter("right")}px\` : undefined,
    position: isPinned ? "sticky" : "relative",
    zIndex: isPinned ? 1 : 0,
  };
};

const pinnableProductColumns: ColumnDef<PinnableProduct>[] = [
  {
    header: "Product Name",
    accessorKey: "productName",
    cell: ({ row }) => <div className="font-medium">{row.getValue("productName")}</div>,
  },
  {
    header: "Category",
    accessorKey: "category",
    cell: ({ row }) => <div>{row.getValue("category")}</div>,
  },
  {
    header: "Stock Quantity",
    accessorKey: "stockQuantity",
    cell: ({ row }) => <div>{row.getValue("stockQuantity")}</div>,
  },
  {
    header: "Price",
    accessorKey: "price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
      return <div>{formatted}</div>;
    },
  },
  {
    header: "Supplier",
    accessorKey: "supplier",
    cell: ({ row }) => <div>{row.getValue("supplier")}</div>,
  },
  {
    header: "Discontinued",
    accessorKey: "discontinued",
    cell: ({ row }) => <div className="capitalize">{row.getValue("discontinued")}</div>,
  },
];

export default function PinnableColumnsDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable({
    data: pinnableProductData,
    columns: pinnableProductColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
    enableSortingRemoval: false,
  });

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table className="[&_td]:border-border [&_th]:border-border border-separate border-spacing-0 [&_tfoot_td]:border-t [&_th]:border-b [&_tr]:border-none [&_tr:not(:last-child)_td]:border-b">
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  const { column } = header;
                  const isPinned = column.getIsPinned();
                  const isLastLeftPinned = isPinned === "left" && column.getIsLastColumn("left");
                  const isFirstRightPinned = isPinned === "right" && column.getIsFirstColumn("right");

                  return (
                    <TableHead
                      key={header.id}
                      className="data-pinned:bg-muted/90 relative h-10 truncate data-pinned:backdrop-blur-xs [&:not([data-pinned]):has(+[data-pinned])_div.cursor-col-resize:last-child]:opacity-0 [&[data-last-col=left]_div.cursor-col-resize:last-child]:opacity-0 [&[data-pinned=right]:last-child_div.cursor-col-resize:last-child]:opacity-0"
                      colSpan={header.colSpan}
                      style={{ ...getPinningStyles(column) }}
                      data-pinned={isPinned || undefined}
                      data-last-col={isLastLeftPinned ? "left" : isFirstRightPinned ? "right" : undefined}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate">
                          {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                        </span>

                        {!header.isPlaceholder &&
                          header.column.getCanPin() &&
                          (header.column.getIsPinned() ? (
                            <Button
                              size="icon"
                              variant="ghost"
                              className="-mr-1 size-7 shadow-none"
                              onClick={() => header.column.pin(false)}
                              aria-label={\`Unpin \${header.column.columnDef.header as string} column\`}
                              title={\`Unpin \${header.column.columnDef.header as string} column\`}
                            >
                              <PinOffIcon className="opacity-60" size={16} aria-hidden="true" />
                            </Button>
                          ) : (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="-mr-1 size-7 shadow-none"
                                  aria-label={\`Pin options for \${header.column.columnDef.header as string} column\`}
                                  title={\`Pin options for \${header.column.columnDef.header as string} column\`}
                                >
                                  <EllipsisIcon className="opacity-60" size={16} aria-hidden="true" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => header.column.pin("left")}>
                                  <ArrowLeftFromLineIcon size={16} className="opacity-60" aria-hidden="true" />
                                  Stick to left
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => header.column.pin("right")}>
                                  <ArrowRightFromLineIcon size={16} className="opacity-60" aria-hidden="true" />
                                  Stick to right
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          ))}
                      </div>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
                  {row.getVisibleCells().map(cell => {
                    const { column } = cell;
                    const isPinned = column.getIsPinned();
                    const isLastLeftPinned = isPinned === "left" && column.getIsLastColumn("left");
                    const isFirstRightPinned = isPinned === "right" && column.getIsFirstColumn("right");

                    return (
                      <TableCell
                        key={cell.id}
                        className="data-pinned:bg-background/90 truncate data-pinned:backdrop-blur-xs"
                        style={{ ...getPinningStyles(column) }}
                        data-pinned={isPinned || undefined}
                        data-last-col={isLastLeftPinned ? "left" : isFirstRightPinned ? "right" : undefined}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={pinnableProductColumns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}`
      }
    }
  }
};

export const DraggableColumns: Story = {
  render: () => {
    type Employee = {
      employeeId: number;
      firstName: string;
      lastName: string;
      jobTitle: string;
      department: string;
      dob: string;
      hireDate: string;
      salary: number;
    };

    const employeeData: Employee[] = [
      { employeeId: 1, firstName: "John", lastName: "Doe", jobTitle: "Software Engineer", department: "Engineering", dob: "1990-01-01", hireDate: "2020-01-15", salary: 80000 },
      { employeeId: 2, firstName: "Jane", lastName: "Smith", jobTitle: "Product Manager", department: "Product", dob: "1985-05-20", hireDate: "2019-03-10", salary: 95000 },
      { employeeId: 3, firstName: "Alice", lastName: "Johnson", jobTitle: "UX Designer", department: "Design", dob: "1992-07-30", hireDate: "2021-06-01", salary: 70000 },
      { employeeId: 4, firstName: "Bob", lastName: "Brown", jobTitle: "Data Analyst", department: "Analytics", dob: "1988-11-15", hireDate: "2018-09-20", salary: 75000 },
    ];

    const employeeColumns: ColumnDef<Employee>[] = [
      {
        id: "firstName",
        header: "First Name",
        accessorKey: "firstName",
        cell: ({ row }) => <div className="font-medium">{row.getValue("firstName")}</div>,
      },
      {
        id: "lastName",
        header: "Last Name",
        accessorKey: "lastName",
        cell: ({ row }) => <div>{row.getValue("lastName")}</div>,
      },
      {
        id: "jobTitle",
        header: "Job Title",
        accessorKey: "jobTitle",
        cell: ({ row }) => <div>{row.getValue("jobTitle")}</div>,
      },
      {
        id: "department",
        header: "Department",
        accessorKey: "department",
        cell: ({ row }) => <div>{row.getValue("department")}</div>,
      },
      {
        id: "dob",
        header: "Date of Birth",
        accessorKey: "dob",
        cell: ({ row }) => <div>{row.getValue("dob")}</div>,
      },
      {
        id: "hireDate",
        header: "Hire Date",
        accessorKey: "hireDate",
        cell: ({ row }) => <div>{row.getValue("hireDate")}</div>,
      },
      {
        id: "salary",
        header: "Salary",
        accessorKey: "salary",
        cell: ({ row }) => {
          const salary = parseFloat(row.getValue("salary"));
          const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(salary);
          return <div>{formatted}</div>;
        },
      },
    ];

    const DraggableTableHeader = ({ header }: { header: any }) => {
      const { attributes, isDragging, listeners, setNodeRef, transform, transition } = useSortable({
        id: header.column.id,
      });

      const style: React.CSSProperties = {
        opacity: isDragging ? 0.8 : 1,
        position: "relative",
        transform: CSS.Translate.toString(transform),
        transition,
        whiteSpace: "nowrap",
        width: header.column.getSize(),
        zIndex: isDragging ? 1 : 0,
      };

      return (
        <TableHead
          ref={setNodeRef}
          className="before:bg-border relative h-10 border-t before:absolute before:inset-y-0 before:left-0 before:w-px first:before:bg-transparent"
          style={style}
          aria-sort={
            header.column.getIsSorted() === "asc"
              ? "ascending"
              : header.column.getIsSorted() === "desc"
              ? "descending"
              : "none"
          }
        >
          <div className="flex items-center justify-start gap-0.5">
            <Button
              size="icon"
              variant="ghost"
              className="-ml-2 size-7 shadow-none"
              {...attributes}
              {...listeners}
              aria-label="Drag to reorder"
            >
              <GripVerticalIcon className="opacity-60" size={16} aria-hidden="true" />
            </Button>
            <span className="grow truncate">
              {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
            </span>
            <Button
              size="icon"
              variant="ghost"
              className="group -mr-1 size-7 shadow-none"
              onClick={header.column.getToggleSortingHandler()}
              onKeyDown={e => {
                if (header.column.getCanSort() && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  header.column.getToggleSortingHandler()?.(e);
                }
              }}
              aria-label="Toggle sorting"
            >
              {{
                asc: <ChevronUpIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />,
                desc: <ChevronDownIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />,
              }[header.column.getIsSorted() as string] ?? (
                <ChevronUpIcon className="shrink-0 opacity-0 group-hover:opacity-60" size={16} aria-hidden="true" />
              )}
            </Button>
          </div>
        </TableHead>
      );
    };

    const DragAlongCell = ({ cell }: { cell: any }) => {
      const { isDragging, setNodeRef, transform, transition } = useSortable({
        id: cell.column.id,
      });

      const style: React.CSSProperties = {
        opacity: isDragging ? 0.8 : 1,
        position: "relative",
        transform: CSS.Translate.toString(transform),
        transition,
        width: cell.column.getSize(),
        zIndex: isDragging ? 1 : 0,
      };

      return (
        <TableCell ref={setNodeRef} className="truncate" style={style}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      );
    };

    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnOrder, setColumnOrder] = React.useState<string[]>(
      employeeColumns.map(column => column.id as string)
    );

    const table = useReactTable({
      data: employeeData,
      columns: employeeColumns,
      columnResizeMode: "onChange",
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onSortingChange: setSorting,
      state: {
        sorting,
        columnOrder,
      },
      onColumnOrderChange: setColumnOrder,
      enableSortingRemoval: false,
    });

    function handleDragEnd(event: DragEndEvent) {
      const { active, over } = event;

      if (active && over && active.id !== over.id) {
        setColumnOrder(columnOrder => {
          const oldIndex = columnOrder.indexOf(active.id as string);
          const newIndex = columnOrder.indexOf(over.id as string);
          return arrayMove(columnOrder, oldIndex, newIndex);
        });
      }
    }

    const sensors = useSensors(
      useSensor(MouseSensor, {}),
      useSensor(TouchSensor, {}),
      useSensor(KeyboardSensor, {})
    );

    return (
      <div className="w-full">
        <div className="rounded-md border">
          <DndContext
            id={React.useId()}
            collisionDetection={closestCenter}
            modifiers={[restrictToHorizontalAxis]}
            onDragEnd={handleDragEnd}
            sensors={sensors}
          >
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map(headerGroup => (
                  <TableRow key={headerGroup.id} className="bg-muted/50 [&>th]:border-t-0">
                    <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
                      {headerGroup.headers.map(header => (
                        <DraggableTableHeader key={header.id} header={header} />
                      ))}
                    </SortableContext>
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map(row => (
                    <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
                      {row.getVisibleCells().map(cell => (
                        <SortableContext key={cell.id} items={columnOrder} strategy={horizontalListSortingStrategy}>
                          <DragAlongCell key={cell.id} cell={cell} />
                        </SortableContext>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={employeeColumns.length} className="h-24 text-center">
                      No results.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </DndContext>
        </div>
        <p className="text-muted-foreground mt-4 text-center text-sm">Data table with draggable columns</p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `Data table with draggable columns - drag the grip icon to reorder columns, click the chevron to sort.

**Required Dependencies:**
\`\`\`bash
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/modifiers @dnd-kit/utilities
\`\`\`

Or with pnpm:
\`\`\`bash
pnpm add @dnd-kit/core @dnd-kit/sortable @dnd-kit/modifiers @dnd-kit/utilities
\`\`\``
      },
      source: {
        code: `'use client'

import { useState } from 'react';
import type { ColumnDef, SortingState, ColumnFiltersState, VisibilityState } from '@tanstack/react-table';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core';
import { restrictToHorizontalAxis } from '@dnd-kit/modifiers';
import { arrayMove, horizontalListSortingStrategy, SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ChevronUpIcon, ChevronDownIcon, GripVerticalIcon } from '@c4/shad-icons';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type Employee = {
  employeeId: number;
  firstName: string;
  lastName: string;
  jobTitle: string;
  department: string;
  dob: string;
  hireDate: string;
  salary: number;
};

const data: Employee[] = [
  { employeeId: 1, firstName: 'John', lastName: 'Doe', jobTitle: 'Software Engineer', department: 'Engineering', dob: '1990-01-01', hireDate: '2020-01-15', salary: 80000 },
  { employeeId: 2, firstName: 'Jane', lastName: 'Smith', jobTitle: 'Product Manager', department: 'Product', dob: '1985-05-20', hireDate: '2019-03-10', salary: 95000 },
  { employeeId: 3, firstName: 'Bob', lastName: 'Johnson', jobTitle: 'Senior Developer', department: 'Engineering', dob: '1988-09-15', hireDate: '2018-07-22', salary: 90000 },
  { employeeId: 4, firstName: 'Alice', lastName: 'Williams', jobTitle: 'Designer', department: 'Design', dob: '1992-03-30', hireDate: '2021-02-01', salary: 70000 },
  { employeeId: 5, firstName: 'Charlie', lastName: 'Brown', jobTitle: 'QA Engineer', department: 'Quality Assurance', dob: '1995-11-12', hireDate: '2022-05-18', salary: 65000 }
];

const DraggableTableHeader = ({ header }: any) => {
  const { attributes, isDragging, listeners, setNodeRef, transform } = useSortable({ id: header.column.id });

  const style = {
    opacity: isDragging ? 0.8 : 1,
    position: 'relative' as const,
    transform: CSS.Translate.toString(transform),
    transition: 'width transform 0.2s ease-in-out',
    whiteSpace: 'nowrap' as const,
    width: header.column.getSize(),
    zIndex: isDragging ? 1 : 0
  };

  return (
    <TableHead colSpan={header.colSpan} style={style} ref={setNodeRef}>
      <div className='flex items-center gap-2'>
        <button {...attributes} {...listeners} className='cursor-grab active:cursor-grabbing'>
          <GripVerticalIcon className='h-4 w-4' />
        </button>
        <div className='flex items-center'>
          {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
        </div>
        {header.column.getCanSort() && (
          <button onClick={header.column.getToggleSortingHandler()} className='ml-auto'>
            {{
              asc: <ChevronUpIcon className='h-4 w-4' />,
              desc: <ChevronDownIcon className='h-4 w-4' />
            }[header.column.getIsSorted() as string] ?? <ChevronUpIcon className='h-4 w-4 opacity-0' />}
          </button>
        )}
      </div>
    </TableHead>
  );
};

export default function DraggableColumnsDemo() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [columnOrder, setColumnOrder] = useState<string[]>([
    'select', 'employeeId', 'firstName', 'lastName', 'jobTitle', 'department', 'dob', 'hireDate', 'salary'
  ]);

  const columns: ColumnDef<Employee>[] = [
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
    { accessorKey: 'employeeId', header: 'ID', cell: ({ row }) => <div>{row.getValue('employeeId')}</div>, enableSorting: true },
    { accessorKey: 'firstName', header: 'First Name', cell: ({ row }) => <div>{row.getValue('firstName')}</div>, enableSorting: true },
    { accessorKey: 'lastName', header: 'Last Name', cell: ({ row }) => <div>{row.getValue('lastName')}</div>, enableSorting: true },
    { accessorKey: 'jobTitle', header: 'Job Title', cell: ({ row }) => <div>{row.getValue('jobTitle')}</div>, enableSorting: true },
    { accessorKey: 'department', header: 'Department', cell: ({ row }) => <div>{row.getValue('department')}</div>, enableSorting: true },
    { accessorKey: 'dob', header: 'DOB', cell: ({ row }) => <div>{row.getValue('dob')}</div>, enableSorting: true },
    { accessorKey: 'hireDate', header: 'Hire Date', cell: ({ row }) => <div>{row.getValue('hireDate')}</div>, enableSorting: true },
    {
      accessorKey: 'salary',
      header: () => <div className='text-right'>Salary</div>,
      cell: ({ row }) => {
        const salary = parseFloat(row.getValue('salary'));
        const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(salary);
        return <div className='text-right font-medium'>{formatted}</div>;
      },
      enableSorting: true
    }
  ];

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
    onColumnOrderChange: setColumnOrder,
    state: { sorting, columnFilters, columnVisibility, rowSelection, columnOrder }
  });

  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setColumnOrder(columnOrder => {
        const oldIndex = columnOrder.indexOf(active.id as string);
        const newIndex = columnOrder.indexOf(over.id as string);
        return arrayMove(columnOrder, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className='w-full'>
      <div className='rounded-md border'>
        <DndContext
          collisionDetection={closestCenter}
          modifiers={[restrictToHorizontalAxis]}
          onDragEnd={handleDragEnd}
          sensors={sensors}
        >
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id}>
                  <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
                    {headerGroup.headers.map(header => (
                      <DraggableTableHeader key={header.id} header={header} />
                    ))}
                  </SortableContext>
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map(row => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'} className="border-b border-border">
                    {row.getVisibleCells().map(cell => (
                      <TableCell key={cell.id} style={{ width: cell.column.getSize() }}>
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
        </DndContext>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// Data and columns for ExpandingSubRows story
type Member = {
  name: string;
  role: string;
  email: string;
  hireDate: string;
  dob: string;
};

type Team = {
  teamName: string;
  department: string;
  location: string;
  nextMilestone: string;
  budget: number;
  members: Member[];
};

const teamData: Team[] = [
  {
    teamName: "Digital Marketing",
    department: "Marketing",
    location: "London",
    nextMilestone: "Launch New Campaign",
    budget: 30000,
    members: [
      { name: "Alice Johnson", role: "Lead Strategist", email: "alice.johnson@example.com", hireDate: "2020-01-15", dob: "1990-01-01" },
      { name: "Bob Smith", role: "Content Creator", email: "bob.smith@example.com", hireDate: "2021-03-22", dob: "1992-05-15" },
      { name: "Charlie Brown", role: "SEO Specialist", email: "charlie.brown@example.com", hireDate: "2022-07-30", dob: "1995-11-20" },
    ],
  },
  {
    teamName: "Product Development",
    department: "Engineering",
    location: "San Francisco",
    nextMilestone: "Release Version 2.0",
    budget: 50000,
    members: [
      { name: "David Wilson", role: "Product Manager", email: "david.wilson@example.com", hireDate: "2019-05-10", dob: "1988-02-25" },
      { name: "Emma Johnson", role: "UX Designer", email: "emma.johnson@example.com", hireDate: "2020-08-15", dob: "1990-11-30" },
      { name: "Frank Miller", role: "QA Engineer", email: "frank.miller@example.com", hireDate: "2021-01-20", dob: "1993-06-10" },
    ],
  },
  {
    teamName: "Sales Team",
    department: "Sales",
    location: "New York",
    nextMilestone: "Close Q3 Deals",
    budget: 40000,
    members: [
      { name: "Grace Lee", role: "Sales Executive", email: "grace.lee@example.com", hireDate: "2021-05-12", dob: "1995-03-22" },
      { name: "Henry Davis", role: "Account Manager", email: "henry.davis@example.com", hireDate: "2020-11-01", dob: "1992-07-15" },
      { name: "Ivy Garcia", role: "Sales Analyst", email: "ivy.garcia@example.com", hireDate: "2021-09-15", dob: "1994-02-10" },
    ],
  },
];

const teamColumns: ColumnDef<Team>[] = [
  {
    id: "expander",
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
            <ChevronUpIcon className="opacity-60" size={16} aria-hidden="true" />
          ) : (
            <ChevronDownIcon className="opacity-60" size={16} aria-hidden="true" />
          )}
        </Button>
      ) : undefined;
    },
  },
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
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },
  {
    header: "Team Name",
    accessorKey: "teamName",
    cell: ({ row }) => <div className="font-medium">{row.getValue("teamName")}</div>,
  },
  {
    header: "Department",
    accessorKey: "department",
    cell: ({ row }) => row.getValue("department"),
  },
  {
    header: "Location",
    accessorKey: "location",
    cell: ({ row }) => row.getValue("location"),
  },
  {
    header: "Next Milestone",
    accessorKey: "nextMilestone",
    cell: ({ row }) => row.getValue("nextMilestone"),
  },
  {
    header: () => <div>Budget</div>,
    accessorKey: "budget",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("budget"));
      const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
      return <div>{formatted}</div>;
    },
  },
];

function ExpandingSubRowsDemo() {
  const table = useReactTable({
    data: teamData,
    columns: teamColumns,
    getRowCanExpand: row => Boolean(row.original.members),
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <React.Fragment key={row.id}>
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
                    {row.getVisibleCells().map(cell => (
                      <TableCell
                        key={cell.id}
                        className="[&:has([aria-expanded])]: [&:has([aria-expanded])]:w-px [&:has([aria-expanded])]:py-0"
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                  {row.getIsExpanded() && (
                    <TableRow className="hover:bg-transparent">
                      <TableCell colSpan={row.getVisibleCells().length} className="p-0">
                        <Table>
                          <TableHeader className="border-b border-border">
                            <TableRow className="hover:bg-muted/30!">
                              <TableHead className="w-23.5"></TableHead>
                              <TableHead>Member Name</TableHead>
                              <TableHead>Role</TableHead>
                              <TableHead>Email</TableHead>
                              <TableHead>Hire Date</TableHead>
                              <TableHead>Date of Birth</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {row.original.members.map(member => (
                              <TableRow key={member.email}>
                                <TableCell></TableCell>
                                <TableCell>{member.name}</TableCell>
                                <TableCell>{member.role}</TableCell>
                                <TableCell>{member.email}</TableCell>
                                <TableCell>{member.hireDate}</TableCell>
                                <TableCell>{member.dob}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={teamColumns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="text-muted-foreground mt-4 text-center text-sm">Data table with expanding sub-rows</p>
    </div>
  );
}

export const ExpandingSubRows: Story = {
  render: () => <ExpandingSubRowsDemo />,
  parameters: {
    docs: {
      description: {
        story: `Data table with expanding sub-rows - click the chevron icon to expand/collapse team members.

**Key Features:**
- Expandable rows with nested data
- Chevron icon to toggle expansion
- Nested table within expanded rows
- Team members with avatar display`
      },
      source: {
        code: `'use client'

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, getExpandedRowModel, useReactTable } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronUpIcon, ChevronDownIcon } from "@c4/shad-icons";

type Member = {
  name: string;
  role: string;
  email: string;
  hireDate: string;
  dob: string;
};

type Team = {
  teamName: string;
  department: string;
  location: string;
  nextMilestone: string;
  budget: number;
  members: Member[];
};

const teamData: Team[] = [
  {
    teamName: "Digital Marketing",
    department: "Marketing",
    location: "London",
    nextMilestone: "Launch New Campaign",
    budget: 30000,
    members: [
      { name: "Alice Johnson", role: "Lead Strategist", email: "alice.johnson@example.com", hireDate: "2020-01-15", dob: "1990-01-01" },
      { name: "Bob Smith", role: "Content Creator", email: "bob.smith@example.com", hireDate: "2021-03-22", dob: "1992-05-15" },
      { name: "Charlie Brown", role: "SEO Specialist", email: "charlie.brown@example.com", hireDate: "2022-07-30", dob: "1995-11-20" },
    ],
  },
  {
    teamName: "Product Development",
    department: "Engineering",
    location: "San Francisco",
    nextMilestone: "Release Version 2.0",
    budget: 50000,
    members: [
      { name: "David Wilson", role: "Product Manager", email: "david.wilson@example.com", hireDate: "2019-05-10", dob: "1988-02-25" },
      { name: "Emma Johnson", role: "UX Designer", email: "emma.johnson@example.com", hireDate: "2020-08-15", dob: "1990-11-30" },
      { name: "Frank Miller", role: "QA Engineer", email: "frank.miller@example.com", hireDate: "2021-01-20", dob: "1993-06-10" },
    ],
  },
  {
    teamName: "Sales Team",
    department: "Sales",
    location: "New York",
    nextMilestone: "Close Q3 Deals",
    budget: 40000,
    members: [
      { name: "Grace Lee", role: "Sales Executive", email: "grace.lee@example.com", hireDate: "2021-05-12", dob: "1995-03-22" },
      { name: "Henry Davis", role: "Account Manager", email: "henry.davis@example.com", hireDate: "2020-11-01", dob: "1992-07-15" },
      { name: "Ivy Garcia", role: "Sales Analyst", email: "ivy.garcia@example.com", hireDate: "2021-09-15", dob: "1994-02-10" },
    ],
  },
];

const teamColumns: ColumnDef<Team>[] = [
  {
    id: "expander",
    header: () => null,
    cell: ({ row }) => {
      return row.getCanExpand() ? (
        <Button
          className="size-7 shadow-none text-muted-foreground"
          onClick={row.getToggleExpandedHandler()}
          aria-expanded={row.getIsExpanded()}
          aria-label={
            row.getIsExpanded()
              ? \`Collapse details for \${row.original.teamName}\`
              : \`Expand details for \${row.original.teamName}\`
          }
          size="icon"
          variant="ghost"
        >
          {row.getIsExpanded() ? (
            <ChevronUpIcon className="opacity-60" size={16} aria-hidden="true" />
          ) : (
            <ChevronDownIcon className="opacity-60" size={16} aria-hidden="true" />
          )}
        </Button>
      ) : undefined;
    },
  },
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
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },
  {
    header: "Team Name",
    accessorKey: "teamName",
    cell: ({ row }) => <div className="font-medium">{row.getValue("teamName")}</div>,
  },
  {
    header: "Department",
    accessorKey: "department",
    cell: ({ row }) => row.getValue("department"),
  },
  {
    header: "Location",
    accessorKey: "location",
    cell: ({ row }) => row.getValue("location"),
  },
  {
    header: "Next Milestone",
    accessorKey: "nextMilestone",
    cell: ({ row }) => row.getValue("nextMilestone"),
  },
  {
    header: () => <div>Budget</div>,
    accessorKey: "budget",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("budget"));
      const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
      return <div>{formatted}</div>;
    },
  },
];

export default function ExpandingSubRowsDemo() {
  const table = useReactTable({
    data: teamData,
    columns: teamColumns,
    getRowCanExpand: row => Boolean(row.original.members),
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <React.Fragment key={row.id}>
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="border-b border-border">
                    {row.getVisibleCells().map(cell => (
                      <TableCell
                        key={cell.id}
                        className="[&:has([aria-expanded])]: [&:has([aria-expanded])]:w-px [&:has([aria-expanded])]:py-0"
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                  {row.getIsExpanded() && (
                    <TableRow className="hover:bg-transparent">
                      <TableCell colSpan={row.getVisibleCells().length} className="p-0">
                        <Table>
                          <TableHeader className="border-b border-border">
                            <TableRow className="hover:bg-muted/30!">
                              <TableHead className="w-23.5"></TableHead>
                              <TableHead>Member Name</TableHead>
                              <TableHead>Role</TableHead>
                              <TableHead>Email</TableHead>
                              <TableHead>Hire Date</TableHead>
                              <TableHead>Date of Birth</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {row.original.members.map(member => (
                              <TableRow key={member.email}>
                                <TableCell></TableCell>
                                <TableCell>{member.name}</TableCell>
                                <TableCell>{member.role}</TableCell>
                                <TableCell>{member.email}</TableCell>
                                <TableCell>{member.hireDate}</TableCell>
                                <TableCell>{member.dob}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={teamColumns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// Data and columns for Paginated DataTable story
type PaginatedItem = {
  product_name: string;
  price: string;
  availability: 'In Stock' | 'Out of Stock' | 'Limited';
};

const paginatedColumns: ColumnDef<PaginatedItem>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
            ? "indeterminate"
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
    size: 28,
    enableSorting: false
  },
  {
    header: 'Product Name',
    accessorKey: 'product_name',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('product_name')}</div>
  },
  {
    header: 'Price',
    accessorKey: 'price',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('price')}</div>
  },
  {
    header: 'Availability',
    accessorKey: 'availability',
    cell: ({ row }) => {
      const availability = row.getValue('availability') as string;

      const styles = {
        'In Stock':
          'bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5',
        'Out of Stock':
          'bg-destructive/10 [a&]:hover:bg-destructive/5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive',
        Limited:
          'bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:focus-visible:ring-amber-400/40 [a&]:hover:bg-amber-600/5 dark:[a&]:hover:bg-amber-400/5'
      }[availability];

      return (
        <Badge className={cn('rounded-full border-none focus-visible:outline-none', styles)}>
          {row.getValue('availability')}
        </Badge>
      );
    }
  }
];

function PaginatedDataTableDemo() {
  const id = React.useId();

  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5
  });

  const [sorting, setSorting] = React.useState<SortingState>([
    {
      id: 'product_name',
      desc: false
    }
  ]);

  const [data, setData] = React.useState<PaginatedItem[]>([]);

  React.useEffect(() => {
    async function fetchPosts() {
      const res = await fetch('https://cdn.jsdelivr.net/gh/themeselection/fy-assets/assets/json/mobile-stock.json');

      if (!res.ok) {
        throw new Error('Failed to fetch data');
      }

      const items = await res.json();
      const data = await items.data;

      setData([...data, ...data]);
    }

    fetchPosts();
  }, []);

  const table = useReactTable({
    data,
    columns: paginatedColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    enableSortingRemoval: false,
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      sorting,
      pagination
    }
  });

  return (
    <div className='space-y-4 md:w-full'>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className='hover:bg-transparent'>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id} style={{ width: `${header.getSize()}px` }} className='h-11'>
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <div
                          className={cn(
                            header.column.getCanSort() &&
                              'flex h-full cursor-pointer items-center justify-between gap-2 select-none'
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                          onKeyDown={e => {
                            if (header.column.getCanSort() && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              header.column.getToggleSortingHandler()?.(e);
                            }
                          }}
                          tabIndex={header.column.getCanSort() ? 0 : undefined}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <ChevronUpIcon className='shrink-0 opacity-60' size={16} aria-hidden='true' />,
                            desc: <ChevronDownIcon className='shrink-0 opacity-60' size={16} aria-hidden='true' />
                          }[header.column.getIsSorted() as string] ?? null}
                        </div>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  );
                })}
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
                <TableCell colSpan={paginatedColumns.length} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className='flex items-center justify-between gap-8'>
        <div className='flex items-center gap-3'>
          <Label htmlFor={id} className='max-sm:sr-only'>
            Rows per page
          </Label>
          <Select
            value={table.getState().pagination.pageSize.toString()}
            onValueChange={value => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger id={id} className='w-fit whitespace-nowrap'>
              <SelectValue placeholder='Select number of results' />
            </SelectTrigger>
            <SelectContent className='[&_*[role=option]]:pr-8 [&_*[role=option]]:pl-2 [&_*[role=option]>span]:right-2 [&_*[role=option]>span]:left-auto'>
              {[5, 10, 25, 50].map(pageSize => (
                <SelectItem key={pageSize} value={pageSize.toString()}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='text-muted-foreground flex grow justify-end text-sm whitespace-nowrap'>
          <p className='text-muted-foreground text-sm whitespace-nowrap' aria-live='polite'>
            <span className='text-foreground'>
              {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}-
              {Math.min(
                Math.max(
                  table.getState().pagination.pageIndex * table.getState().pagination.pageSize +
                    table.getState().pagination.pageSize,
                  0
                ),
                table.getRowCount()
              )}
            </span>{' '}
            of <span className='text-foreground'>{table.getRowCount().toString()}</span>
          </p>
        </div>

        <div>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.firstPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label='Go to first page'
                >
                  <ChevronFirstIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>

              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label='Go to previous page'
                >
                  <ChevronLeftIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>

              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label='Go to next page'
                >
                  <ChevronRightIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>

              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.lastPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label='Go to last page'
                >
                  <ChevronLastIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
      <p className='text-muted-foreground mt-4 text-center text-sm'>Paginated data table</p>
    </div>
  );
}

export const PaginatedDataTable: Story = {
  render: () => <PaginatedDataTableDemo />,
  parameters: {
    docs: {
      description: {
        story: `Paginated data table with sorting, row selection, and customizable page size. Navigate using first/previous/next/last buttons.

**Key Features:**
- First/Previous/Next/Last navigation buttons
- Page size selector (10, 20, 30, 40, 50 rows)
- Current page info display (X-Y of Z)
- Async data loading from API
- Sortable columns with row selection`
      },
      source: {
        code: `'use client'

import * as React from "react";
import type { ColumnDef, PaginationState, SortingState } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { ChevronUpIcon, ChevronDownIcon, ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from "@c4/shad-icons";
import { cn } from "@/lib/utils";

type PaginatedItem = {
  product_name: string;
  price: string;
  availability: 'In Stock' | 'Out of Stock' | 'Limited';
};

const paginatedColumns: ColumnDef<PaginatedItem>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
            ? "indeterminate"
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
    size: 28,
    enableSorting: false
  },
  {
    header: 'Product Name',
    accessorKey: 'product_name',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('product_name')}</div>
  },
  {
    header: 'Price',
    accessorKey: 'price',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('price')}</div>
  },
  {
    header: 'Availability',
    accessorKey: 'availability',
    cell: ({ row }) => {
      const availability = row.getValue('availability') as string;

      const styles = {
        'In Stock':
          'bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5',
        'Out of Stock':
          'bg-destructive/10 [a&]:hover:bg-destructive/5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive',
        Limited:
          'bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:focus-visible:ring-amber-400/40 [a&]:hover:bg-amber-600/5 dark:[a&]:hover:bg-amber-400/5'
      }[availability];

      return (
        <Badge className={cn('rounded-full border-none focus-visible:outline-none', styles)}>
          {row.getValue('availability')}
        </Badge>
      );
    }
  }
];

export default function PaginatedDataTableDemo() {
  const id = React.useId();

  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5
  });

  const [sorting, setSorting] = React.useState<SortingState>([
    {
      id: 'product_name',
      desc: false
    }
  ]);

  const [data, setData] = React.useState<PaginatedItem[]>([]);

  React.useEffect(() => {
    async function fetchPosts() {
      const res = await fetch('https://cdn.jsdelivr.net/gh/themeselection/fy-assets/assets/json/mobile-stock.json');

      if (!res.ok) {
        throw new Error('Failed to fetch data');
      }

      const items = await res.json();
      const data = await items.data;

      setData([...data, ...data]);
    }

    fetchPosts();
  }, []);

  const table = useReactTable({
    data,
    columns: paginatedColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    enableSortingRemoval: false,
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      sorting,
      pagination
    }
  });

  return (
    <div className='space-y-4 md:w-full'>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className='hover:bg-transparent'>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id} style={{ width: \`\${header.getSize()}px\` }} className='h-11'>
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <div
                          className={cn(
                            header.column.getCanSort() &&
                              'flex h-full cursor-pointer items-center justify-between gap-2 select-none'
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                          onKeyDown={e => {
                            if (header.column.getCanSort() && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              header.column.getToggleSortingHandler()?.(e);
                            }
                          }}
                          tabIndex={header.column.getCanSort() ? 0 : undefined}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <ChevronUpIcon className='shrink-0 opacity-60' size={16} aria-hidden='true' />,
                            desc: <ChevronDownIcon className='shrink-0 opacity-60' size={16} aria-hidden='true' />
                          }[header.column.getIsSorted() as string] ?? null}
                        </div>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  );
                })}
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
                <TableCell colSpan={paginatedColumns.length} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className='flex items-center justify-between gap-8'>
        <div className='flex items-center gap-3'>
          <Label htmlFor={id} className='max-sm:sr-only'>
            Rows per page
          </Label>
          <Select
            value={table.getState().pagination.pageSize.toString()}
            onValueChange={value => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger id={id} className='w-fit whitespace-nowrap'>
              <SelectValue placeholder='Select number of results' />
            </SelectTrigger>
            <SelectContent className='[&_*[role=option]]:pr-8 [&_*[role=option]]:pl-2 [&_*[role=option]>span]:right-2 [&_*[role=option]>span]:left-auto'>
              {[5, 10, 25, 50].map(pageSize => (
                <SelectItem key={pageSize} value={pageSize.toString()}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='text-muted-foreground flex grow justify-end text-sm whitespace-nowrap'>
          <p className='text-muted-foreground text-sm whitespace-nowrap' aria-live='polite'>
            <span className='text-foreground'>
              {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}-
              {Math.min(
                Math.max(
                  table.getState().pagination.pageIndex * table.getState().pagination.pageSize +
                    table.getState().pagination.pageSize,
                  0
                ),
                table.getRowCount()
              )}
            </span>{' '}
            of <span className='text-foreground'>{table.getRowCount().toString()}</span>
          </p>
        </div>

        <div>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.firstPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label='Go to first page'
                >
                  <ChevronFirstIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>

              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label='Go to previous page'
                >
                  <ChevronLeftIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>

              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label='Go to next page'
                >
                  <ChevronRightIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>

              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.lastPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label='Go to last page'
                >
                  <ChevronLastIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// usePagination hook for smart pagination with ellipsis
type UsePaginationProps = {
  currentPage: number;
  totalPages: number;
  paginationItemsToDisplay: number;
};

type UsePaginationReturn = {
  pages: number[];
  showLeftEllipsis: boolean;
  showRightEllipsis: boolean;
};

function usePagination({
  currentPage,
  totalPages,
  paginationItemsToDisplay
}: UsePaginationProps): UsePaginationReturn {
  function calculatePaginationRange(): number[] {
    if (totalPages <= paginationItemsToDisplay) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const halfDisplay = Math.floor(paginationItemsToDisplay / 2);

    const initialRange = {
      start: currentPage - halfDisplay,
      end: currentPage + halfDisplay
    };

    const adjustedRange = {
      start: Math.max(1, initialRange.start),
      end: Math.min(totalPages, initialRange.end)
    };

    if (adjustedRange.start === 1) {
      adjustedRange.end = Math.min(paginationItemsToDisplay, totalPages);
    }

    if (adjustedRange.end === totalPages) {
      adjustedRange.start = Math.max(1, totalPages - paginationItemsToDisplay + 1);
    }

    return Array.from({ length: adjustedRange.end - adjustedRange.start + 1 }, (_, i) => adjustedRange.start + i);
  }

  const pages = calculatePaginationRange();

  // Determine ellipsis display based on the actual pages shown
  const showLeftEllipsis = pages.length > 0 && pages[0] > 1 && pages[0] > 2;

  const showRightEllipsis =
    pages.length > 0 && pages[pages.length - 1] < totalPages && pages[pages.length - 1] < totalPages - 1;

  return {
    pages,
    showLeftEllipsis,
    showRightEllipsis
  };
}

// Data and columns for DataTableWithPagination story (reuses PaginatedItem type and columns)
function DataTableWithPaginationDemo() {
  const pageSize = 5;

  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: pageSize
  });

  const [sorting, setSorting] = React.useState<SortingState>([
    {
      id: 'product_name',
      desc: false
    }
  ]);

  const [data, setData] = React.useState<PaginatedItem[]>([]);

  React.useEffect(() => {
    async function fetchPosts() {
      const res = await fetch('https://cdn.jsdelivr.net/gh/themeselection/fy-assets/assets/json/mobile-stock.json');

      if (!res.ok) {
        throw new Error('Failed to fetch data');
      }

      const items = await res.json();
      const data = await items.data;

      setData([...data, ...data]);
    }

    fetchPosts();
  }, []);

  const table = useReactTable({
    data,
    columns: paginatedColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    enableSortingRemoval: false,
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      sorting,
      pagination
    }
  });

  const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
    currentPage: table.getState().pagination.pageIndex + 1,
    totalPages: table.getPageCount(),
    paginationItemsToDisplay: 5
  });

  return (
    <div className='w-full space-y-4'>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className='hover:bg-transparent'>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id} style={{ width: `${header.getSize()}px` }} className='h-11'>
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <div
                          className={cn(
                            header.column.getCanSort() &&
                              'flex h-full cursor-pointer items-center justify-between gap-2 select-none'
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                          onKeyDown={e => {
                            if (header.column.getCanSort() && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              header.column.getToggleSortingHandler()?.(e);
                            }
                          }}
                          tabIndex={header.column.getCanSort() ? 0 : undefined}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <ChevronUpIcon className='shrink-0 opacity-60' size={16} aria-hidden='true' />,
                            desc: <ChevronDownIcon className='shrink-0 opacity-60' size={16} aria-hidden='true' />
                          }[header.column.getIsSorted() as string] ?? null}
                        </div>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  );
                })}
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
                <TableCell colSpan={paginatedColumns.length} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className='flex items-center justify-between gap-3 max-sm:flex-col'>
        <p className='text-muted-foreground flex-1 text-sm whitespace-nowrap' aria-live='polite'>
          Page <span className='text-foreground'>{table.getState().pagination.pageIndex + 1}</span> of{' '}
          <span className='text-foreground'>{table.getPageCount()}</span>
        </p>

        <div className='grow'>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label='Go to previous page'
                >
                  <ChevronLeftIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>

              {showLeftEllipsis && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              {pages.map(page => {
                const isActive = page === table.getState().pagination.pageIndex + 1;

                return (
                  <PaginationItem key={page}>
                    <Button
                      size='icon'
                      variant={`${isActive ? 'outline' : 'ghost'}`}
                      onClick={() => table.setPageIndex(page - 1)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {page}
                    </Button>
                  </PaginationItem>
                );
              })}

              {showRightEllipsis && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label='Go to next page'
                >
                  <ChevronRightIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>

        <div className='flex flex-1 justify-end'>
          <Select
            value={table.getState().pagination.pageSize.toString()}
            onValueChange={value => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger id='results-per-page' className='w-fit whitespace-nowrap' aria-label='Results per page'>
              <SelectValue placeholder='Select number of results' />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 25, 50].map(pageSize => (
                <SelectItem key={pageSize} value={pageSize.toString()}>
                  {pageSize} / page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <p className='text-muted-foreground mt-4 text-center text-sm'>Data table with smart pagination and ellipsis</p>
    </div>
  );
}

export const DataTableWithPagination: Story = {
  render: () => <DataTableWithPaginationDemo />,
  parameters: {
    docs: {
      description: {
        story: `Data table with smart pagination featuring ellipsis for large page counts, sortable columns, and customizable page size.

**Key Features:**
- Smart pagination with numbered page buttons
- Ellipsis indicators (...) for large page counts
- Custom usePagination hook for page range calculation
- Responsive layout with mobile-friendly design
- Page size selector and current page display`
      },
      source: {
        code: `'use client'

import * as React from "react";
import type { ColumnDef, PaginationState, SortingState } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PaginationContent, PaginationItem, PaginationEllipsis } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { ChevronUpIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "@c4/shad-icons";
import { cn } from "@/lib/utils";

type PaginatedItem = {
  product_name: string;
  price: string;
  availability: 'In Stock' | 'Out of Stock' | 'Limited';
};

const paginatedColumns: ColumnDef<PaginatedItem>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
            ? "indeterminate"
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
    size: 28,
    enableSorting: false
  },
  {
    header: 'Product Name',
    accessorKey: 'product_name',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('product_name')}</div>
  },
  {
    header: 'Price',
    accessorKey: 'price',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('price')}</div>
  },
  {
    header: 'Availability',
    accessorKey: 'availability',
    cell: ({ row }) => {
      const availability = row.getValue('availability') as string;

      const styles = {
        'In Stock':
          'bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5',
        'Out of Stock':
          'bg-destructive/10 [a&]:hover:bg-destructive/5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive',
        Limited:
          'bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:focus-visible:ring-amber-400/40 [a&]:hover:bg-amber-600/5 dark:[a&]:hover:bg-amber-400/5'
      }[availability];

      return (
        <Badge className={cn('rounded-full border-none focus-visible:outline-none', styles)}>
          {row.getValue('availability')}
        </Badge>
      );
    }
  }
];

// Custom hook for smart pagination with ellipsis
type UsePaginationProps = {
  currentPage: number;
  totalPages: number;
  paginationItemsToDisplay: number;
};

type UsePaginationReturn = {
  pages: number[];
  showLeftEllipsis: boolean;
  showRightEllipsis: boolean;
};

function usePagination({
  currentPage,
  totalPages,
  paginationItemsToDisplay
}: UsePaginationProps): UsePaginationReturn {
  function calculatePaginationRange(): number[] {
    if (totalPages <= paginationItemsToDisplay) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const halfDisplay = Math.floor(paginationItemsToDisplay / 2);

    const initialRange = {
      start: currentPage - halfDisplay,
      end: currentPage + halfDisplay
    };

    const adjustedRange = {
      start: Math.max(1, initialRange.start),
      end: Math.min(totalPages, initialRange.end)
    };

    if (adjustedRange.start === 1) {
      adjustedRange.end = Math.min(paginationItemsToDisplay, totalPages);
    }

    if (adjustedRange.end === totalPages) {
      adjustedRange.start = Math.max(1, totalPages - paginationItemsToDisplay + 1);
    }

    return Array.from({ length: adjustedRange.end - adjustedRange.start + 1 }, (_, i) => adjustedRange.start + i);
  }

  const pages = calculatePaginationRange();

  const showLeftEllipsis = pages.length > 0 && pages[0] > 1 && pages[0] > 2;
  const showRightEllipsis = pages.length > 0 && pages[pages.length - 1] < totalPages && pages[pages.length - 1] < totalPages - 1;

  return {
    pages,
    showLeftEllipsis,
    showRightEllipsis
  };
}

export default function DataTableWithPaginationDemo() {
  const pageSize = 5;

  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: pageSize
  });

  const [sorting, setSorting] = React.useState<SortingState>([
    {
      id: 'product_name',
      desc: false
    }
  ]);

  const [data, setData] = React.useState<PaginatedItem[]>([]);

  React.useEffect(() => {
    async function fetchPosts() {
      const res = await fetch('https://cdn.jsdelivr.net/gh/themeselection/fy-assets/assets/json/mobile-stock.json');

      if (!res.ok) {
        throw new Error('Failed to fetch data');
      }

      const items = await res.json();
      const data = await items.data;

      setData([...data, ...data]);
    }

    fetchPosts();
  }, []);

  const table = useReactTable({
    data,
    columns: paginatedColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    enableSortingRemoval: false,
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      sorting,
      pagination
    }
  });

  const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
    currentPage: table.getState().pagination.pageIndex + 1,
    totalPages: table.getPageCount(),
    paginationItemsToDisplay: 5
  });

  return (
    <div className='w-full space-y-4'>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className='hover:bg-transparent'>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id} style={{ width: \`\${header.getSize()}px\` }} className='h-11'>
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <div
                          className={cn(
                            header.column.getCanSort() &&
                              'flex h-full cursor-pointer items-center justify-between gap-2 select-none'
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                          onKeyDown={e => {
                            if (header.column.getCanSort() && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              header.column.getToggleSortingHandler()?.(e);
                            }
                          }}
                          tabIndex={header.column.getCanSort() ? 0 : undefined}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <ChevronUpIcon className='shrink-0 opacity-60' size={16} aria-hidden='true' />,
                            desc: <ChevronDownIcon className='shrink-0 opacity-60' size={16} aria-hidden='true' />
                          }[header.column.getIsSorted() as string] ?? null}
                        </div>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  );
                })}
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
                <TableCell colSpan={paginatedColumns.length} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className='flex items-center justify-between gap-3 max-sm:flex-col'>
        <p className='text-muted-foreground flex-1 text-sm whitespace-nowrap' aria-live='polite'>
          Page <span className='text-foreground'>{table.getState().pagination.pageIndex + 1}</span> of{' '}
          <span className='text-foreground'>{table.getPageCount()}</span>
        </p>

        <div className='grow'>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label='Go to previous page'
                >
                  <ChevronLeftIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>

              {showLeftEllipsis && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              {pages.map(page => {
                const isActive = page === table.getState().pagination.pageIndex + 1;

                return (
                  <PaginationItem key={page}>
                    <Button
                      size='icon'
                      variant={\`\${isActive ? 'outline' : 'ghost'}\`}
                      onClick={() => table.setPageIndex(page - 1)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {page}
                    </Button>
                  </PaginationItem>
                );
              })}

              {showRightEllipsis && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              <PaginationItem>
                <Button
                  size='icon'
                  variant='outline'
                  className='disabled:pointer-events-none disabled:opacity-50'
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label='Go to next page'
                >
                  <ChevronRightIcon size={16} aria-hidden='true' />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>

        <div className='flex flex-1 justify-end'>
          <Select
            value={table.getState().pagination.pageSize.toString()}
            onValueChange={value => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger id='results-per-page' className='w-fit whitespace-nowrap' aria-label='Results per page'>
              <SelectValue placeholder='Select number of results' />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 25, 50].map(pageSize => (
                <SelectItem key={pageSize} value={pageSize.toString()}>
                  {pageSize} / page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// ===== Data Table with Export Functionality =====

type ExportPayment = {
  id: string;
  name: string;
  amount: number;
  status: 'processing' | 'success' | 'failed';
  email: string;
};

const exportPaymentData: ExportPayment[] = [
  {
    id: '1',
    name: 'Shang Chain',
    amount: 699,
    status: 'success',
    email: 'shang07@yahoo.com'
  },
  {
    id: '2',
    name: 'Kevin Lincoln',
    amount: 242,
    status: 'success',
    email: 'kevinli09@gmail.com'
  },
  {
    id: '3',
    name: 'Milton Rose',
    amount: 655,
    status: 'processing',
    email: 'rose96@gmail.com'
  },
  {
    id: '4',
    name: 'Silas Ryan',
    amount: 874,
    status: 'success',
    email: 'silas22@gmail.com'
  },
  {
    id: '5',
    name: 'Ben Tenison',
    amount: 541,
    status: 'failed',
    email: 'bent@hotmail.com'
  },
  {
    id: '6',
    name: 'Alice Cooper',
    amount: 321,
    status: 'processing',
    email: 'alice@email.com'
  },
  {
    id: '7',
    name: 'Bob Johnson',
    amount: 789,
    status: 'success',
    email: 'bob.j@company.com'
  },
  {
    id: '8',
    name: 'Carol Williams',
    amount: 456,
    status: 'processing',
    email: 'carol.w@domain.org'
  }
];

const exportPaymentColumns: ColumnDef<ExportPayment>[] = [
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
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('name')}</div>
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;

      const styles = {
        success:
          'bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5',
        failed:
          'bg-destructive/10 [a&]:hover:bg-destructive/5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive',
        processing:
          'bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:focus-visible:ring-amber-400/40 [a&]:hover:bg-amber-600/5 dark:[a&]:hover:bg-amber-400/5'
      }[status];

      return (
        <Badge className={`rounded-full border-none focus-visible:outline-none ${styles}`}>
          {row.getValue('status')}
        </Badge>
      );
    }
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => <div className='lowercase'>{row.getValue('email')}</div>
  },
  {
    accessorKey: 'amount',
    header: () => <div className='text-right'>Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('amount'));

      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(amount);

      return <div className='text-right font-medium'>{formatted}</div>;
    }
  }
];

const DataTableWithExportDemo = () => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [globalFilter, setGlobalFilter] = React.useState('');

  const table = useReactTable({
    data: exportPaymentData,
    columns: exportPaymentColumns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: 'includesString',
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter
    }
  });

  const exportToCSV = () => {
    const selectedRows = table.getSelectedRowModel().rows;

    const dataToExport =
      selectedRows.length > 0
        ? selectedRows.map(row => row.original)
        : table.getFilteredRowModel().rows.map(row => row.original);

    const csv = Papa.unparse(dataToExport, {
      header: true
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `payments-export-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToExcel = () => {
    const selectedRows = table.getSelectedRowModel().rows;

    const dataToExport =
      selectedRows.length > 0
        ? selectedRows.map(row => row.original)
        : table.getFilteredRowModel().rows.map(row => row.original);

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Payments');

    const cols = [{ wch: 10 }, { wch: 20 }, { wch: 15 }, { wch: 25 }, { wch: 15 }];

    worksheet['!cols'] = cols;

    XLSX.writeFile(workbook, `payments-export-${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const exportToJSON = () => {
    const selectedRows = table.getSelectedRowModel().rows;

    const dataToExport =
      selectedRows.length > 0
        ? selectedRows.map(row => row.original)
        : table.getFilteredRowModel().rows.map(row => row.original);

    const json = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `payments-export-${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className='w-full'>
      <div className='flex justify-between gap-2 pb-4 max-sm:flex-col sm:items-center'>
        <div className='flex items-center space-x-2'>
          <Input
            placeholder='Search all columns...'
            value={globalFilter ?? ''}
            onChange={event => setGlobalFilter(String(event.target.value))}
            className='max-w-sm'
          />
        </div>
        <div className='flex items-center space-x-2'>
          <div className='text-muted-foreground text-sm'>
            {table.getSelectedRowModel().rows.length > 0 && (
              <span className='mr-2'>
                {table.getSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s) selected
              </span>
            )}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='outline' size='sm'>
                <DownloadIcon className='mr-2 h-4 w-4' />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem onClick={exportToCSV}>
                <FileTextIcon className='mr-2 h-4 w-4' />
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={exportToExcel}>
                <FileSpreadsheetIcon className='mr-2 h-4 w-4' />
                Export as Excel
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={exportToJSON}>
                <FileTextIcon className='mr-2 h-4 w-4' />
                Export as JSON
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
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
                <TableCell colSpan={exportPaymentColumns.length} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className='text-muted-foreground mt-4 text-center text-sm'>
        Data table with export functionality (CSV, Excel, JSON)
      </p>
    </div>
  );
};

export const DataTableWithExport: Story = {
  render: () => <DataTableWithExportDemo />,
  parameters: {
    docs: {
      description: {
        story: `Data table with export functionality supporting CSV, Excel, and JSON formats. Exports either selected rows or all filtered data. Features global search filter and row selection.

**Required Dependencies:**
\`\`\`bash
npm install papaparse xlsx
npm install -D @types/papaparse
\`\`\`

Or with pnpm:
\`\`\`bash
pnpm add papaparse xlsx
pnpm add -D @types/papaparse
\`\`\``
      },
      source: {
        code: `'use client'

import { useState } from 'react';
import { DownloadIcon, FileTextIcon, FileSpreadsheetIcon } from '@c4/shad-icons';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

import type { ColumnDef, ColumnFiltersState, SortingState, VisibilityState } from '@tanstack/react-table';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type ExportPayment = {
  id: string;
  name: string;
  amount: number;
  status: 'processing' | 'success' | 'failed';
  email: string;
};

const data: ExportPayment[] = [
  { id: '1', name: 'Shang Chain', amount: 699, status: 'success', email: 'shang07@yahoo.com' },
  { id: '2', name: 'Kevin Lincoln', amount: 242, status: 'success', email: 'kevinli09@gmail.com' },
  { id: '3', name: 'Milton Rose', amount: 655, status: 'processing', email: 'rose96@gmail.com' },
  { id: '4', name: 'Silas Ryan', amount: 874, status: 'success', email: 'silas22@gmail.com' },
  { id: '5', name: 'Ben Tenison', amount: 541, status: 'failed', email: 'bent@hotmail.com' },
  { id: '6', name: 'Alice Cooper', amount: 321, status: 'processing', email: 'alice@email.com' },
  { id: '7', name: 'Bob Johnson', amount: 789, status: 'success', email: 'bob.j@company.com' },
  { id: '8', name: 'Carol Williams', amount: 456, status: 'processing', email: 'carol.w@domain.org' }
];

const columns: ColumnDef<ExportPayment>[] = [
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
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => <div className='font-medium'>{row.getValue('name')}</div>
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      const styles = {
        success: 'bg-green-600/10 text-green-600',
        failed: 'bg-destructive/10 text-destructive',
        processing: 'bg-amber-600/10 text-amber-600'
      }[status];
      return (
        <Badge className={\`rounded-full border-none \${styles}\`}>
          {row.getValue('status')}
        </Badge>
      );
    }
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => <div className='lowercase'>{row.getValue('email')}</div>
  },
  {
    accessorKey: 'amount',
    header: () => <div className='text-right'>Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('amount'));
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(amount);
      return <div className='text-right font-medium'>{formatted}</div>;
    }
  }
];

export default function DataTableWithExportDemo() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [globalFilter, setGlobalFilter] = useState('');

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
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: 'includesString',
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter
    }
  });

  const exportToCSV = () => {
    const selectedRows = table.getSelectedRowModel().rows;
    const dataToExport = selectedRows.length > 0
      ? selectedRows.map(row => row.original)
      : table.getFilteredRowModel().rows.map(row => row.original);

    const csv = Papa.unparse(dataToExport, { header: true });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', \`payments-export-\${new Date().toISOString().split('T')[0]}.csv\`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToExcel = () => {
    const selectedRows = table.getSelectedRowModel().rows;
    const dataToExport = selectedRows.length > 0
      ? selectedRows.map(row => row.original)
      : table.getFilteredRowModel().rows.map(row => row.original);

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Payments');

    const cols = [{ wch: 10 }, { wch: 20 }, { wch: 15 }, { wch: 25 }, { wch: 15 }];
    worksheet['!cols'] = cols;

    XLSX.writeFile(workbook, \`payments-export-\${new Date().toISOString().split('T')[0]}.xlsx\`);
  };

  const exportToJSON = () => {
    const selectedRows = table.getSelectedRowModel().rows;
    const dataToExport = selectedRows.length > 0
      ? selectedRows.map(row => row.original)
      : table.getFilteredRowModel().rows.map(row => row.original);

    const json = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', \`payments-export-\${new Date().toISOString().split('T')[0]}.json\`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className='w-full'>
      <div className='flex justify-between gap-2 pb-4 max-sm:flex-col sm:items-center'>
        <Input
          placeholder='Search all columns...'
          value={globalFilter ?? ''}
          onChange={event => setGlobalFilter(String(event.target.value))}
          className='max-w-sm'
        />
        <div className='flex items-center space-x-2'>
          {table.getSelectedRowModel().rows.length > 0 && (
            <span className='text-muted-foreground text-sm mr-2'>
              {table.getSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s) selected
            </span>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='outline' size='sm'>
                <DownloadIcon className='mr-2 h-4 w-4' />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem onClick={exportToCSV}>
                <FileTextIcon className='mr-2 h-4 w-4' />
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={exportToExcel}>
                <FileSpreadsheetIcon className='mr-2 h-4 w-4' />
                Export as Excel
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={exportToJSON}>
                <FileTextIcon className='mr-2 h-4 w-4' />
                Export as JSON
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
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
    </div>
  );
}`
      }
    }
  }
};

// ===== Editable Data Table =====

type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  progress: number;
};

const initialPersonData: Person[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    status: 'active',
    progress: 75
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    status: 'inactive',
    progress: 45
  },
  {
    id: '3',
    firstName: 'Bob',
    lastName: 'Johnson',
    email: 'bob.johnson@example.com',
    status: 'active',
    progress: 90
  },
  {
    id: '4',
    firstName: 'Alice',
    lastName: 'Brown',
    email: 'alice.brown@example.com',
    status: 'pending',
    progress: 60
  },
  {
    id: '5',
    firstName: 'Charlie',
    lastName: 'Wilson',
    email: 'charlie.wilson@example.com',
    status: 'active',
    progress: 80
  }
];

// Editable cell component for text inputs
const EditableTextCell = ({ getValue, row: { index }, column: { id }, table }: {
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
      onChange={e => setValue(e.target.value)}
      onBlur={onBlur}
      className='focus-visible:ring-ring h-8 w-full border-0 bg-transparent p-1 focus-visible:ring-1'
      aria-label='editable-text-input'
    />
  );
};

// Editable cell component for select inputs
const EditableSelectCell = ({ getValue, row: { index }, column: { id }, table }: {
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
        className='focus:ring-ring h-8 w-full border-0 bg-transparent p-1 focus:ring-1'
        aria-label={`select-status-${id}`}
      >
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
const EditableProgressCell = ({ getValue, row: { index }, column: { id }, table }: {
  getValue: () => unknown;
  row: { index: number };
  column: { id: string };
  table: any;
}) => {
  const initialValue = getValue() as number;
  const [value, setValue] = React.useState(initialValue.toString());

  const onBlur = () => {
    const numValue = parseFloat(value);
    const clampedValue = Math.max(0, Math.min(100, isNaN(numValue) ? initialValue : numValue));

    table.options.meta?.updateData(index, id, clampedValue);
  };

  React.useEffect(() => {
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

// Column definitions with editable cells
const editablePersonColumns: ColumnDef<Person>[] = [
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
    accessorKey: 'firstName',
    header: 'First Name',
    cell: EditableTextCell
  },
  {
    accessorKey: 'lastName',
    header: 'Last Name',
    cell: EditableTextCell
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: EditableTextCell
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: EditableSelectCell
  },
  {
    accessorKey: 'progress',
    header: 'Progress',
    cell: EditableProgressCell
  }
];

const EditableDataTableDemo = () => {
  const [data, setData] = React.useState(() => [...initialPersonData]);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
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
        setData(old =>
          old.map((row, index) => {
            if (index === rowIndex) {
              return {
                ...old[rowIndex]!,
                [columnId]: value
              };
            }

            return row;
          })
        );
      }
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection
    }
  });

  return (
    <div className='w-full space-y-4'>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id} colSpan={header.colSpan}>
                      {header.isPlaceholder ? null : (
                        <div>{flexRender(header.column.columnDef.header, header.getContext())}</div>
                      )}
                    </TableHead>
                  );
                })}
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
                <TableCell colSpan={editablePersonColumns.length} className='h-24 text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className='text-muted-foreground flex items-center justify-between gap-2 text-sm max-md:flex-col'>
        <div>{table.getRowModel().rows.length} rows total</div>
        <div className='flex items-center space-x-2'>
          <Button variant='outline' size='sm' onClick={refreshData}>
            Refresh Data
          </Button>
        </div>
      </div>

      <p className='text-muted-foreground mt-4 text-center text-sm'>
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
        story: "Editable data table with inline editing capabilities. Click on cells to edit text fields, select status from dropdown, or adjust progress values. Features sortable columns, row selection, and a refresh button to reset data."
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

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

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
      <div className='rounded-md border'>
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
}`
      }
    }
  }
};

// Nested Rows Story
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
    cardNumber: "9534 •••• •••• ••84",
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
                    cardNumber: "9534 •••• •••• ••84",
                    assignedLimit: 1000.00,
                    availableLimit: 699.00,
                  },
                  {
                    id: "1-1-1-1-2",
                    accountInfo: "",
                    cardholderName: "David Belman",
                    cardNumber: "9534 •••• •••• ••84",
                    assignedLimit: 1000.00,
                    availableLimit: 750.00,
                  },
                  {
                    id: "1-1-1-1-3",
                    accountInfo: "",
                    cardholderName: "Donna Bowling-Goldey",
                    cardNumber: "9534 •••• •••• ••84",
                    assignedLimit: 1000.00,
                    availableLimit: 1000.00,
                  },
                  {
                    id: "1-1-1-1-4",
                    accountInfo: "",
                    cardholderName: "Erin Burch",
                    cardNumber: "9534 •••• •••• ••84",
                    assignedLimit: 1000.00,
                    availableLimit: 699.00,
                  },
                  {
                    id: "1-1-1-1-5",
                    accountInfo: "",
                    cardholderName: "James Burke",
                    cardNumber: "9534 •••• •••• ••84",
                    assignedLimit: 1000.00,
                    availableLimit: 750.00,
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
            assignedLimit: 25.00,
            availableLimit: 19.60,
            subRows: [
              {
                id: "1-1-2-1",
                accountInfo: "",
                cardholderName: "David Belman",
                cardNumber: "9534 •••• •••• ••84",
                assignedLimit: 1000.00,
                availableLimit: 1000.00,
              },
              {
                id: "1-1-2-2",
                accountInfo: "",
                cardholderName: "Erin Burch",
                cardNumber: "9534 •••• •••• ••84",
                assignedLimit: 1000.00,
                availableLimit: 750.00,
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
    cardNumber: "8765 •••• •••• ••21",
    assignedLimit: 150000.00,
    availableLimit: 145000.00,
  },
  {
    id: "3",
    accountInfo: "Tech Startup Inc",
    cardholderName: "Tech Startup Inc",
    cardNumber: "4532 •••• •••• ••99",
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
            cardNumber: "4532 •••• •••• ••99",
            assignedLimit: 2500.00,
            availableLimit: 1800.00,
          },
          {
            id: "3-1-2",
            accountInfo: "",
            cardholderName: "Michael Chen",
            cardNumber: "4532 •••• •••• ••99",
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
    cardNumber: "6011 •••• •••• ••43",
    assignedLimit: 5000.00,
    availableLimit: 4250.00,
  },
  {
    id: "5",
    accountInfo: "",
    cardholderName: "Emma Wilson",
    cardNumber: "3782 •••• •••• ••67",
    assignedLimit: 3000.00,
    availableLimit: 2900.00,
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
      return <div className="font-mono">{value}</div>;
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
      getSubRows: row => row.subRows,
      state: {
        expanded,
      },
    });

    return (
      <div className="w-full">
        <div className="rounded-md border">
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
                  <TableCell colSpan={nestedRowsColumns.length} className="h-24 text-center">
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
        story: "Hierarchical data table with expandable nested rows showing organizational structure with accounts, departments, and cardholders."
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
    cardNumber: "9534 •••• •••• ••84",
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
                    cardNumber: "9534 •••• •••• ••84",
                    assignedLimit: 1000.00,
                    availableLimit: 699.00,
                  },
                  {
                    id: "1-1-1-1-2",
                    accountInfo: "",
                    cardholderName: "David Belman",
                    cardNumber: "9534 •••• •••• ••84",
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
    cardNumber: "8765 •••• •••• ••21",
    assignedLimit: 150000.00,
    availableLimit: 145000.00,
  },
  {
    id: "3",
    accountInfo: "Tech Startup Inc",
    cardholderName: "Tech Startup Inc",
    cardNumber: "4532 •••• •••• ••99",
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
            cardNumber: "4532 •••• •••• ••99",
            assignedLimit: 2500.00,
            availableLimit: 1800.00,
          },
          {
            id: "3-1-2",
            accountInfo: "",
            cardholderName: "Michael Chen",
            cardNumber: "4532 •••• •••• ••99",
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
    cardNumber: "6011 •••• •••• ••43",
    assignedLimit: 5000.00,
    availableLimit: 4250.00,
  },
  {
    id: "5",
    accountInfo: "",
    cardholderName: "Emma Wilson",
    cardNumber: "3782 •••• •••• ••67",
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
      return <div className="font-mono">{value}</div>;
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
      <div className="rounded-md border">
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
}`
      }
    }
  }
};
