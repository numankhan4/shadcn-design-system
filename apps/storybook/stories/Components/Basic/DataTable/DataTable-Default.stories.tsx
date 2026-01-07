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
import { PaginationProGroup, PaginationProInfo, PaginationProNavigation, PaginationProPageSize,PaginationProWithInput } from '../../../../components/variants/pagination/pagination-pro';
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
  // tags: ["autodocs"],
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

