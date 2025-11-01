import { Meta, StoryObj } from "@storybook/react";
import {
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableHead,
    TableRow,
    TableCell,
    TableCaption,
} from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card"

const meta: Meta<typeof Table> = {
    title: "Components/Basic/Table",
    component: Table,
    tags: ["autodocs"],
    parameters: {
        docs: {
            description: {
                component: 'A responsive table component.'
            }
        },
    },
    argTypes: {
        className: {
            control: "text",
            description: "Custom Tailwind classes for Table container",
            table: {
                type: { summary: "string" },
                defaultValue: { summary: "relative w-full overflow-auto" },
            },
        },
        children: {
            control: false,
            description: "Table content (header, body, footer, etc)",
            table: {
                type: { summary: "ReactNode" },
            },
        },
    },
    args: {
        className: "",
    },
};
export default meta;
type Story = StoryObj<typeof Table>;

export const InvoiceTable: Story = {
    args: {
        className: "border border-secondary rounded-lg shadow w-full",
    },
    render: (args) => {
        interface Invoice {
            invoice: string;
            paymentStatus: string;
            totalAmount: string;
            paymentMethod: string;
        }

        const invoices: Invoice[] = [
            {
                invoice: "INV001",
                paymentStatus: "Paid",
                totalAmount: "$250.00",
                paymentMethod: "Credit Card",
            },
            {
                invoice: "INV002",
                paymentStatus: "Pending",
                totalAmount: "$150.00",
                paymentMethod: "PayPal",
            },
            {
                invoice: "INV003",
                paymentStatus: "Unpaid",
                totalAmount: "$350.00",
                paymentMethod: "Bank Transfer",
            },
            {
                invoice: "INV004",
                paymentStatus: "Paid",
                totalAmount: "$450.00",
                paymentMethod: "Credit Card",
            },
            {
                invoice: "INV005",
                paymentStatus: "Paid",
                totalAmount: "$550.00",
                paymentMethod: "PayPal",
            },
            {
                invoice: "INV006",
                paymentStatus: "Pending",
                totalAmount: "$200.00",
                paymentMethod: "Bank Transfer",
            },
            {
                invoice: "INV007",
                paymentStatus: "Unpaid",
                totalAmount: "$300.00",
                paymentMethod: "Credit Card",
            },
        ]
        return (
            <div className="w-full max-w-4xl mx-auto p-6">
                <Table className={args.className}>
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
                        {invoices.map((invoice) => (
                            <TableRow key={invoice.invoice}>
                                <TableCell className="font-medium">{invoice.invoice}</TableCell>
                                <TableCell>{invoice.paymentStatus}</TableCell>
                                <TableCell>{invoice.paymentMethod}</TableCell>
                                <TableCell className="text-right">{invoice.totalAmount}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TableCell colSpan={3}>Total</TableCell>
                            <TableCell className="text-right">$2,500.00</TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </div>
        )
    },
    parameters: {
        docs: {
            source: {
                code: `render: () => {
        interface Invoice {
            invoice: string;
            paymentStatus: string;
            totalAmount: string;
            paymentMethod: string;
        }

        const invoices: Invoice[] = [
            {
                invoice: "INV001",
                paymentStatus: "Paid",
                totalAmount: "$250.00",
                paymentMethod: "Credit Card",
            },
            {
                invoice: "INV002",
                paymentStatus: "Pending",
                totalAmount: "$150.00",
                paymentMethod: "PayPal",
            },
            {
                invoice: "INV003",
                paymentStatus: "Unpaid",
                totalAmount: "$350.00",
                paymentMethod: "Bank Transfer",
            },
            {
                invoice: "INV004",
                paymentStatus: "Paid",
                totalAmount: "$450.00",
                paymentMethod: "Credit Card",
            },
            {
                invoice: "INV005",
                paymentStatus: "Paid",
                totalAmount: "$550.00",
                paymentMethod: "PayPal",
            },
            {
                invoice: "INV006",
                paymentStatus: "Pending",
                totalAmount: "$200.00",
                paymentMethod: "Bank Transfer",
            },
            {
                invoice: "INV007",
                paymentStatus: "Unpaid",
                totalAmount: "$300.00",
                paymentMethod: "Credit Card",
            },
        ]
        return (
            <div className="w-full max-w-4xl mx-auto p-6">
                <Table className="border border-secondary rounded-lg shadow w-full">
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
                        {invoices.map((invoice) => (
                            <TableRow key={invoice.invoice}>
                                <TableCell className="font-medium">{invoice.invoice}</TableCell>
                                <TableCell>{invoice.paymentStatus}</TableCell>
                                <TableCell>{invoice.paymentMethod}</TableCell>
                                <TableCell className="text-right">{invoice.totalAmount}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TableCell colSpan={3}>Total</TableCell>
                            <TableCell className="text-right">$2,500.00</TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </div>
        )
    }`
            }
        }
    },
    name: "Invoice Table",
};

export const UserManagement: Story = {
    render: () => (
        <Table>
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
    ),
    name: "User Management Table",
};

export const ResponsiveOrdersTable: Story = {
    render: () => {
        interface Order {
            id: string;
            customer: string;
            product: string;
            status: string;
            date: string;
            amount: string;
        }

        const orders: Order[] = [
            {
                id: "ORD001",
                customer: "John Doe",
                product: "MacBook Pro",
                status: "shipped",
                date: "2024-01-15",
                amount: "$2,499.00",
            },
            {
                id: "ORD002",
                customer: "Sarah Wilson",
                product: "iPhone 15",
                status: "delivered",
                date: "2024-01-16",
                amount: "$999.00",
            },
            {
                id: "ORD003",
                customer: "Mike Johnson",
                product: "AirPods Pro",
                status: "delivered",
                date: "2024-01-14",
                amount: "$249.00",
            },
            {
                id: "ORD004",
                customer: "Emma Brown",
                product: "iPad Air",
                status: "pending",
                date: "2024-01-17",
                amount: "$599.00",
            },
            {
                id: "ORD005",
                customer: "David Lee",
                product: "Apple Watch",
                status: "shipped",
                date: "2024-01-13",
                amount: "$399.00",
            },
        ]
        function getStatusBadgeVariant(status: string) {
            switch (status) {
                case "delivered":
                    return "default"
                case "shipped":
                    return "secondary"
                case "delivered":
                    return "outline"
                case "pending":
                    return "destructive"
                default:
                    return "outline"
            }
        }
        return (
            <div className="w-full max-w-4xl mx-auto sm:p-6">
                {/* Desktop Table */}
                <div className="hidden md:block">
                    <Table>
                        <TableCaption>Recent orders from your store.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px] text-sm">Order</TableHead>
                                <TableHead className="text-sm">Customer</TableHead>
                                <TableHead className="text-sm">Product</TableHead>
                                <TableHead className="text-sm">Status</TableHead>
                                <TableHead className="text-sm">Date</TableHead>
                                <TableHead className="text-right text-sm">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium text-xs">{order.id}</TableCell>
                                    <TableCell className="text-xs">{order.customer}</TableCell>
                                    <TableCell className="text-xs">{order.product}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusBadgeVariant(order.status)}>
                                            {order.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-xs">{order.date}</TableCell>
                                    <TableCell className="text-right text-xs">{order.amount}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                {/* Mobile Cards */}
                <div className="md:hidden space-y-4">
                    {orders.map((order) => (
                        <Card key={order.id} className="bg-card dark:bg-card border-border dark:border-border p-0">
                            <CardHeader className="pb-3 p-4">
                                <CardTitle className="flex items-center justify-between text-sm">
                                    <span className="font-semibold text-foreground dark:text-foreground">{order.id}</span>
                                    <Badge variant={getStatusBadgeVariant(order.status)}>
                                        {order.status}
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 p-4 pt-0">
                                <div className="flex justify-between">
                                    <span className="text-sm text-muted-foreground dark:text-muted-foreground">Customer</span>
                                    <span className="text-sm font-medium text-foreground dark:text-foreground">{order.customer}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-muted-foreground dark:text-muted-foreground">Product</span>
                                    <span className="text-sm font-medium text-foreground dark:text-foreground">{order.product}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-muted-foreground dark:text-muted-foreground">Date</span>
                                    <span className="text-sm font-medium text-foreground dark:text-foreground">{order.date}</span>
                                </div>
                                <div className="flex justify-between pt-1 border-t border-border dark:border-border">
                                    <span className="text-sm text-muted-foreground dark:text-muted-foreground">Amount</span>
                                    <span className="text-sm font-semibold text-foreground dark:text-foreground">{order.amount}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        )
    },
    name: "Responsive Orders Table",
};

export const EmptyState: Story = {
    render: () => (
        <Table>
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
    ),
    name: "Empty State Table",
};



