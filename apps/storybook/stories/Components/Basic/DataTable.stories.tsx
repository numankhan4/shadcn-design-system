import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ColumnDef,
  Column,
  RowData,
  type Row,
  type Table as TanStackTable,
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
import {
  arrayMove,
  horizontalListSortingStrategy,
  SortableContext,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Checkbox } from "@c4/reactui/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@c4/reactui/components/ui/table";
import {
  SearchIcon,
  Rows2Icon,
  Rows3Icon,
  Rows4Icon,
  ChevronUpIcon,
  ChevronDownIcon,
  ArrowLeftFromLineIcon,
  ArrowRightFromLineIcon,
  EllipsisIcon,
  PinOffIcon,
  GripVerticalIcon,
  ChevronFirstIcon,
  ChevronLastIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  FileTextIcon,
  FileSpreadsheetIcon,
} from "@c4/shad-icons";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@c4/reactui/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@c4/reactui/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationEllipsis,
} from "@c4/reactui/components/ui/pagination"; 
import { PaginationProGroup, PaginationProInfo, PaginationProNavigation, PaginationProPageSize,PaginationProWithInput } from '../../../components/variants/pagination/pagination-pro';
import { Button } from "@c4/reactui/components/ui/Button";
import { Input } from "@c4/reactui/components/ui/Input";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@c4/reactui/components/ui/avatar";
import { Badge } from "@c4/reactui/components/ui/badge";
import { Label } from "@c4/reactui/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@c4/reactui/components/ui/tooltip";

// Extend TanStack Table types for column meta and table meta
declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: "text" | "range" | "select";
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface TableMeta<TData extends RowData> {
    updateData?: (
      rowIndex: number,
      columnId: string,
      value: string | number
    ) => void;
  }
}

// Utility function for classnames (cn)
function cn(
  ...classes: Array<string | undefined | null | false | Record<string, boolean>>
) {
  return classes
    .map((cls) => {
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
  {
    id: "1",
    name: "Shang Chain",
    amount: 699,
    status: "success",
    email: "shang07@yahoo.com",
  },
  {
    id: "2",
    name: "Kevin Lincoln",
    amount: 242,
    status: "success",
    email: "kevinli09@gmail.com",
  },
  {
    id: "3",
    name: "Milton Rose",
    amount: 655,
    status: "processing",
    email: "rose96@gmail.com",
  },
  {
    id: "4",
    name: "Silas Ryan",
    amount: 874,
    status: "success",
    email: "silas22@gmail.com",
  },
  {
    id: "5",
    name: "Ben Tenison",
    amount: 541,
    status: "failed",
    email: "bent@hotmail.com",
  },
  {
    id: "6",
    name: "Alice Johnson",
    amount: 1250,
    status: "success",
    email: "alice.j@gmail.com",
  },
  {
    id: "7",
    name: "Robert Brown",
    amount: 890,
    status: "processing",
    email: "rbrown@yahoo.com",
  },
  {
    id: "8",
    name: "Emma Davis",
    amount: 445,
    status: "pending",
    email: "emma.davis@hotmail.com",
  },
  {
    id: "9",
    name: "Michael Wilson",
    amount: 1680,
    status: "success",
    email: "mwilson99@gmail.com",
  },
  {
    id: "10",
    name: "Sarah Martinez",
    amount: 320,
    status: "failed",
    email: "smartinez@yahoo.com",
  },
  {
    id: "11",
    name: "David Garcia",
    amount: 756,
    status: "success",
    email: "dgarcia@gmail.com",
  },
  {
    id: "12",
    name: "Jennifer Lopez",
    amount: 995,
    status: "processing",
    email: "jlopez@hotmail.com",
  },
  {
    id: "13",
    name: "James Rodriguez",
    amount: 2100,
    status: "success",
    email: "jrodriguez@gmail.com",
  },
  {
    id: "14",
    name: "Patricia Lee",
    amount: 478,
    status: "pending",
    email: "plee88@yahoo.com",
  },
  {
    id: "15",
    name: "Christopher White",
    amount: 1340,
    status: "success",
    email: "cwhite@gmail.com",
  },
  {
    id: "16",
    name: "Linda Harris",
    amount: 620,
    status: "failed",
    email: "lharris@hotmail.com",
  },
  {
    id: "17",
    name: "Daniel Clark",
    amount: 880,
    status: "processing",
    email: "dclark@yahoo.com",
  },
  {
    id: "18",
    name: "Barbara Lewis",
    amount: 1150,
    status: "success",
    email: "blewis@gmail.com",
  },
  {
    id: "19",
    name: "Matthew Walker",
    amount: 395,
    status: "pending",
    email: "mwalker@hotmail.com",
  },
  {
    id: "20",
    name: "Elizabeth Hall",
    amount: 1890,
    status: "success",
    email: "ehall@yahoo.com",
  },
  {
    id: "21",
    name: "Anthony Allen",
    amount: 740,
    status: "processing",
    email: "aallen@gmail.com",
  },
  {
    id: "22",
    name: "Jessica Young",
    amount: 560,
    status: "failed",
    email: "jyoung@hotmail.com",
  },
  {
    id: "23",
    name: "Mark King",
    amount: 1420,
    status: "success",
    email: "mking@yahoo.com",
  },
  {
    id: "24",
    name: "Nancy Wright",
    amount: 925,
    status: "pending",
    email: "nwright@gmail.com",
  },
  {
    id: "25",
    name: "Steven Scott",
    amount: 1780,
    status: "success",
    email: "sscott@hotmail.com",
  },
  {
    id: "26",
    name: "Karen Green",
    amount: 485,
    status: "processing",
    email: "kgreen@yahoo.com",
  },
  {
    id: "27",
    name: "Brian Baker",
    amount: 1095,
    status: "success",
    email: "bbaker@gmail.com",
  },
  {
    id: "28",
    name: "Lisa Adams",
    amount: 670,
    status: "failed",
    email: "ladams@hotmail.com",
  },
  {
    id: "29",
    name: "Thomas Nelson",
    amount: 1540,
    status: "success",
    email: "tnelson@yahoo.com",
  },
  {
    id: "30",
    name: "Sandra Carter",
    amount: 820,
    status: "pending",
    email: "scarter@gmail.com",
  },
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
        checked={
          row.getIsSelected()
            ? true
            : row.getIsSomeSelected()
            ? "indeterminate"
            : false
        }
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("name")}</div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("status")}</div>
    ),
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

// DebouncedInput component for better filter performance
function DebouncedInput({
  value: initialValue,
  onChange,
  debounce = 500,
  ...props
}: {
  value: string | number;
  onChange: (value: string | number) => void;
  debounce?: number;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange">) {
  const [value, setValue] = React.useState(initialValue);

  React.useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value);
    }, debounce);

    return () => clearTimeout(timeout);
  }, [value, debounce, onChange]);

  return (
    <Input
      {...props}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className={`bg-background dark:bg-background ${props.className || ''}`}
    />
  );
}

interface DataTableDemoProps {
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  enableRowSelection?: boolean;
  enableColumnVisibility?: boolean;
  bordered?: boolean;
  striped?: boolean;
  hoverable?: boolean;
}

