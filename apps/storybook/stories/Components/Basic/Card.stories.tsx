import { Meta, StoryObj } from "@storybook/react-vite";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
    CardAction,
} from "@c4/reactui/components/ui/card";
import { StarIcon, TrendingUpIcon, UsersIcon, DollarSignIcon, ActivityIcon } from "@c4/shad-icons"
import { Button } from "@c4/reactui/components/ui/Button";
import { Input } from "@c4/reactui/components/ui/Input"
import { Label } from "@c4/reactui/components/ui/label";

const meta: Meta<typeof Card> = {
    title: "Components/Basic/Card",
    component: Card,
    tags: ["autodocs"],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Displays a card with header, content, and footer.'
            }
        },
    },
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Basic: Story = {
    render: () => (
        <div className="w-full flex justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Card Title</CardTitle>
                    <CardDescription>This is a card description.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Card content goes here. You can put text, images, forms, or any custom elements.</p>
                </CardContent>
                <CardFooter>
                    <Button className="ml-auto">Action</Button>
                </CardFooter>
            </Card>
        </div>
    ),
    name: "Basic Card",
};
export const CardWithForm: Story = {
    render: () => (
        <>
            <Card className="sm:min-w-96">
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                    <CardAction>
                        <Button variant="link" className="p-0 h-auto text-xs text-card-foreground underline">Sign Up</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email" className="text-sm">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    required
                                    className="h-9 sm:h-10"
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password" className="text-sm">Password</Label>
                                    <a
                                        href="#"
                                        className="ml-auto inline-block text-xs underline-offset-4 hover:underline text text-muted-foreground"
                                    >
                                        Forgot your password?
                                    </a>
                                </div>
                                <Input id="password" type="password" required className="h-9 sm:h-10" />
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button type="submit" className="w-full text-sm">
                        Login
                    </Button>
                    <Button variant="outline" className="w-full text-sm">
                        Login with Google
                    </Button>
                </CardFooter>
            </Card>
        </>
    ),
    name: "Card with Form",
};


export const Stats: Story = {
    render: () => (
        <div className="w-full p-4 md:p-6 flex justify-center">
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full max-w-7xl">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$45,231.89</div>
                        <p className="text-xs text-muted-foreground">
                            +20.1% from last month
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
                        <UsersIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+2350</div>
                        <p className="text-xs text-muted-foreground">
                            +180.1% from last month
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Sales</CardTitle>
                        <TrendingUpIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+12,234</div>
                        <p className="text-xs text-muted-foreground">
                            +19% from last month
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Now</CardTitle>
                        <ActivityIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+573</div>
                        <p className="text-xs text-muted-foreground">
                            +201 since last hour
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    ),
    name: "Stats Card",
};

export const Product: Story = {
    render: () => (
        <div className="w-full p-4 md:p-6 flex justify-center">
            <Card className="w-full max-w-xs sm:w-72">
                <CardContent className="px-6 py-0">
                    <div className="aspect-square rounded-md bg-secondary mb-6">
                        <div className="flex items-center justify-center h-full text-foreground text-xs">
                            Product Image
                        </div>
                    </div>
                    <CardTitle className="text-base mb-1">Wireless Headphones</CardTitle>
                    <CardDescription className="text-xs mb-2 line-clamp-2">
                        High-quality wireless headphones
                    </CardDescription>
                    <div className="flex items-center space-x-1 mb-6">
                        <div className="flex">
                            {[1, 2, 3, 4].map((star) => (
                                <StarIcon
                                    key={star}
                                    className="h-3 w-3 fill-yellow-400 text-yellow-400"
                                />
                            ))}
                            <StarIcon className="h-3 w-3 text-gray-300" />
                        </div>
                        <span className="text-xs text-muted-foreground">(4.0)</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-lg font-bold">$199</span>
                        <Button size="sm" className="text-xs">Add</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    ),
    name: "Product Card",
};


