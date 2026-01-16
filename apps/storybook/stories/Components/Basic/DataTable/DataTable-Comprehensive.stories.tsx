'use client';

import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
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
} from '@tanstack/react-table';
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { restrictToHorizontalAxis } from '@dnd-kit/modifiers';
import {
  arrayMove,
  horizontalListSortingStrategy,
  SortableContext,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { ChevronDownIcon, ChevronUpIcon, ChevronRightIcon, SearchIcon, FileTextIcon, FileSpreadsheetIcon, GripVerticalIcon } from '@c4/shad-icons';

import { Checkbox } from '@c4/reactui';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui';
import { Button } from '@c4/reactui';
import { Input } from '@c4/reactui';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from '@c4/reactui';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@c4/reactui';
import {PaginationProInfo, PaginationProNavigation, PaginationProPageSize, PaginationProGroup} from '../../../../components/variants/pagination/pagination-pro';

import comprehensiveEmployeesData from './data/comprehensive-employees.json';

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A comprehensive showcase of ALL DataTable features combined in one powerful table with 25 employee records for proper pagination testing.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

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
  const [data, setData] = React.useState(comprehensiveEmployeesData as ComprehensiveEmployee[]);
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
            <div className="w-full bg-gray-200 rounded-full h-2 max-w-25">
              <div
                className={`h-2 rounded-full ${getColor(score)}`}
                style={{ width: `${score}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium min-w-8.75">{score}%</span>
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
      comprehensiveEmployeesData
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
            <SelectTrigger className="w-full sm:w-40 h-9" aria-label="Filter by status">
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
import comprehensiveEmployeesData from './data/comprehensive-employees.json';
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
  const [data, setData] = React.useState(comprehensiveEmployeesData)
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
            <div className="w-full bg-gray-200 rounded-full h-2 max-w-25">
              <div
                className={\`h-2 rounded-full \${getColor(score)}\`}
                style={{ width: \`\${score}%\` }}
              ></div>
            </div>
            <span className="text-sm font-medium min-w-8.75">{score}%</span>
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
      comprehensiveEmployeesData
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
            <SelectTrigger className="w-full sm:w-40 h-9" aria-label="Filter by status">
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