function DataTableDemo({
  enableSorting = true,
  enableFiltering = true,
  enablePagination = true,
  enableRowSelection = true,
  enableColumnVisibility = true,
  bordered = true,
  striped = false,
  hoverable = true,
}: DataTableDemoProps = {}) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 1,
    pageSize: 3,
  });
  const [search, setSearch] = React.useState("");

  // Memoize data to prevent table resets
  const memoizedData = React.useMemo(() => data, []);

  // Create column definitions with proper memoization
  const columns = React.useMemo<ColumnDef<Payment>[]>(
    () => [
      ...(enableRowSelection
        ? [
            {
              id: "select",
              header: ({ table }: { table: TanStackTable<Payment> }) => (
                <div className="flex items-center">
                  <Checkbox
                    checked={
                      table.getIsAllPageRowsSelected()
                        ? true
                        : table.getIsSomePageRowsSelected()
                        ? "indeterminate"
                        : false
                    }
                    onCheckedChange={(value) =>
                      table.toggleAllPageRowsSelected(!!value)
                    }
                    aria-label="Select all"
                    className="w-4 h-4"
                  />
                </div>
              ),
              cell: ({ row }: { row: Row<Payment> }) => (
                <div className="flex items-center">
                  <Checkbox
                    checked={
                      row.getIsSelected()
                        ? true
                        : row.getIsSomeSelected()
                        ? "indeterminate"
                        : false
                    }
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                    className="w-4 h-4"
                  />
                </div>
              ),
              enableSorting: false,
              enableHiding: false,
              size: 40,
              minSize: 40,
              maxSize: 40,
            },
          ]
        : []),
      {
        accessorKey: "name",
        header: ({ column }) => {
          return (
            <div
              className={cn(
                "flex items-center gap-1",
                enableSorting &&
                  column.getCanSort() &&
                  "cursor-pointer select-none"
              )}
              onClick={
                enableSorting ? column.getToggleSortingHandler() : undefined
              }
              title={
                enableSorting && column.getCanSort()
                  ? column.getNextSortingOrder() === "asc"
                    ? "Sort ascending"
                    : column.getNextSortingOrder() === "desc"
                    ? "Sort descending"
                    : "Clear sort"
                  : undefined
              }
            >
              <span>Name</span>
              {enableSorting && (
                <>
                  {column.getIsSorted() === "asc" ? (
                    <ChevronUpIcon className="h-4 w-4" />
                  ) : column.getIsSorted() === "desc" ? (
                    <ChevronDownIcon className="h-4 w-4" />
                  ) : null}
                </>
              )}
            </div>
          );
        },
        cell: ({ row }) => (
          <div className="font-medium">{row.getValue("name")}</div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <div className="capitalize">{row.getValue("status")}</div>
        ),
      },
      {
        accessorKey: "email",
        header: "Email",
        cell: ({ row }) => (
          <div className="lowercase">{row.getValue("email")}</div>
        ),
      },
      {
        accessorKey: "amount",
        header: ({ column }) => {
          return (
            <div
              className={cn(
                "flex items-center justify-end gap-1",
                enableSorting &&
                  column.getCanSort() &&
                  "cursor-pointer select-none"
              )}
              onClick={
                enableSorting ? column.getToggleSortingHandler() : undefined
              }
              title={
                enableSorting && column.getCanSort()
                  ? column.getNextSortingOrder() === "asc"
                    ? "Sort ascending"
                    : column.getNextSortingOrder() === "desc"
                    ? "Sort descending"
                    : "Clear sort"
                  : undefined
              }
            >
              <span>Amount</span>
              {enableSorting && (
                <>
                  {column.getIsSorted() === "asc" ? (
                    <ChevronUpIcon className="h-4 w-4" />
                  ) : column.getIsSorted() === "desc" ? (
                    <ChevronDownIcon className="h-4 w-4" />
                  ) : null}
                </>
              )}
            </div>
          );
        },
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
    [enableRowSelection, enableSorting]
  );

  const table = useReactTable({
    data: memoizedData,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: enablePagination
      ? getPaginationRowModel()
      : undefined,
    getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
    getFilteredRowModel: enableFiltering ? getFilteredRowModel() : undefined,
    getFacetedRowModel: enableFiltering ? getFacetedRowModel() : undefined,
    getFacetedUniqueValues: enableFiltering
      ? getFacetedUniqueValues()
      : undefined,
    getFacetedMinMaxValues: enableFiltering
      ? getFacetedMinMaxValues()
      : undefined,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    enableSorting: enableSorting, // Global sorting control
    enableFilters: enableFiltering, // Global filtering control
    enableColumnFilters: enableFiltering, // Enable column-level filters
    autoResetPageIndex: false, // Prevent auto-reset of page index
    autoResetExpanded: false, // Prevent auto-reset of expanded state
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination,
    },
  });

  // Official TanStack pattern: filter columns that can be hidden
  const columnList = table.getAllColumns().filter((col) => col.getCanHide());
  const filteredColumns = search
    ? columnList.filter((col) =>
        col.id.toLowerCase().includes(search.toLowerCase())
      )
    : columnList;

  return (
    <div className="w-full space-y-4">
      {(enableFiltering || enableColumnVisibility) && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          {enableFiltering && table.getColumn("name")?.getCanFilter() && (
            <Input
              placeholder="Filter by name..."
              value={
                (table.getColumn("name")?.getFilterValue() as string) ?? ""
              }
              onChange={(e) =>
                table.getColumn("name")?.setFilterValue(e.target.value)
              }
              className="w-full sm:w-48 h-9"
            />
          )}
          {enableColumnVisibility && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full sm:w-auto h-9">
                  Columns <ChevronDownIcon className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-2">
                  <Input
                    placeholder="Search columns..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="mb-2 h-8 text-sm"
                  />
                  <div className="flex items-center gap-2 mb-2">
                    <Checkbox
                      checked={table.getIsAllColumnsVisible()}
                      onCheckedChange={(value) =>
                        table.toggleAllColumnsVisible(!!value)
                      }
                      aria-label="Toggle all columns"
                    />
                    <span className="text-sm font-medium">Select All</span>
                  </div>
                  <div className="max-h-40 overflow-y-auto">
                    {filteredColumns.map((col) => (
                      <div
                        key={col.id}
                        className="flex items-center gap-2 py-1.5"
                      >
                        <Checkbox
                          checked={table.getColumn(col.id)?.getIsVisible()}
                          onCheckedChange={(value) =>
                            table.getColumn(col.id)?.toggleVisibility(!!value)
                          }
                          aria-label={`Toggle ${col.id} column`}
                        />
                        <span className="capitalize text-sm">{col.id}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      )}

      <div className={cn(bordered && "rounded-md border overflow-hidden")}>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header, index) => (
                  <TableHead 
                    key={header.id} 
                    className={cn(
                      "bg-muted/50 text-xs sm:text-sm font-medium",
                      index === 0 && "first:rounded-tl-md",
                      index === headerGroup.headers.length - 1 && "last:rounded-tr-md"
                    )}
                  >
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
              table.getRowModel().rows.map((row, index) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className={cn(
                    !hoverable && "hover:bg-transparent",
                    striped && index % 2 === 0 && "bg-muted/30"
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="text-xs sm:text-sm">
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
                  colSpan={columns.length}
                  className="h-24 text-center text-xs sm:text-sm"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {enablePagination && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center justify-between">
          {enableRowSelection && (
            <div className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left order-2 sm:order-1">
              {table.getFilteredSelectedRowModel().rows.length} of{" "}
              {table.getFilteredRowModel().rows.length} row(s) selected.
            </div>
          )}
          <div className="order-1 sm:order-2">
            <PaginationProWithInput
              currentPage={table.getState().pagination.pageIndex + 1}
              totalPages={table.getPageCount()}
              onPageChange={page => table.setPageIndex(page - 1)}
              pageSize={table.getState().pagination.pageSize}
              totalItems={table.getFilteredRowModel().rows.length}
              pageSizes={[3, 5, 10, 20, 50]}
              onPageSizeChange={size => table.setPageSize(size)}
            />
          </div>
        </div>
      )}

      <p className="text-muted-foreground text-center text-sm">
        Default data table
      </p>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Basic/DataTable",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Data table examples from shadcn/ui documentation with various features like sorting, filtering, column visibility, and density controls.",
      },
    },
  },
  argTypes: {
    enableSorting: {
      control: "boolean",
      description: "Enable sorting functionality",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    enableFiltering: {
      control: "boolean",
      description: "Enable filtering functionality",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    enablePagination: {
      control: "boolean",
      description: "Enable pagination functionality",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    enableRowSelection: {
      control: "boolean",
      description: "Enable row selection with checkboxes",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    enableColumnVisibility: {
      control: "boolean",
      description: "Enable column visibility toggle",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    bordered: {
      control: "boolean",
      description: "Add border around the table",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    striped: {
      control: "boolean",
      description: "Add striped rows for better readability",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    hoverable: {
      control: "boolean",
      description: "Highlight row on hover",
      table: {
        defaultValue: { summary: "true" },
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    return <DataTableDemo 
      enableSorting={args.enableSorting}
      enableFiltering={args.enableFiltering}
      enablePagination={args.enablePagination}
      enableRowSelection={args.enableRowSelection}
      enableColumnVisibility={args.enableColumnVisibility}
      bordered={args.bordered}
      striped={args.striped}
      hoverable={args.hoverable}
    />;
  },
  args: {
    enableSorting: true,
    enableFiltering: true,
    enablePagination: true,
    enableRowSelection: true,
    enableColumnVisibility: true,
    bordered: true,
    striped: false,
    hoverable: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default data table example with sorting, filtering, pagination, column visibility, and row selection.",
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
import { Checkbox } from '@c4/reactui/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui/components/ui/table';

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
      <div className="rounded-md border overflow-hidden">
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
}`,
      },
    },
  },
};

// ===== Comprehensive Data Table with All Features =====

type ComprehensiveEmployee = {
  id: string;
  employee: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  salary: number;
  status: "Active" | "Inactive" | "On Leave";
  startDate: string;
  performance: number;
  location: string;
  team: string;
  manager: string;
  isSeparator?: boolean;
  separatorLabel?: string;
  projects?: {
    name: string;
    role: string;
    status: string;
    budget: string;
  }[];
  subRows?: ComprehensiveEmployee[];
};

const comprehensiveData: ComprehensiveEmployee[] = [
  {
    id: "sep-1",
    employee: "",
    position: "",
    department: "Engineering Department",
    email: "",
    phone: "",
    salary: 0,
    status: "Active",
    startDate: "",
    performance: 0,
    location: "",
    team: "",
    manager: "",
    isSeparator: true,
    separatorLabel: "Engineering Department",
  },
  {
    id: "1",
    employee: "Sarah Johnson",
    position: "Senior Software Engineer",
    department: "Engineering",
    email: "sarah.johnson@company.com",
    phone: "+1 (555) 123-4567",
    salary: 125000,
    status: "Active",
    startDate: "Jan 15, 2020",
    performance: 95,
    location: "San Francisco, CA",
    team: "Backend Team",
    manager: "John Doe",
    projects: [
      {
        name: "Cloud Migration",
        role: "Tech Lead",
        status: "Active",
        budget: "$500,000",
      },
      {
        name: "API Gateway",
        role: "Developer",
        status: "Active",
        budget: "$250,000",
      },
    ],
    subRows: [
      {
        id: "1-1",
        employee: "Junior Dev 1",
        position: "Junior Developer",
        department: "Engineering",
        email: "junior1@company.com",
        phone: "+1 (555) 111-1111",
        salary: 75000,
        status: "Active",
        startDate: "Jun 10, 2023",
        performance: 82,
        location: "San Francisco, CA",
        team: "Backend Team",
        manager: "Sarah Johnson",
      },
    ],
  },
  {
    id: "2",
    employee: "Michael Chen",
    position: "DevOps Engineer",
    department: "Engineering",
    email: "michael.chen@company.com",
    phone: "+1 (555) 234-5678",
    salary: 115000,
    status: "Active",
    startDate: "Mar 22, 2019",
    performance: 88,
    location: "Austin, TX",
    team: "Infrastructure",
    manager: "John Doe",
    projects: [
      {
        name: "CI/CD Pipeline",
        role: "Lead Engineer",
        status: "Active",
        budget: "$300,000",
      },
    ],
  },
  {
    id: "3",
    employee: "Kevin Martinez",
    position: "Full Stack Developer",
    department: "Engineering",
    email: "kevin.martinez@company.com",
    phone: "+1 (555) 234-1111",
    salary: 110000,
    status: "Active",
    startDate: "Aug 05, 2021",
    performance: 91,
    location: "Denver, CO",
    team: "Backend Team",
    manager: "John Doe",
    projects: [
      {
        name: "Customer Portal",
        role: "Developer",
        status: "Active",
        budget: "$200,000",
      },
    ],
  },
  {
    id: "4",
    employee: "Rachel Thompson",
    position: "Frontend Engineer",
    department: "Engineering",
    email: "rachel.thompson@company.com",
    phone: "+1 (555) 234-2222",
    salary: 105000,
    status: "Active",
    startDate: "May 12, 2022",
    performance: 89,
    location: "Portland, OR",
    team: "Frontend Team",
    manager: "John Doe",
    projects: [
      {
        name: "Mobile App",
        role: "Lead Developer",
        status: "Active",
        budget: "$350,000",
      },
    ],
  },
  {
    id: "5",
    employee: "Daniel Lee",
    position: "QA Engineer",
    department: "Engineering",
    email: "daniel.lee@company.com",
    phone: "+1 (555) 234-3333",
    salary: 95000,
    status: "Active",
    startDate: "Feb 18, 2021",
    performance: 86,
    location: "Seattle, WA",
    team: "QA Team",
    manager: "John Doe",
    projects: [],
  },
  {
    id: "6",
    employee: "Jessica Brown",
    position: "Backend Engineer",
    department: "Engineering",
    email: "jessica.brown@company.com",
    phone: "+1 (555) 234-4444",
    salary: 112000,
    status: "Inactive",
    startDate: "Oct 22, 2020",
    performance: 75,
    location: "Austin, TX",
    team: "Backend Team",
    manager: "John Doe",
    projects: [],
  },
  {
    id: "sep-2",
    employee: "",
    position: "",
    department: "Product & Design",
    email: "",
    phone: "",
    salary: 0,
    status: "Active",
    startDate: "",
    performance: 0,
    location: "",
    team: "",
    manager: "",
    isSeparator: true,
    separatorLabel: "Product & Design",
  },
  {
    id: "7",
    employee: "Emily Rodriguez",
    position: "UX Designer",
    department: "Design",
    email: "emily.rodriguez@company.com",
    phone: "+1 (555) 345-6789",
    salary: 95000,
    status: "Active",
    startDate: "Jul 08, 2021",
    performance: 92,
    location: "New York, NY",
    team: "Design Team",
    manager: "Lisa Chen",
    projects: [
      {
        name: "Design System v2",
        role: "Lead Designer",
        status: "Active",
        budget: "$180,000",
      },
      {
        name: "User Research",
        role: "Researcher",
        status: "Inactive",
        budget: "$50,000",
      },
    ],
  },
  {
    id: "8",
    employee: "James Wilson",
    position: "Product Manager",
    department: "Product",
    email: "james.wilson@company.com",
    phone: "+1 (555) 456-7890",
    salary: 135000,
    status: "On Leave",
    startDate: "Nov 12, 2020",
    performance: 85,
    location: "Seattle, WA",
    team: "Product Team",
    manager: "Lisa Chen",
    projects: [],
  },
  {
    id: "9",
    employee: "Sophie Anderson",
    position: "UI Designer",
    department: "Design",
    email: "sophie.anderson@company.com",
    phone: "+1 (555) 345-1111",
    salary: 88000,
    status: "Active",
    startDate: "Jan 20, 2022",
    performance: 90,
    location: "Los Angeles, CA",
    team: "Design Team",
    manager: "Lisa Chen",
    projects: [
      {
        name: "Brand Refresh",
        role: "Designer",
        status: "Active",
        budget: "$100,000",
      },
    ],
  },
  {
    id: "10",
    employee: "Nathan Carter",
    position: "Product Owner",
    department: "Product",
    email: "nathan.carter@company.com",
    phone: "+1 (555) 456-1111",
    salary: 128000,
    status: "Active",
    startDate: "Mar 10, 2019",
    performance: 88,
    location: "Boston, MA",
    team: "Product Team",
    manager: "Lisa Chen",
    projects: [
      {
        name: "Feature Roadmap",
        role: "Owner",
        status: "Active",
        budget: "$80,000",
      },
    ],
  },
  {
    id: "11",
    employee: "Olivia Harris",
    position: "UX Researcher",
    department: "Design",
    email: "olivia.harris@company.com",
    phone: "+1 (555) 345-2222",
    salary: 92000,
    status: "Active",
    startDate: "Jun 15, 2021",
    performance: 93,
    location: "Chicago, IL",
    team: "Design Team",
    manager: "Lisa Chen",
    projects: [
      {
        name: "User Testing",
        role: "Lead Researcher",
        status: "Active",
        budget: "$60,000",
      },
    ],
  },
  {
    id: "sep-3",
    employee: "",
    position: "",
    department: "Business Operations",
    email: "",
    phone: "",
    salary: 0,
    status: "Active",
    startDate: "",
    performance: 0,
    location: "",
    team: "",
    manager: "",
    isSeparator: true,
    separatorLabel: "Business Operations",
  },
  {
    id: "12",
    employee: "Lisa Anderson",
    position: "Marketing Director",
    department: "Marketing",
    email: "lisa.anderson@company.com",
    phone: "+1 (555) 567-8901",
    salary: 145000,
    status: "Active",
    startDate: "Feb 03, 2018",
    performance: 90,
    location: "Los Angeles, CA",
    team: "Marketing",
    manager: "CEO",
    projects: [
      {
        name: "Q4 Campaign",
        role: "Director",
        status: "Active",
        budget: "$1,200,000",
      },
    ],
  },
  {
    id: "13",
    employee: "David Kim",
    position: "Data Analyst",
    department: "Analytics",
    email: "david.kim@company.com",
    phone: "+1 (555) 678-9012",
    salary: 85000,
    status: "Active",
    startDate: "Sep 18, 2022",
    performance: 87,
    location: "Chicago, IL",
    team: "Analytics",
    manager: "Lisa Anderson",
    projects: [
      {
        name: "Analytics Dashboard",
        role: "Analyst",
        status: "Active",
        budget: "$120,000",
      },
    ],
  },
  {
    id: "14",
    employee: "Amanda Foster",
    position: "HR Manager",
    department: "Human Resources",
    email: "amanda.foster@company.com",
    phone: "+1 (555) 789-0123",
    salary: 105000,
    status: "Inactive",
    startDate: "Apr 25, 2019",
    performance: 78,
    location: "Boston, MA",
    team: "HR",
    manager: "CEO",
    projects: [],
  },
  {
    id: "15",
    employee: "Robert Taylor",
    position: "Sales Executive",
    department: "Sales",
    email: "robert.taylor@company.com",
    phone: "+1 (555) 890-1234",
    salary: 98000,
    status: "Active",
    startDate: "Jun 30, 2021",
    performance: 94,
    location: "Miami, FL",
    team: "Sales",
    manager: "CEO",
    projects: [
      {
        name: "Enterprise Sales",
        role: "Account Exec",
        status: "Active",
        budget: "$2,000,000",
      },
    ],
  },
  {
    id: "16",
    employee: "Thomas Garcia",
    position: "Marketing Manager",
    department: "Marketing",
    email: "thomas.garcia@company.com",
    phone: "+1 (555) 567-1111",
    salary: 98000,
    status: "Active",
    startDate: "Dec 01, 2020",
    performance: 85,
    location: "San Diego, CA",
    team: "Marketing",
    manager: "Lisa Anderson",
    projects: [
      {
        name: "Social Media",
        role: "Manager",
        status: "Active",
        budget: "$150,000",
      },
    ],
  },
  {
    id: "17",
    employee: "Isabella Rodriguez",
    position: "Content Strategist",
    department: "Marketing",
    email: "isabella.rodriguez@company.com",
    phone: "+1 (555) 567-2222",
    salary: 82000,
    status: "Active",
    startDate: "Jul 14, 2022",
    performance: 89,
    location: "Austin, TX",
    team: "Marketing",
    manager: "Lisa Anderson",
    projects: [],
  },
  {
    id: "18",
    employee: "Christopher White",
    position: "Sales Manager",
    department: "Sales",
    email: "christopher.white@company.com",
    phone: "+1 (555) 890-2222",
    salary: 115000,
    status: "Active",
    startDate: "Jan 08, 2019",
    performance: 92,
    location: "New York, NY",
    team: "Sales",
    manager: "CEO",
    projects: [
      {
        name: "Sales Training",
        role: "Lead",
        status: "Active",
        budget: "$75,000",
      },
    ],
  },
  {
    id: "19",
    employee: "Sophia Martinez",
    position: "Business Analyst",
    department: "Analytics",
    email: "sophia.martinez@company.com",
    phone: "+1 (555) 678-2222",
    salary: 90000,
    status: "Active",
    startDate: "May 22, 2021",
    performance: 88,
    location: "Denver, CO",
    team: "Analytics",
    manager: "Lisa Anderson",
    projects: [
      {
        name: "Market Research",
        role: "Analyst",
        status: "Active",
        budget: "$90,000",
      },
    ],
  },
  {
    id: "20",
    employee: "Matthew Johnson",
    position: "HR Coordinator",
    department: "Human Resources",
    email: "matthew.johnson@company.com",
    phone: "+1 (555) 789-2222",
    salary: 68000,
    status: "Active",
    startDate: "Sep 30, 2022",
    performance: 84,
    location: "Phoenix, AZ",
    team: "HR",
    manager: "Amanda Foster",
    projects: [],
  },
  {
    id: "21",
    employee: "Ava Thompson",
    position: "Senior Sales Rep",
    department: "Sales",
    email: "ava.thompson@company.com",
    phone: "+1 (555) 890-3333",
    salary: 105000,
    status: "On Leave",
    startDate: "Feb 14, 2020",
    performance: 80,
    location: "Dallas, TX",
    team: "Sales",
    manager: "Christopher White",
    projects: [],
  },
  {
    id: "22",
    employee: "Ethan Davis",
    position: "Financial Analyst",
    department: "Analytics",
    email: "ethan.davis@company.com",
    phone: "+1 (555) 678-3333",
    salary: 92000,
    status: "Active",
    startDate: "Apr 11, 2021",
    performance: 91,
    location: "Charlotte, NC",
    team: "Analytics",
    manager: "Lisa Anderson",
    projects: [
      {
        name: "Budget Planning",
        role: "Analyst",
        status: "Active",
        budget: "$50,000",
      },
    ],
  },
  {
    id: "23",
    employee: "Mia Wilson",
    position: "Recruitment Specialist",
    department: "Human Resources",
    email: "mia.wilson@company.com",
    phone: "+1 (555) 789-3333",
    salary: 72000,
    status: "Active",
    startDate: "Nov 05, 2021",
    performance: 87,
    location: "Atlanta, GA",
    team: "HR",
    manager: "Amanda Foster",
    projects: [],
  },
  {
    id: "24",
    employee: "William Brown",
    position: "SEO Specialist",
    department: "Marketing",
    email: "william.brown@company.com",
    phone: "+1 (555) 567-3333",
    salary: 79000,
    status: "Active",
    startDate: "Aug 19, 2022",
    performance: 86,
    location: "Tampa, FL",
    team: "Marketing",
    manager: "Thomas Garcia",
    projects: [
      {
        name: "SEO Optimization",
        role: "Specialist",
        status: "Active",
        budget: "$65,000",
      },
    ],
  },
  {
    id: "25",
    employee: "Charlotte Garcia",
    position: "Customer Success Manager",
    department: "Sales",
    email: "charlotte.garcia@company.com",
    phone: "+1 (555) 890-4444",
    salary: 95000,
    status: "Active",
    startDate: "Mar 28, 2020",
    performance: 93,
    location: "San Francisco, CA",
    team: "Sales",
    manager: "Christopher White",
    projects: [
      {
        name: "Client Retention",
        role: "Manager",
        status: "Active",
        budget: "$110,000",
      },
    ],
  },
];

// Draggable header component
const DraggableTableHead = ({ header, table }: { header: any; table: any }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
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
      colSpan={header.colSpan}
      style={style}
      className="relative bg-muted/50 text-xs sm:text-sm font-medium"
    >
      <div className="flex items-center gap-2">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded"
          aria-label="Drag to reorder column"
        >
          <GripVerticalIcon className="h-4 w-4 text-muted-foreground" />
        </button>
        {header.isPlaceholder
          ? null
          : flexRender(header.column.columnDef.header, header.getContext())}
      </div>
    </TableHead>
  );
};

const ComprehensiveDataTableDemo = () => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [expanded, setExpanded] = React.useState({});
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [data, setData] = React.useState(comprehensiveData);
  const [editingCell, setEditingCell] = React.useState<{
    rowId: string;
    columnId: string;
  } | null>(null);
  const [columnOrder, setColumnOrder] = React.useState<string[]>([
    "expander",
    "employee",
    "position",
    "department",
    "status",
    "performance",
    "salary",
    "location",
    "team",
    "manager",
    "startDate",
  ]);
  const [search, setSearch] = React.useState("");

  const comprehensiveColumns: ColumnDef<ComprehensiveEmployee>[] = [
    {
      id: "expander",
      header: () => null,
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        const canExpand = row.getCanExpand();
        if (
          !canExpand &&
          (!row.original.projects || row.original.projects.length === 0)
        ) {
          return <div className="w-8"></div>;
        }
        return (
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
        );
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "employee",
      header: ({ column }) => {
        return (
          <button
            className="flex items-center gap-1 hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Employee
            {column.getIsSorted() === "asc" ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ChevronDownIcon className="h-4 w-4" />
            ) : null}
          </button>
        );
      },
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        const isEditing =
          editingCell?.rowId === row.id && editingCell?.columnId === "employee";
        return (
          <div className="flex flex-col gap-0.5">
            {isEditing ? (
              <input
                autoFocus
                type="text"
                defaultValue={row.getValue("employee")}
                onBlur={(e) => {
                  const newData = data.map((item) =>
                    item.id === row.original.id
                      ? { ...item, employee: e.target.value }
                      : item
                  );
                  setData(newData);
                  setEditingCell(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.currentTarget.blur();
                  }
                }}
                className="w-full px-2 py-1 border rounded text-sm"
              />
            ) : (
              <>
                <div
                  className="font-semibold cursor-pointer hover:text-blue-600"
                  onClick={() =>
                    setEditingCell({ rowId: row.id, columnId: "employee" })
                  }
                  title="Click to edit"
                >
                  {row.getValue("employee")}
                </div>
                <div className="text-xs text-muted-foreground">
                  {row.original.email}
                </div>
              </>
            )}
          </div>
        );
      },
      filterFn: (row, id, value) => {
        if (row.original.isSeparator) return true;
        const cellValue = row.getValue(id) as string;
        return cellValue.toLowerCase().includes(value.toLowerCase());
      },
    },
    {
      accessorKey: "position",
      header: "Position",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        const isEditing =
          editingCell?.rowId === row.id && editingCell?.columnId === "position";
        return isEditing ? (
          <input
            autoFocus
            type="text"
            defaultValue={row.getValue("position")}
            onBlur={(e) => {
              const newData = data.map((item) =>
                item.id === row.original.id
                  ? { ...item, position: e.target.value }
                  : item
              );
              setData(newData);
              setEditingCell(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.currentTarget.blur();
              }
            }}
            className="w-full px-2 py-1 border rounded text-sm"
          />
        ) : (
          <div
            className="font-medium cursor-pointer hover:text-blue-600"
            onClick={() =>
              setEditingCell({ rowId: row.id, columnId: "position" })
            }
            title="Click to edit"
          >
            {row.getValue("position")}
          </div>
        );
      },
    },
    {
      accessorKey: "department",
      header: "Department",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        const dept = row.getValue("department") as string;
        const colors: Record<string, string> = {
          Engineering: "bg-accent text-primary-alt",
          Product: "bg-opacity-info-10 text-info-alt",
          Design: "bg-opacity-destructive-10 text-destructive-alt",
          Marketing: "bg-opacity-warning-10 text-warning-alt",
          Sales: "bg-opacity-secondary-10 text-forground",
          Analytics: "bg-cyan-100 text-cyan-700",
          "Human Resources": "bg-yellow-100 text-yellow-700",
        };
        return (
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              colors[dept] || "bg-gray-100 text-gray-700"
            }`}
          >
            {dept}
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        const status = row.getValue("status") as string;
        const statusColors: Record<string, string> = {
          Active: "text-success-alt bg-opacity-success-10",
          Inactive: "text-destructive-alt bg-opacity-destructive-10",
          "On Leave": "text-warning-alt bg-opacity-warning-10",
        };
        return (
          <span
            className={`inline-flex items-center rounded-sm px-2 py-1 text-xs font-medium ${statusColors[status]}`}
          >
            {status}
          </span>
        );
      },
      filterFn: (row, id, value) => {
        return value.includes(row.getValue(id));
      },
    },
    {
      accessorKey: "salary",
      header: ({ column }) => {
        return (
          <button
            className="flex items-center gap-1 hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Salary
            {column.getIsSorted() === "asc" ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ChevronDownIcon className="h-4 w-4" />
            ) : null}
          </button>
        );
      },
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        const amount = parseFloat(row.getValue("salary"));
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount);
        return <div className="font-semibold">{formatted}</div>;
      },
    },
    {
      accessorKey: "performance",
      header: "Performance",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        const score = row.getValue("performance") as number;
        const getColor = (score: number) => {
          if (score >= 90) return "bg-green-500";
          if (score >= 80) return "bg-blue-500";
          if (score >= 70) return "bg-yellow-500";
          return "bg-red-500";
        };
        return (
          <div className="flex items-center gap-2">
            <div className="w-full bg-gray-200 rounded-full h-2 max-w-[100px]">
              <div
                className={`h-2 rounded-full ${getColor(score)}`}
                style={{ width: `${score}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium min-w-[35px]">{score}%</span>
          </div>
        );
      },
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        return (
          <div className="flex flex-col gap-0.5">
            <div className="text-sm">{row.getValue("location")}</div>
            <div className="text-xs text-muted-foreground">
              {row.original.phone}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "team",
      header: "Team",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        return <div className="text-sm">{row.getValue("team")}</div>;
      },
    },
    {
      accessorKey: "manager",
      header: "Manager",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        return <div className="text-sm">{row.getValue("manager")}</div>;
      },
    },
    {
      accessorKey: "startDate",
      header: "Start Date",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null;
        return <div className="text-sm">{row.getValue("startDate")}</div>;
      },
    },
  ];

  const table = useReactTable({
    data,
    columns: comprehensiveColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    onExpandedChange: setExpanded,
    onColumnOrderChange: setColumnOrder,
    getSubRows: (row) => row.subRows,
    getRowCanExpand: (row) =>
      !!row.subRows?.length ||
      (!!row.original.projects && row.original.projects.length > 0),
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      pagination,
      expanded,
      columnOrder,
    },
  });

  // Get unique status values for filter
  const statusOptions = Array.from(
    new Set(
      comprehensiveData
        .filter((item) => !item.isSeparator)
        .map((item) => item.status)
    )
  );

  // Export functionality
  const exportToCSV = () => {
    const headers = [
      "Employee",
      "Position",
      "Department",
      "Email",
      "Phone",
      "Salary",
      "Status",
      "Start Date",
      "Performance",
      "Location",
      "Team",
      "Manager",
    ];
    const rows = data
      .filter((row) => !row.isSeparator)
      .map((row) => [
        row.employee,
        row.position,
        row.department,
        row.email,
        row.phone,
        row.salary.toString(),
        row.status,
        row.startDate,
        row.performance.toString(),
        row.location,
        row.team,
        row.manager,
      ]);
    const csv = Papa.unparse({ fields: headers, data: rows });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "employees.csv";
    link.click();
  };

  const exportToExcel = () => {
    const headers = [
      "Employee",
      "Position",
      "Department",
      "Email",
      "Phone",
      "Salary",
      "Status",
      "Start Date",
      "Performance",
      "Location",
      "Team",
      "Manager",
    ];
    const rows = data
      .filter((row) => !row.isSeparator)
      .map((row) => [
        row.employee,
        row.position,
        row.department,
        row.email,
        row.phone,
        row.salary,
        row.status,
        row.startDate,
        row.performance,
        row.location,
        row.team,
        row.manager,
      ]);
    const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Employees");
    XLSX.writeFile(wb, "employees.xlsx");
  };

  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setColumnOrder((columnOrder) => {
        const oldIndex = columnOrder.indexOf(active.id as string);
        const newIndex = columnOrder.indexOf(over.id as string);
        return arrayMove(columnOrder, oldIndex, newIndex);
      });
    }
  };

  // Official TanStack pattern: filter columns that can be hidden
  const columnList = table.getAllColumns().filter((col) => col.getCanHide());
  const filteredColumns = search
    ? columnList.filter((col) =>
        col.id.toLowerCase().includes(search.toLowerCase())
      )
    : columnList;

  return (
    <div className="w-full space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 flex-1 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search employees..."
              value={
                (table.getColumn("employee")?.getFilterValue() as string) ?? ""
              }
              onChange={(event) =>
                table.getColumn("employee")?.setFilterValue(event.target.value)
              }
              className="pl-9 pr-3 h-9 w-full"
            />
          </div>
          <Select
            value={
              (table.getColumn("status")?.getFilterValue() as string[])?.join(
                ","
              ) ?? "all"
            }
            onValueChange={(value) => {
              table
                .getColumn("status")
                ?.setFilterValue(value === "all" ? [] : [value]);
            }}
          >
            <SelectTrigger className="w-full sm:w-[160px] h-9" aria-label="Filter by status">
              <SelectValue placeholder="Filter status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All Status</SelectItem>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto h-9">
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-2">
                <Input
                  placeholder="Search columns..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="mb-2 h-8 text-sm"
                />
                <div className="flex items-center gap-2 mb-2">
                  <Checkbox
                    checked={table.getIsAllColumnsVisible()}
                    onCheckedChange={(value) =>
                      table.toggleAllColumnsVisible(!!value)
                    }
                    aria-label="Toggle all columns"
                  />
                  <span className="text-sm font-medium">Select All</span>
                </div>
                <div className="max-h-40 overflow-y-auto">
                  {filteredColumns.map((col) => (
                    <div key={col.id} className="flex items-center gap-2 py-1.5">
                      <Checkbox
                        checked={table.getColumn(col.id)?.getIsVisible()}
                        onCheckedChange={(value) =>
                          table.getColumn(col.id)?.toggleVisibility(!!value)
                        }
                        aria-label={`Toggle ${col.id} column`}
                      />
                      <span className="capitalize text-sm">{col.id}</span>
                    </div>
                  ))}
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          <Select
            onValueChange={(value) => {
              if (value === "csv") exportToCSV();
              if (value === "excel") exportToExcel();
            }}
          >
            <SelectTrigger className="w-full sm:w-auto h-9" aria-label="export button">
              <SelectValue placeholder="Export" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="csv">
                  <div className="flex items-center gap-2">
                    <FileTextIcon className="h-4 w-4 text-current" />
                    Export CSV
                  </div>
                </SelectItem>
                <SelectItem value="excel">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheetIcon className="h-4 w-4 text-current" />
                    Export Excel
                  </div>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table with Drag and Drop */}
      <DndContext
        sensors={sensors}
        onDragEnd={handleDragEnd}
        collisionDetection={closestCenter}
        modifiers={[restrictToHorizontalAxis]}
      >
        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <SortableContext
                  key={headerGroup.id}
                  items={columnOrder}
                  strategy={horizontalListSortingStrategy}
                >
                  <TableRow>
                    {headerGroup.headers.map((header) => (
                      <DraggableTableHead
                        key={header.id}
                        header={header}
                        table={table}
                      />
                    ))}
                  </TableRow>
                </SortableContext>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => {
                  // Handle separator rows
                  if (row.original.isSeparator) {
                    return (
                      <TableRow
                        key={row.id}
                        className="bg-accent hover:bg-accent"
                      >
                        <TableCell
                          colSpan={comprehensiveColumns.length}
                          className="font-semibold text-sm py-3 text-primary-alt"
                        >
                          {row.original.separatorLabel}
                        </TableCell>
                      </TableRow>
                    );
                  }

                  return (
                    <React.Fragment key={row.id}>
                      <TableRow
                        data-state={row.getIsSelected() && "selected"}
                        className={`border-b border-border hover:bg-muted/50 ${
                          row.depth > 0 ? "bg-muted/30" : ""
                        }`}
                        style={{
                          paddingLeft:
                            row.depth > 0 ? `${row.depth * 2}rem` : undefined,
                        }}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id} className="text-xs sm:text-sm">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                      {row.getIsExpanded() &&
                        row.original.projects &&
                        row.original.projects.length > 0 && (
                          <TableRow>
                            <TableCell
                              colSpan={comprehensiveColumns.length}
                              className="p-0 bg-blue-50/50"
                            >
                              <div className="p-4">
                                <h4 className="font-semibold text-sm mb-3 text-gray-700">
                                  Active Projects
                                </h4>
                                <div className="rounded-md border overflow-hidden">
                                  <Table>
                                    <TableHeader>
                                      <TableRow className="border-b">
                                        <TableHead className="font-semibold">
                                          Project Name
                                        </TableHead>
                                        <TableHead className="font-semibold">
                                          Role
                                        </TableHead>
                                        <TableHead className="font-semibold">
                                          Status
                                        </TableHead>
                                        <TableHead className="font-semibold">
                                          Budget
                                        </TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {row.original.projects.map(
                                        (project, idx) => (
                                          <TableRow
                                            key={idx}
                                            className="border-b border-border bg-background"
                                          >
                                            <TableCell className="font-medium">
                                              {project.name}
                                            </TableCell>
                                            <TableCell className="text-sm">
                                              {project.role}
                                            </TableCell>
                                            <TableCell>
                                              <span
                                                className={`inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium ${
                                                  project.status === "Active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-gray-100 text-gray-700"
                                                }`}
                                              >
                                                {project.status}
                                              </span>
                                            </TableCell>
                                            <TableCell className="font-semibold text-sm">
                                              {project.budget}
                                            </TableCell>
                                          </TableRow>
                                        )
                                      )}
                                    </TableBody>
                                  </Table>
                                </div>
                              </div>
                            </TableCell>
                          </TableRow>
                        )}
                    </React.Fragment>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={comprehensiveColumns.length}
                    className="h-24 text-center text-xs sm:text-sm"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </DndContext>

      {/* Pagination */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center justify-between">
        <div className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left order-2 sm:order-1">
          Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{" "}
          {Math.min(
            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )}{" "}
          of {table.getFilteredRowModel().rows.length} results
        </div>
        <div className="order-1 sm:order-2">
          <PaginationProGroup
            currentPage={table.getState().pagination.pageIndex + 2}
            totalPages={Math.max(1, Math.ceil(table.getFilteredRowModel().rows.length / table.getState().pagination.pageSize))}
            onPageChange={(page) => table.setPageIndex(page - 1)}
            pageSize={table.getState().pagination.pageSize}
            totalItems={table.getFilteredRowModel().rows.length}
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4 justify-center"
          >
            <PaginationProInfo showRange className="justify-center sm:justify-start" />
            <PaginationProPageSize pageSizes={[5, 10, 20, 50]} onPageSizeChange={(size) => table.setPageSize(size)} className="justify-center sm:justify-start" />
            <PaginationProNavigation siblingCount={2} className="justify-center" />
          </PaginationProGroup>
        </div>
      </div>

      <p className="text-muted-foreground mt-4 text-center text-sm">
        Comprehensive data table with ALL features: draggable columns, row
        separators, nested rows (subRows), expandable rows with nested tables,
        rich cells, inline editing, sorting, filtering, pagination, column
        visibility, performance bars, status badges, department tags, and export
        (CSV/Excel)
      </p>
    </div>
  );
};

export const ComprehensiveDataTable: Story = {
  render: () => <ComprehensiveDataTableDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "A comprehensive showcase of ALL features combined in one powerful table with 25 employee records for proper pagination testing. Features include: Drag & Drop column reordering, Row Separators for visual section dividers, Nested Rows with hierarchical data, Expandable Rows to reveal project details, Rich Cell Content with multi-line layouts, Inline Editing for Employee and Position fields, Sorting on column headers, Filtering by name and status, Smart Pagination with page size selector, Column Visibility toggle, Performance Indicators with progress bars, Color-coded Status Badges, Department Tags, and Export to CSV or Excel format.",
      },
      source: {
        code: `'use client'

import * as React from "react"
import {
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  PaginationState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getExpandedRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  useReactTable,
} from "@tanstack/react-table"
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import { restrictToHorizontalAxis } from "@dnd-kit/modifiers"
import {
  arrayMove,
  horizontalListSortingStrategy,
  SortableContext,
  useSortable,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import Papa from "papaparse"
import * as XLSX from "xlsx"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu"
import { PaginationCompactWithInput } from "@/components/extended/PaginationEX"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import {
  SearchIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  GripVerticalIcon,
  FileTextIcon,
  FileSpreadsheetIcon,
} from "@c4/shad-icons"

type ComprehensiveEmployee = {
  id: string
  employee: string
  position: string
  department: string
  email: string
  phone: string
  salary: number
  status: "Active" | "Inactive" | "On Leave"
  startDate: string
  performance: number
  location: string
  team: string
  manager: string
  isSeparator?: boolean
  separatorLabel?: string
  projects?: {
    name: string
    role: string
    status: string
    budget: string
  }[]
  subRows?: ComprehensiveEmployee[]
}

const comprehensiveData: ComprehensiveEmployee[] = [
  {
    id: "sep-1",
    employee: "",
    position: "",
    department: "Engineering Department",
    email: "",
    phone: "",
    salary: 0,
    status: "Active",
    startDate: "",
    performance: 0,
    location: "",
    team: "",
    manager: "",
    isSeparator: true,
    separatorLabel: "Engineering Department",
  },
  {
    id: "1",
    employee: "Sarah Johnson",
    position: "Senior Software Engineer",
    department: "Engineering",
    email: "sarah.johnson@company.com",
    phone: "+1 (555) 123-4567",
    salary: 125000,
    status: "Active",
    startDate: "Jan 15, 2020",
    performance: 95,
    location: "San Francisco, CA",
    team: "Backend Team",
    manager: "John Doe",
    projects: [
      {
        name: "Cloud Migration",
        role: "Tech Lead",
        status: "Active",
        budget: "$500,000",
      },
      {
        name: "API Gateway",
        role: "Developer",
        status: "Active",
        budget: "$250,000",
      },
    ],
  },
  // Add more data as needed...
]

const DraggableTableHead = ({ header, table }: { header: any; table: any }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: header.column.id,
  })

  const style: React.CSSProperties = {
    opacity: isDragging ? 0.8 : 1,
    position: "relative",
    transform: CSS.Translate.toString(transform),
    transition,
    whiteSpace: "nowrap",
    width: header.column.getSize(),
    zIndex: isDragging ? 1 : 0,
  }

  return (
    <TableHead
      ref={setNodeRef}
      colSpan={header.colSpan}
      style={style}
      className="relative bg-muted/50 text-xs sm:text-sm font-medium"
    >
      <div className="flex items-center gap-2">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded"
          aria-label="Drag to reorder column"
        >
          <GripVerticalIcon className="h-4 w-4 text-muted-foreground" />
        </button>
        {header.isPlaceholder
          ? null
          : flexRender(header.column.columnDef.header, header.getContext())}
      </div>
    </TableHead>
  )
}

export default function ComprehensiveDataTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [expanded, setExpanded] = React.useState({})
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const [data, setData] = React.useState(comprehensiveData)
  const [editingCell, setEditingCell] = React.useState<{
    rowId: string
    columnId: string
  } | null>(null)
  const [columnOrder, setColumnOrder] = React.useState<string[]>([
    "expander",
    "employee",
    "position",
    "department",
    "status",
    "performance",
    "salary",
    "location",
    "team",
    "manager",
    "startDate",
  ])
  const [search, setSearch] = React.useState("")

  const comprehensiveColumns: ColumnDef<ComprehensiveEmployee>[] = [
    {
      id: "expander",
      header: () => null,
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        const canExpand = row.getCanExpand()
        if (
          !canExpand &&
          (!row.original.projects || row.original.projects.length === 0)
        ) {
          return <div className="w-8"></div>
        }
        return (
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
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "employee",
      header: ({ column }) => {
        return (
          <button
            className="flex items-center gap-1 hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Employee
            {column.getIsSorted() === "asc" ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ChevronDownIcon className="h-4 w-4" />
            ) : null}
          </button>
        )
      },
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        const isEditing =
          editingCell?.rowId === row.id && editingCell?.columnId === "employee"
        return (
          <div className="flex flex-col gap-0.5">
            {isEditing ? (
              <input
                autoFocus
                type="text"
                defaultValue={row.getValue("employee")}
                onBlur={(e) => {
                  const newData = data.map((item) =>
                    item.id === row.original.id
                      ? { ...item, employee: e.target.value }
                      : item
                  )
                  setData(newData)
                  setEditingCell(null)
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.currentTarget.blur()
                  }
                }}
                className="w-full px-2 py-1 border rounded text-sm"
              />
            ) : (
              <>
                <div
                  className="font-semibold cursor-pointer hover:text-blue-600"
                  onClick={() =>
                    setEditingCell({ rowId: row.id, columnId: "employee" })
                  }
                  title="Click to edit"
                >
                  {row.getValue("employee")}
                </div>
                <div className="text-xs text-muted-foreground">
                  {row.original.email}
                </div>
              </>
            )}
          </div>
        )
      },
      filterFn: (row, id, value) => {
        if (row.original.isSeparator) return true
        const cellValue = row.getValue(id) as string
        return cellValue.toLowerCase().includes(value.toLowerCase())
      },
    },
    {
      accessorKey: "position",
      header: "Position",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        const isEditing =
          editingCell?.rowId === row.id && editingCell?.columnId === "position"
        return isEditing ? (
          <input
            autoFocus
            type="text"
            defaultValue={row.getValue("position")}
            onBlur={(e) => {
              const newData = data.map((item) =>
                item.id === row.original.id
                  ? { ...item, position: e.target.value }
                  : item
              )
              setData(newData)
              setEditingCell(null)
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.currentTarget.blur()
              }
            }}
            className="w-full px-2 py-1 border rounded text-sm"
          />
        ) : (
          <div
            className="font-medium cursor-pointer hover:text-blue-600"
            onClick={() =>
              setEditingCell({ rowId: row.id, columnId: "position" })
            }
            title="Click to edit"
          >
            {row.getValue("position")}
          </div>
        )
      },
    },
    {
      accessorKey: "department",
      header: "Department",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        const dept = row.getValue("department") as string
        const colors: Record<string, string> = {
          Engineering: "bg-blue-100 text-blue-700",
          Product: "bg-purple-100 text-purple-700",
          Design: "bg-pink-100 text-pink-700",
          Marketing: "bg-orange-100 text-orange-700",
          Sales: "bg-green-100 text-green-700",
          Analytics: "bg-cyan-100 text-cyan-700",
          "Human Resources": "bg-yellow-100 text-yellow-700",
        }
        return (
          <span
            className={\`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium \${
              colors[dept] || "bg-gray-100 text-gray-700"
            }\`}
          >
            {dept}
          </span>
        )
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        const status = row.getValue("status") as string
        const statusColors: Record<string, string> = {
          Active: "text-success-alt bg-green-50",
          Inactive: "text-red-600 bg-red-50",
          "On Leave": "text-yellow-600 bg-yellow-50",
        }
        return (
          <span
            className={\`inline-flex items-center rounded-sm px-2 py-1 text-xs font-medium \${statusColors[status]}\`}
          >
            {status}
          </span>
        )
      },
      filterFn: (row, id, value) => {
        return value.includes(row.getValue(id))
      },
    },
    {
      accessorKey: "salary",
      header: ({ column }) => {
        return (
          <button
            className="flex items-center gap-1 hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Salary
            {column.getIsSorted() === "asc" ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ChevronDownIcon className="h-4 w-4" />
            ) : null}
          </button>
        )
      },
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        const amount = parseFloat(row.getValue("salary"))
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount)
        return <div className="font-semibold">{formatted}</div>
      },
    },
    {
      accessorKey: "performance",
      header: "Performance",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        const score = row.getValue("performance") as number
        const getColor = (score: number) => {
          if (score >= 90) return "bg-green-500"
          if (score >= 80) return "bg-blue-500"
          if (score >= 70) return "bg-yellow-500"
          return "bg-red-500"
        }
        return (
          <div className="flex items-center gap-2">
            <div className="w-full bg-gray-200 rounded-full h-2 max-w-[100px]">
              <div
                className={\`h-2 rounded-full \${getColor(score)}\`}
                style={{ width: \`\${score}%\` }}
              ></div>
            </div>
            <span className="text-sm font-medium min-w-[35px]">{score}%</span>
          </div>
        )
      },
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        return (
          <div className="flex flex-col gap-0.5">
            <div className="text-sm">{row.getValue("location")}</div>
            <div className="text-xs text-muted-foreground">
              {row.original.phone}
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "team",
      header: "Team",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        return <div className="text-sm">{row.getValue("team")}</div>
      },
    },
    {
      accessorKey: "manager",
      header: "Manager",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        return <div className="text-sm">{row.getValue("manager")}</div>
      },
    },
    {
      accessorKey: "startDate",
      header: "Start Date",
      cell: ({ row }) => {
        if (row.original.isSeparator) return null
        return <div className="text-sm">{row.getValue("startDate")}</div>
      },
    },
  ]

  const table = useReactTable({
    data,
    columns: comprehensiveColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    onExpandedChange: setExpanded,
    onColumnOrderChange: setColumnOrder,
    getSubRows: (row) => row.subRows,
    getRowCanExpand: (row) =>
      !!row.subRows?.length ||
      (!!row.original.projects && row.original.projects.length > 0),
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      pagination,
      expanded,
      columnOrder,
    },
  })

  const statusOptions = Array.from(
    new Set(
      comprehensiveData
        .filter((item) => !item.isSeparator)
        .map((item) => item.status)
    )
  )

  const exportToCSV = () => {
    const headers = [
      "Employee",
      "Position",
      "Department",
      "Email",
      "Phone",
      "Salary",
      "Status",
      "Start Date",
      "Performance",
      "Location",
      "Team",
      "Manager",
    ]
    const rows = data
      .filter((row) => !row.isSeparator)
      .map((row) => [
        row.employee,
        row.position,
        row.department,
        row.email,
        row.phone,
        row.salary.toString(),
        row.status,
        row.startDate,
        row.performance.toString(),
        row.location,
        row.team,
        row.manager,
      ])
    const csv = Papa.unparse({ fields: headers, data: rows })
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "employees.csv"
    link.click()
  }

  const exportToExcel = () => {
    const headers = [
      "Employee",
      "Position",
      "Department",
      "Email",
      "Phone",
      "Salary",
      "Status",
      "Start Date",
      "Performance",
      "Location",
      "Team",
      "Manager",
    ]
    const rows = data
      .filter((row) => !row.isSeparator)
      .map((row) => [
        row.employee,
        row.position,
        row.department,
        row.email,
        row.phone,
        row.salary,
        row.status,
        row.startDate,
        row.performance,
        row.location,
        row.team,
        row.manager,
      ])
    const ws = XLSX.utils.aoa_to_sheet([headers, ...rows])
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Employees")
    XLSX.writeFile(wb, "employees.xlsx")
  }

  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (active && over && active.id !== over.id) {
      setColumnOrder((columnOrder) => {
        const oldIndex = columnOrder.indexOf(active.id as string)
        const newIndex = columnOrder.indexOf(over.id as string)
        return arrayMove(columnOrder, oldIndex, newIndex)
      })
    }
  }

  const columnList = table.getAllColumns().filter((col) => col.getCanHide())
  const filteredColumns = search
    ? columnList.filter((col) =>
        col.id.toLowerCase().includes(search.toLowerCase())
      )
    : columnList

  return (
    <div className="w-full space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 flex-1 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search employees..."
              value={
                (table.getColumn("employee")?.getFilterValue() as string) ?? ""
              }
              onChange={(event) =>
                table.getColumn("employee")?.setFilterValue(event.target.value)
              }
              className="pl-9 pr-3 h-9 w-full"
            />
          </div>
          <Select
            value={
              (table.getColumn("status")?.getFilterValue() as string[])?.join(
                ","
              ) ?? "all"
            }
            onValueChange={(value) => {
              table
                .getColumn("status")
                ?.setFilterValue(value === "all" ? [] : [value])
            }}
          >
            <SelectTrigger className="w-full sm:w-[160px] h-9" aria-label="Filter by status">
              <SelectValue placeholder="Filter status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All Status</SelectItem>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto h-9">
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-2">
                <Input
                  placeholder="Search columns..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="mb-2 h-8 text-sm"
                />
                <div className="flex items-center gap-2 mb-2">
                  <Checkbox
                    checked={table.getIsAllColumnsVisible()}
                    onCheckedChange={(value) =>
                      table.toggleAllColumnsVisible(!!value)
                    }
                    aria-label="Toggle all columns"
                  />
                  <span className="text-sm font-medium">Select All</span>
                </div>
                <div className="max-h-40 overflow-y-auto">
                  {filteredColumns.map((col) => (
                    <div key={col.id} className="flex items-center gap-2 py-1.5">
                      <Checkbox
                        checked={table.getColumn(col.id)?.getIsVisible()}
                        onCheckedChange={(value) =>
                          table.getColumn(col.id)?.toggleVisibility(!!value)
                        }
                        aria-label={\`Toggle \${col.id} column\`}
                      />
                      <span className="capitalize text-sm">{col.id}</span>
                    </div>
                  ))}
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          <Select
            onValueChange={(value) => {
              if (value === "csv") exportToCSV()
              if (value === "excel") exportToExcel()
            }}
          >
            <SelectTrigger className="w-full sm:w-auto h-9">
              <SelectValue placeholder="Export" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="csv">
                  <div className="flex items-center gap-2">
                    <FileTextIcon className="h-4 w-4 text-current" />
                    Export CSV
                  </div>
                </SelectItem>
                <SelectItem value="excel">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheetIcon className="h-4 w-4 text-current" />
                    Export Excel
                  </div>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table with Drag and Drop */}
      <DndContext
        sensors={sensors}
        onDragEnd={handleDragEnd}
        collisionDetection={closestCenter}
        modifiers={[restrictToHorizontalAxis]}
      >
        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <SortableContext
                  key={headerGroup.id}
                  items={columnOrder}
                  strategy={horizontalListSortingStrategy}
                >
                  <TableRow>
                    {headerGroup.headers.map((header) => (
                      <DraggableTableHead
                        key={header.id}
                        header={header}
                        table={table}
                      />
                    ))}
                  </TableRow>
                </SortableContext>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => {
                  if (row.original.isSeparator) {
                    return (
                      <TableRow
                        key={row.id}
                        className="bg-blue-50/50 hover:bg-blue-50/50"
                      >
                        <TableCell
                          colSpan={comprehensiveColumns.length}
                          className="font-semibold text-sm py-3 text-gray-700"
                        >
                          {row.original.separatorLabel}
                        </TableCell>
                      </TableRow>
                    )
                  }

                  return (
                    <React.Fragment key={row.id}>
                      <TableRow
                        data-state={row.getIsSelected() && "selected"}
                        className={\`border-b border-border hover:bg-muted/50 \${
                          row.depth > 0 ? "bg-muted/30" : ""
                        }\`}
                        style={{
                          paddingLeft:
                            row.depth > 0 ? \`\${row.depth * 2}rem\` : undefined,
                        }}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id} className="text-xs sm:text-sm">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                      {row.getIsExpanded() &&
                        row.original.projects &&
                        row.original.projects.length > 0 && (
                          <TableRow>
                            <TableCell
                              colSpan={comprehensiveColumns.length}
                              className="p-0 bg-blue-50/50"
                            >
                              <div className="p-4">
                                <h4 className="font-semibold text-sm mb-3 text-gray-700">
                                  Active Projects
                                </h4>
                                <div className="rounded-md border overflow-hidden">
                                  <Table>
                                    <TableHeader>
                                      <TableRow className="border-b">
                                        <TableHead className="font-semibold">
                                          Project Name
                                        </TableHead>
                                        <TableHead className="font-semibold">
                                          Role
                                        </TableHead>
                                        <TableHead className="font-semibold">
                                          Status
                                        </TableHead>
                                        <TableHead className="font-semibold">
                                          Budget
                                        </TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {row.original.projects.map(
                                        (project, idx) => (
                                          <TableRow
                                            key={idx}
                                            className="border-b border-border bg-background"
                                          >
                                            <TableCell className="font-medium">
                                              {project.name}
                                            </TableCell>
                                            <TableCell className="text-sm">
                                              {project.role}
                                            </TableCell>
                                            <TableCell>
                                              <span
                                                className={\`inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium \${
                                                  project.status === "Active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-gray-100 text-gray-700"
                                                }\`}
                                              >
                                                {project.status}
                                              </span>
                                            </TableCell>
                                            <TableCell className="font-semibold text-sm">
                                              {project.budget}
                                            </TableCell>
                                          </TableRow>
                                        )
                                      )}
                                    </TableBody>
                                  </Table>
                                </div>
                              </div>
                            </TableCell>
                          </TableRow>
                        )}
                    </React.Fragment>
                  )
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={comprehensiveColumns.length}
                    className="h-24 text-center text-xs sm:text-sm"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </DndContext>

      {/* Pagination */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center justify-between">
        <div className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left order-2 sm:order-1">
          Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{" "}
          {Math.min(
            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )}{" "}
          of {table.getFilteredRowModel().rows.length} results
        </div>
        <div className="order-1 sm:order-2">
          <PaginationProWithInput
            currentPage={table.getState().pagination.pageIndex + 1}
            totalPages={table.getPageCount()}
            onPageChange={(page: number) => table.setPageIndex(page - 1)}
            pageSize={table.getState().pagination.pageSize}
            totalItems={table.getFilteredRowModel().rows.length}
            pageSizes={[5, 10, 20, 50, 100]}
            onPageSizeChange={(size: number) => table.setPageSize(size)}
          />
        </div>
      </div>
    </div>
  )
}`,
      },
    },
  },
};

