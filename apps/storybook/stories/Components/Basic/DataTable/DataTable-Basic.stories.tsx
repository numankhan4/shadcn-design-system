import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  type ColumnDef,
  type Row,
  type Table as TanStackTable,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
  type ColumnFiltersState,
  type VisibilityState,
  type PaginationState,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
} from "@tanstack/react-table";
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
  Rows2Icon,
  Rows3Icon,
  Rows4Icon,
  ChevronUpIcon,
  ChevronDownIcon,
} from "@c4/shad-icons";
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
} from "@c4/reactui/components/ui/dropdown-menu";
import { PaginationProWithInput } from '../../../../components/variants/pagination/pagination-pro';
import { Button } from "@c4/reactui/components/ui/Button";
import { Input } from "@c4/reactui/components/ui/Input";

// Import shared utilities and types
import { cn, type Payment } from './datatable-shared';
// Import data
import paymentsData from './data/payments.json';

const data: Payment[] = paymentsData;

const meta: Meta = {
  title: "Components/Basic/DataTable",
  // tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Basic data table examples with sorting, filtering, pagination, density controls, and column visibility. These fundamental features form the foundation for more advanced table implementations.",
      },
    },
  },
  argTypes: {
    enableSorting: {
      control: "boolean",
      description: "Enable sorting functionality",
      table: { defaultValue: { summary: "true" } },
    },
    enableFiltering: {
      control: "boolean",
      description: "Enable filtering functionality",
      table: { defaultValue: { summary: "true" } },
    },
    enablePagination: {
      control: "boolean",
      description: "Enable pagination functionality",
      table: { defaultValue: { summary: "true" } },
    },
    enableRowSelection: {
      control: "boolean",
      description: "Enable row selection with checkboxes",
      table: { defaultValue: { summary: "true" } },
    },
    enableColumnVisibility: {
      control: "boolean",
      description: "Enable column visibility toggle",
      table: { defaultValue: { summary: "true" } },
    },
    bordered: {
      control: "boolean",
      description: "Add border around the table",
      table: { defaultValue: { summary: "true" } },
    },
    striped: {
      control: "boolean",
      description: "Add striped rows for better readability",
      table: { defaultValue: { summary: "false" } },
    },
    hoverable: {
      control: "boolean",
      description: "Highlight row on hover",
      table: { defaultValue: { summary: "true" } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// =============================================================================
// Default Story - Full-featured basic table
// =============================================================================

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
    pageIndex: 0,
    pageSize: 10,
  });
  const [search, setSearch] = React.useState("");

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
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: enablePagination ? getPaginationRowModel() : undefined,
    getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
    getFilteredRowModel: enableFiltering ? getFilteredRowModel() : undefined,
    getFacetedRowModel: enableFiltering ? getFacetedRowModel() : undefined,
    getFacetedUniqueValues: enableFiltering ? getFacetedUniqueValues() : undefined,
    getFacetedMinMaxValues: enableFiltering ? getFacetedMinMaxValues() : undefined,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination,
    },
  });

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
              value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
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
          )}
        </div>
      )}

      <div className={cn(bordered && "rounded-md border overflow-hidden")}>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="bg-muted/50 text-xs sm:text-sm font-medium">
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
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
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
            <div className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
              {table.getFilteredSelectedRowModel().rows.length} of{" "}
              {table.getFilteredRowModel().rows.length} row(s) selected.
            </div>
          )}
          <PaginationProWithInput
            currentPage={table.getState().pagination.pageIndex + 1}
            totalPages={table.getPageCount()}
            onPageChange={page => table.setPageIndex(page - 1)}
            pageSize={table.getState().pagination.pageSize}
            totalItems={table.getFilteredRowModel().rows.length}
            pageSizes={[5, 10, 20, 30, 50]}
            onPageSizeChange={size => table.setPageSize(size)}
          />
        </div>
      )}
    </div>
  );
}

export const BasicFeatures: Story = {
  render: (args) => <DataTableDemo {...args} />,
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
          "Comprehensive data table with sorting, filtering, pagination, column visibility, and row selection. All features are toggleable through controls.",
      },
    },
  },
};

// =============================================================================
// Density Story - Row height control
// =============================================================================

export const Density: Story = {
  render: () => {
    const [density, setDensity] = React.useState<string>("standard");
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [rowSelection, setRowSelection] = React.useState({});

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
          const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(amount);
          return <div className="text-right font-medium">{formatted}</div>;
        },
      },
    ];

    const table = useReactTable({
      data,
      columns,
      onSortingChange: setSorting,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onRowSelectionChange: setRowSelection,
      state: { sorting, rowSelection },
    });

    return (
      <div className="w-full space-y-4">
        <Select value={density} onValueChange={setDensity}>
          <SelectTrigger className="w-48" aria-label="Density select">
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

        <div className="rounded-md border overflow-hidden">
          <Table
            className={cn({
              "[&_td]:py-px [&_th]:py-px": density === "compact",
              "[&_td]:py-1 [&_th]:py-1": density === "standard",
              "[&_td]:py-2 [&_th]:py-1": density === "flexible",
            })}
          >
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className="bg-muted/50 text-sm font-medium">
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
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="text-xs">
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
  },
  parameters: {
    docs: {
      description: {
        story:
          "Control table density with three options: Compact (minimal spacing), Standard (balanced spacing), and Flexible (generous spacing). Useful for displaying different amounts of data comfortably.",
      },
    },
  },
};

// =============================================================================
// Column Visibility Story - Show/hide columns dynamically
// =============================================================================

export const ColumnVisibility: Story = {
  render: () => {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});
    const [search, setSearch] = React.useState("");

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
          const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(amount);
          return <div className="text-right font-medium">{formatted}</div>;
        },
      },
    ];

    const table = useReactTable({
      data,
      columns,
      onSortingChange: setSorting,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onColumnVisibilityChange: setColumnVisibility,
      onRowSelectionChange: setRowSelection,
      state: { sorting, columnVisibility, rowSelection },
    });

    const columnList = table.getAllColumns().filter((col) => col.getCanHide());
    const filteredColumns = search
      ? columnList.filter((col) => col.id.toLowerCase().includes(search.toLowerCase()))
      : columnList;

    return (
      <div className="w-full space-y-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Columns <ChevronDownIcon className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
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
                  onCheckedChange={(value) => table.toggleAllColumnsVisible(!!value)}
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

        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className="bg-muted/50 text-sm font-medium">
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
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="text-xs">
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
  },
  parameters: {
    docs: {
      description: {
        story:
          "Toggle column visibility with a dropdown menu. Features include column search, select all/none, and individual column toggles. Useful for customizing table views based on user preferences.",
      },
    },
  },
};
