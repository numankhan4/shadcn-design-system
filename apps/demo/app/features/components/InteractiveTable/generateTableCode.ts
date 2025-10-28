export function generateTableCode({variant = 'invoice', className = 'w-full'}: {
    variant?: string;
    className?: string
}) {
    if (variant === 'invoice') {
        return `
import { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption } from '@c4/reactui';

<Table className="${className}">
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {/* Map your invoices data here */}
    {/* ... */}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={3}>Total</TableCell>
      <TableCell className="text-right">$2,500.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>
`.trim();
    }

    if (variant === 'user') {
        return `
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell, TableCaption } from '@c4/reactui';
import { Badge } from '@c4/reactui';

<Table className="${className}">
  <TableCaption>User management dashboard.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>User</TableHead>
      <TableHead>Email</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Role</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">Jane Doe</TableCell>
      <TableCell>jane@example.com</TableCell>
      <TableCell>
        <Badge variant="default">Active</Badge>
      </TableCell>
      <TableCell>Admin</TableCell>
    </TableRow>
    <TableRow>
      <TableCell className="font-medium">John Smith</TableCell>
      <TableCell>john@example.com</TableCell>
      <TableCell>
        <Badge variant="secondary">Inactive</Badge>
      </TableCell>
      <TableCell>User</TableCell>
    </TableRow>
  </TableBody>
</Table>
`.trim();
    }

    if (variant === 'orders') {
        return `
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell, TableCaption } from '@c4/reactui';
import { Badge } from '@c4/reactui';

<Table className="${className}">
  <TableCaption>Recent orders from your store.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">Order</TableHead>
      <TableHead>Customer</TableHead>
      <TableHead>Product</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Date</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {/* Map your orders data here */}
    {/* ... */}
  </TableBody>
</Table>
`.trim();
    }

    // Empty state
    return `
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell, TableCaption } from '@c4/reactui';

<Table className="${className}">
  <TableCaption>No data available.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell colSpan={2} className="text-center text-muted-foreground">No users found.</TableCell>
    </TableRow>
  </TableBody>
</Table>
`.trim();
}