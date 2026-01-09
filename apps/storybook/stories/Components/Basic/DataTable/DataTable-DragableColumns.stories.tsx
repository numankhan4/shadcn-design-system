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
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { restrictToHorizontalAxis } from '@dnd-kit/modifiers'
import {
  arrayMove,
  horizontalListSortingStrategy,
  SortableContext,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  ChevronUpIcon,
  ChevronDownIcon,
  GripVerticalIcon,
} from '@c4/shad-icons'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui'
import { Button } from '@c4/reactui'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Story: Draggable Columns ====================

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
      {
        employeeId: 1,
        firstName: "John",
        lastName: "Doe",
        jobTitle: "Software Engineer",
        department: "Engineering",
        dob: "1990-01-01",
        hireDate: "2020-01-15",
        salary: 80000,
      },
      {
        employeeId: 2,
        firstName: "Jane",
        lastName: "Smith",
        jobTitle: "Product Manager",
        department: "Product",
        dob: "1985-05-20",
        hireDate: "2019-03-10",
        salary: 95000,
      },
      {
        employeeId: 3,
        firstName: "Alice",
        lastName: "Johnson",
        jobTitle: "UX Designer",
        department: "Design",
        dob: "1992-07-30",
        hireDate: "2021-06-01",
        salary: 70000,
      },
      {
        employeeId: 4,
        firstName: "Bob",
        lastName: "Brown",
        jobTitle: "Data Analyst",
        department: "Analytics",
        dob: "1988-11-15",
        hireDate: "2018-09-20",
        salary: 75000,
      },
    ];

    const employeeColumns: ColumnDef<Employee>[] = [
      {
        id: "firstName",
        header: "First Name",
        accessorKey: "firstName",
        cell: ({ row }) => (
          <div className="font-medium">{row.getValue("firstName")}</div>
        ),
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
          const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(salary);
          return <div>{formatted}</div>;
        },
      },
    ];

    const DraggableTableHeader = ({ header }: { header: any }) => {
      const {
        attributes,
        isDragging,
        listeners,
        setNodeRef,
        transform,
        transition,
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
              <GripVerticalIcon
                className="opacity-60"
                size={16}
                aria-hidden="true"
              />
            </Button>
            <span className="grow truncate">
              {header.isPlaceholder
                ? null
                : flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
            </span>
            <Button
              size="icon"
              variant="ghost"
              className="group -mr-1 size-7 shadow-none"
              onClick={header.column.getToggleSortingHandler()}
              onKeyDown={(e) => {
                if (
                  header.column.getCanSort() &&
                  (e.key === "Enter" || e.key === " ")
                ) {
                  e.preventDefault();
                  header.column.getToggleSortingHandler()?.(e);
                }
              }}
              aria-label="Toggle sorting"
            >
              {{
                asc: (
                  <ChevronUpIcon
                    className="shrink-0 opacity-60"
                    size={16}
                    aria-hidden="true"
                  />
                ),
                desc: (
                  <ChevronDownIcon
                    className="shrink-0 opacity-60"
                    size={16}
                    aria-hidden="true"
                  />
                ),
              }[header.column.getIsSorted() as string] ?? (
                <ChevronUpIcon
                  className="shrink-0 opacity-0 group-hover:opacity-60"
                  size={16}
                  aria-hidden="true"
                />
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
      employeeColumns.map((column) => column.id as string)
    );

    const table = useReactTable({
      data: employeeData,
      columns: employeeColumns,
      columnResizeMode: "onChange",
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      onSortingChange: setSorting,
      onColumnOrderChange: setColumnOrder, // Official TanStack pattern
      state: {
        sorting,
        columnOrder, // Official TanStack pattern for column ordering
      },
      enableSortingRemoval: false,
    });

    function handleDragEnd(event: DragEndEvent) {
      const { active, over } = event;

      if (active && over && active.id !== over.id) {
        setColumnOrder((columnOrder) => {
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
        <div className="rounded-md border overflow-hidden">
          <DndContext
            id={React.useId()}
            collisionDetection={closestCenter}
            modifiers={[restrictToHorizontalAxis]}
            onDragEnd={handleDragEnd}
            sensors={sensors}
          >
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow
                    key={headerGroup.id}
                    className="bg-muted/50 [&>th]:border-t-0"
                  >
                    <SortableContext
                      items={columnOrder}
                      strategy={horizontalListSortingStrategy}
                    >
                      {headerGroup.headers.map((header) => (
                        <DraggableTableHeader key={header.id} header={header} />
                      ))}
                    </SortableContext>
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
                        <SortableContext
                          key={cell.id}
                          items={columnOrder}
                          strategy={horizontalListSortingStrategy}
                        >
                          <DragAlongCell key={cell.id} cell={cell} />
                        </SortableContext>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={employeeColumns.length}
                      className="h-24 text-center"
                    >
                      No results.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </DndContext>
        </div>
        <p className="text-muted-foreground mt-4 text-center text-sm">
          Data table with draggable columns
        </p>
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
\`\`\``,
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
import { Checkbox } from '@c4/reactui/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui/components/ui/table';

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
        <button {...attributes} {...listeners} className='cursor-grab active:cursor-grabbing' aria-label="Drag to reorder column">
          <GripVerticalIcon className='h-4 w-4' />
        </button>
        <div className='flex items-center'>
          {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
        </div>
        {header.column.getCanSort() && (
          <button 
            onClick={header.column.getToggleSortingHandler()} 
            className='ml-auto'
            aria-label={Sort by {header.column.id}}
          >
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
      <div className='rounded-md border overflow-hidden'>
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
}`,
      },
    },
  },
};
