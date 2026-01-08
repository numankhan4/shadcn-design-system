'use client'

import * as React from 'react'
import { Meta, StoryObj } from '@storybook/react-vite'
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
  getFacetedMinMaxValues,
} from '@tanstack/react-table'
import { ChevronUpIcon, ChevronDownIcon, SearchIcon } from '@c4/shad-icons'
import { Checkbox } from '@c4/reactui'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@c4/reactui'
import {Badge} from '@c4/reactui'
import { Input } from '@c4/reactui'
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui'
import { Label } from '@c4/reactui'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@c4/reactui'
import { cn, type Payment, type Product } from './datatable-shared'
import paymentData from './data/payments.json'
import productData from './data/products.json'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Column Filter Components ====================

function ColumnFilterComponent({ column }: { column: Column<any, unknown> }) {
  const id = React.useId();
  const columnFilterValue = column.getFilterValue();
  const { filterVariant } = column.columnDef.meta ?? {};
  const columnHeader =
    typeof column.columnDef.header === "string" ? column.columnDef.header : "";

  const sortedUniqueValues = React.useMemo(() => {
    if (filterVariant === "range") return [];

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
            className="flex-1 rounded-r-none [-moz-appearance:textfield] focus:z-10 [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
            value={(columnFilterValue as [number, number])?.[0] ?? ""}
            onChange={(e) =>
              column.setFilterValue((old: [number, number]) => [
                e.target.value ? Number(e.target.value) : undefined,
                old?.[1],
              ])
            }
            placeholder="Min"
            type="number"
            aria-label={`${columnHeader} min`}
          />
          <Input
            id={`${id}-range-2`}
            className="-ms-px flex-1 rounded-l-none [-moz-appearance:textfield] focus:z-10 [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
            value={(columnFilterValue as [number, number])?.[1] ?? ""}
            onChange={(e) =>
              column.setFilterValue((old: [number, number]) => [
                old?.[0],
                e.target.value ? Number(e.target.value) : undefined,
              ])
            }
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
          onValueChange={(value) =>
            column.setFilterValue(value === "all" ? undefined : value)
          }
        >
          <SelectTrigger id={`${id}-select`} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {sortedUniqueValues.map((value) => (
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
          onChange={(e) => column.setFilterValue(e.target.value)}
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
  {
    id: "1",
    product: "Black Chair",
    productImage:
      "https://cdn.shadcnstudio.com/ss-assets/products/product-1.png",
    fallback: "BC",
    price: 159,
    availability: "In Stock",
    rating: 3.9,
  },
  {
    id: "2",
    product: "Nike Jordan",
    productImage:
      "https://cdn.shadcnstudio.com/ss-assets/products/product-2.png",
    fallback: "NJ",
    price: 599,
    availability: "Limited",
    rating: 4.4,
  },
  {
    id: "3",
    product: "OnePlus 7 Pro",
    productImage:
      "https://cdn.shadcnstudio.com/ss-assets/products/product-3.png",
    fallback: "O7P",
    price: 1299,
    availability: "Out of Stock",
    rating: 3.5,
  },
  {
    id: "4",
    product: "Nintendo Switch",
    productImage:
      "https://cdn.shadcnstudio.com/ss-assets/products/product-4.png",
    fallback: "NS",
    price: 499,
    availability: "In Stock",
    rating: 4.9,
  },
  {
    id: "5",
    product: "Apple magic mouse",
    productImage:
      "https://cdn.shadcnstudio.com/ss-assets/products/product-5.png",
    fallback: "AMM",
    price: 970,
    availability: "Limited",
    rating: 4.1,
  },
  {
    id: "6",
    product: "Apple watch",
    productImage:
      "https://cdn.shadcnstudio.com/ss-assets/products/product-6.png",
    fallback: "AW",
    price: 1500,
    availability: "Limited",
    rating: 3.1,
  },
  {
    id: "7",
    product: "Casio G-Shock",
    productImage:
      "https://cdn.shadcnstudio.com/ss-assets/products/product-8.png",
    fallback: "CGS",
    price: 194,
    availability: "Out of Stock",
    rating: 1.5,
  },
  {
    id: "8",
    product: "RayBan Sunglasses",
    productImage:
      "https://cdn.shadcnstudio.com/ss-assets/products/product-10.png",
    fallback: "RBS",
    price: 199,
    availability: "Out of Stock",
    rating: 2.4,
  },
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
    header: "Product",
    accessorKey: "product",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <Avatar className="rounded-sm">
          <AvatarImage
            src={row.original.productImage}
            alt={row.original.fallback}
          />
          <AvatarFallback className="text-xs">
            {row.original.fallback}
          </AvatarFallback>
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
        "In Stock":
          "bg-opacity-success-10 text-success-alt",
        "Out of Stock":
          "bg-opacity-destructive-10 text-destructive-alt",
        Limited:
          "bg-opacity-warning-10 text-warning-alt",
      }[availability];
      return (
        <Badge
          className={cn(
            "rounded-full",
            styles
          )}
        >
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
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "price", desc: false },
  ]);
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
      <div className="rounded-md border overflow-hidden">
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
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-muted/50">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="relative h-10 border-t select-none"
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
                  colSpan={columnFilterColumns.length}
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
        Data table with column filter
      </p>
    </div>
  );
}

export const ColumnFilter: Story = {
  render: () => <ColumnFilterDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "Data table with column filter example (text, range, select) as in shadcn/ui.",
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
import { Checkbox } from '@c4/reactui/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui/components/ui/table';
import { Input } from '@c4/reactui/components/ui/Input';
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui/components/ui/avatar';
import { Label } from '@c4/reactui/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@c4/reactui/components/ui/select';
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
    <div className="w-full max-w-5xl mx-auto px-4 space-y-4">
      <div className="flex flex-wrap gap-4">
        {table.getAllColumns()
          .filter(column => column.getCanFilter() && column.columnDef.meta?.filterVariant)
          .map(column => (
            <div key={column.id}>
              <ColumnFilterComponent column={column} />
            </div>
          ))}
      </div>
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