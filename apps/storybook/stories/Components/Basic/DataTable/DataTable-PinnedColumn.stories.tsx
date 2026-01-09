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
  PinOffIcon,
  EllipsisIcon,
  ArrowLeftFromLineIcon,
  ArrowRightFromLineIcon,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@c4/reactui'

const meta: Meta = {
  title: 'Components/Basic/DataTable',
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

// ==================== Story: Pinnable Columns ====================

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
  {
    productId: 1,
    productName: "Apple iPhone 14",
    category: "Smartphones",
    stockQuantity: 4550,
    price: 1500,
    supplier: "Dixon Electronics",
    discontinued: "no",
  },
  {
    productId: 2,
    productName: "Metal frame table",
    category: "Furniture",
    stockQuantity: 150,
    price: 540,
    supplier: "Milton Furniture",
    discontinued: "no",
  },
  {
    productId: 3,
    productName: "Xiaomi A series",
    category: "electronics",
    stockQuantity: 1500,
    price: 2200,
    supplier: "Xiaomi Electronics",
    discontinued: "yes",
  },
  {
    productId: 4,
    productName: "RC Monster Truck",
    category: "Toys",
    stockQuantity: 10500,
    price: 250,
    supplier: "Lego Toys",
    discontinued: "no",
  },
  {
    productId: 5,
    productName: "Glass Water Bottle",
    category: "Kitchenware",
    stockQuantity: 5503,
    price: 69,
    supplier: "Kitchen Essentials",
    discontinued: "no",
  },
  {
    productId: 6,
    productName: "BenQ Monitor 24",
    category: "Electronics",
    stockQuantity: 600,
    price: 1000,
    supplier: "BenQ Electronics",
    discontinued: "yes",
  },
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
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("productName")}</div>
    ),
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
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(price);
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
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("discontinued")}</div>
    ),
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
      <div className="rounded-md border overflow-hidden">
        <Table className="[&_td]:border-border [&_th]:border-border border-separate border-spacing-0 [&_tfoot_td]:border-t [&_th]:border-b [&_tr]:border-none [&_tr:not(:last-child)_td]:border-b">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const { column } = header;
                  const isPinned = column.getIsPinned();
                  const isLastLeftPinned =
                    isPinned === "left" && column.getIsLastColumn("left");
                  const isFirstRightPinned =
                    isPinned === "right" && column.getIsFirstColumn("right");

                  return (
                    <TableHead
                      key={header.id}
                      className="data-pinned:bg-muted relative h-10 truncate [&:not([data-pinned]):has(+[data-pinned])_div.cursor-col-resize:last-child]:opacity-0 [&[data-last-col=left]_div.cursor-col-resize:last-child]:opacity-0 [&[data-pinned=right]:last-child_div.cursor-col-resize:last-child]:opacity-0"
                      colSpan={header.colSpan}
                      style={{ ...getPinningStyles(column) }}
                      data-pinned={isPinned || undefined}
                      data-last-col={
                        isLastLeftPinned
                          ? "left"
                          : isFirstRightPinned
                          ? "right"
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate">
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </span>

                        {!header.isPlaceholder &&
                          header.column.getCanPin() &&
                          (header.column.getIsPinned() ? (
                            <Button
                              size="icon"
                              variant="ghost"
                              className="-mr-1 size-7 shadow-none"
                              onClick={() => header.column.pin(false)}
                              aria-label={`Unpin ${
                                header.column.columnDef.header as string
                              } column`}
                              title={`Unpin ${
                                header.column.columnDef.header as string
                              } column`}
                            >
                              <PinOffIcon
                                className="opacity-60"
                                size={16}
                                aria-hidden="true"
                              />
                            </Button>
                          ) : (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="-mr-1 size-7 shadow-none"
                                  aria-label={`Pin options for ${
                                    header.column.columnDef.header as string
                                  } column`}
                                  title={`Pin options for ${
                                    header.column.columnDef.header as string
                                  } column`}
                                >
                                  <EllipsisIcon
                                    className="opacity-60"
                                    size={16}
                                    aria-hidden="true"
                                  />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => header.column.pin("left")}
                                >
                                  <ArrowLeftFromLineIcon
                                    size={16}
                                    className="opacity-60"
                                    aria-hidden="true"
                                  />
                                  Stick to left
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => header.column.pin("right")}
                                >
                                  <ArrowRightFromLineIcon
                                    size={16}
                                    className="opacity-60"
                                    aria-hidden="true"
                                  />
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
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="border-b border-border"
                >
                  {row.getVisibleCells().map((cell) => {
                    const { column } = cell;
                    const isPinned = column.getIsPinned();
                    const isLastLeftPinned =
                      isPinned === "left" && column.getIsLastColumn("left");
                    const isFirstRightPinned =
                      isPinned === "right" && column.getIsFirstColumn("right");

                    return (
                      <TableCell
                        key={cell.id}
                        className="data-pinned:bg-background truncate"
                        style={{ ...getPinningStyles(column) }}
                        data-pinned={isPinned || undefined}
                        data-last-col={
                          isLastLeftPinned
                            ? "left"
                            : isFirstRightPinned
                            ? "right"
                            : undefined
                        }
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={pinnableProductColumns.length}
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
        Data table with pinnable columns
      </p>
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
- Visual indicators for pinned state`,
      },
      source: {
        code: `'use client'

import * as React from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@c4/reactui/components/ui/table';
import { Button } from '@c4/reactui/components/ui/Button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@c4/reactui/components/ui/dropdown-menu';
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
      <div className="rounded-md border overflow-hidden">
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
                      className="data-pinned:bg-muted relative h-10 truncate [&:not([data-pinned]):has(+[data-pinned])_div.cursor-col-resize:last-child]:opacity-0 [&[data-last-col=left]_div.cursor-col-resize:last-child]:opacity-0 [&[data-pinned=right]:last-child_div.cursor-col-resize:last-child]:opacity-0"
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
                        className="data-pinned:bg-background truncate"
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
}`,
      },
    },
  },
};