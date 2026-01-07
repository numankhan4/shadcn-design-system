// Shared utilities, types, and functions for DataTable stories
import * as React from "react";
import type { RowData } from "@tanstack/react-table";
import { Input } from "@c4/reactui/components/ui/Input";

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
export function cn(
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

// Common type definitions
export type Payment = {
  id: string;
  name: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

export type Product = {
  id: string;
  product: string;
  productImage: string;
  fallback: string;
  price: number;
  availability: string;
  rating: number;
};

export type Employee = {
  employeeId: number;
  firstName: string;
  lastName: string;
  jobTitle: string;
  department: string;
  dob: string;
  hireDate: string;
  salary: number;
};

export type ComprehensiveEmployee = {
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

export type ExportPayment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
  name: string;
};

export type OrganizationAccount = {
  id: string;
  organization: string;
  account: string;
  status: string;
  revenue: number;
  users: number;
  subRows?: OrganizationAccount[];
};

export type ServiceItem = {
  id: string;
  service: string;
  provider: string;
  status: string;
  price: number;
  users: number;
};

// Debounced Input component for filter performance
export function DebouncedInput({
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
