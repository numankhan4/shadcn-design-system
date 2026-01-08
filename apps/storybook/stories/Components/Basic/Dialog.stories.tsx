import type {Meta, StoryObj} from "@storybook/react-vite";
import {Button} from "@c4/reactui/components/ui/Button";
import {Input} from "@c4/reactui/components/ui/Input";
import {Label} from "@c4/reactui/components/ui/label";
import {Avatar, AvatarFallback, AvatarImage} from "@c4/reactui/components/ui/avatar";
import {AlertTriangleIcon, CopyIcon, GemIcon, MailIcon, UserRoundIcon} from "@c4/shad-icons";

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@c4/reactui/components/ui/Dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@c4/reactui/components/ui/select"

import {Switch} from "@c4/reactui/components/ui/switch";

const meta: Meta<typeof Dialog> = {
    title: "Components/Basic/Dialog",
    component: Dialog,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default confirmation dialog example.
 */
export const Default: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Open Default Dialog</Button>
            </DialogTrigger>
            <DialogContent showCloseButton={false} className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-lg">Are you absolutely sure?</DialogTitle>
                    <DialogDescription className="text-sm">
                        This action cannot be undone. It will permanently delete your data from our servers.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button>Continue</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};

/**
 * Dialog with a form — demonstrates form input fields and actions.
 */
export const WithForm: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Open Form Dialog</Button>
            </DialogTrigger>
            <DialogContent 
                showCloseButton={false} 
                className="sm:max-w-md"
                onOpenAutoFocus={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-lg">Subscribe to Newsletter</DialogTitle>
                    <DialogDescription className="text-sm">
                        Enter your details below to get the latest updates.
                    </DialogDescription>
                </DialogHeader>
                <form className="grid gap-4 py-4">
                    <div className="flex flex-col gap-3">
                        <Label htmlFor="name">
                            Name
                        </Label>
                        <Input id="name" placeholder="John Doe" />
                    </div>
                    <div className="flex flex-col gap-3">
                        <Label htmlFor="email">
                            Email
                        </Label>
                        <Input id="email" placeholder="john@example.com" />
                    </div>
                    <div className="flex flex-col gap-3">
                        <Label htmlFor="plan">
                            Select Plan
                        </Label>
                        <Select defaultValue="basic">
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select a plan"/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="basic">Basic</SelectItem>
                                <SelectItem value="pro">Pro</SelectItem>
                                <SelectItem value="enterprise">Enterprise</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Switch id="updates"/>
                        <Label className="text-sm font-normal">
                            Send me occasional email updates
                        </Label>
                    </div>
                </form>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button type="submit">Submit</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};

/**
 * Scrollable dialog — used for long content.
 */
export const Scrollable: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Open Scrollable Dialog</Button>
            </DialogTrigger>
            <DialogContent showCloseButton={false} className="max-h-[70vh] flex flex-col sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-lg">Terms and Conditions</DialogTitle>
                    <DialogDescription className="text-sm">
                        Please read carefully before proceeding.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex-1 overflow-y-auto p-6 -mx-6">
                    <div className="space-y-3 text-sm text-muted-foreground">
                        {Array.from({length: 20}).map((_, i) => (
                            <p key={i}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel lacus eget ipsum
                                suscipit efficitur. Nulla facilisi. Integer suscipit, nisl sit amet vehicula
                                ullamcorper, nunc nisl convallis arcu, non posuere justo urna nec dolor.
                            </p>
                        ))}
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button>I Agree</Button>
                    </DialogClose>
                </DialogFooter>

            </DialogContent>
        </Dialog>
    ),
};

/**
 * Dialog with formatted custom content — avatar, icons, form, switch and text.
 */
export const WithFormattedContent: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Edit Profile</Button>
            </DialogTrigger>
          <DialogContent 
                showCloseButton={false}
                className="max-h-full flex flex-col sm:max-w-lg"
                onOpenAutoFocus={(e) => e.preventDefault()}
            >
                <DialogHeader className="flex flex-col items-center justify-center pt-2">
                    <Avatar className="h-16 w-16 mb-2">
                        {/* Using a placeholder image for demonstration */}
                        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn"/>
                        <AvatarFallback>SC</AvatarFallback>
                    </Avatar>
                    <DialogTitle className="text-lg">Edit Your Profile</DialogTitle>
                    <DialogDescription className="text-center text-sm">
                        Update your account details and profile picture.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex-1 overflow-y-auto p-6 -mx-6 pt-0">
                    <div className="space-y-3 text-sm text-muted-foreground">
                        <form className="grid gap-4 py-4">
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="username">
                                    Username
                                </Label>
                                <Input id="username" placeholder="John Doe" />
                            </div>
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="email">
                                    Email
                                </Label>
                                <Input id="email" placeholder="john@example.com" />
                            </div>
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="plan">
                                    Select Plan
                                </Label>
                                <Select defaultValue="basic">
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select a plan"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="basic">Basic</SelectItem>
                                        <SelectItem value="pro">Pro</SelectItem>
                                        <SelectItem value="enterprise">Enterprise</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Switch id="updates"/>
                                <Label className="text-sm font-normal">
                                    Save changes automatically
                                </Label>
                            </div>

                        </form>
                    </div>
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};

/**
 * Confirmation dialog with warning icon and centered actions.
 */
export const ConfirmationDialog: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="destructive">Delete Account</Button>
            </DialogTrigger>
            <DialogContent showCloseButton={false} className="sm:max-w-sm">
                <DialogHeader className="text-left">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-opacity-destructive-10">
                        <AlertTriangleIcon className="h-5 w-5 text-opacity-destructive-99"/>
                    </div>
                    <DialogTitle className="text-lg">Delete Account?</DialogTitle>
                    <DialogDescription className="text-sm">
                        This action cannot be undone. Your data will be permanently removed.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="flex justify-center gap-3 mt-3">
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button variant="destructive">Delete</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};

/**
 * Utility dialog for sharing content, featuring a read-only input and a copy action.
 */
export const ShareLinkDialog: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">Share</Button>
            </DialogTrigger>
            <DialogContent 
                showCloseButton={false}
                className="sm:max-w-md"
                onOpenAutoFocus={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-lg">Share Link</DialogTitle>
                    <DialogDescription className="text-sm">
                        Anyone with this link will be able to view this file.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex items-center space-x-2">
                    <div className="grid flex-1 gap-2">
                        <Label htmlFor="link" className="sr-only">
                            Link
                        </Label>
                        <Input
                            id="link"
                            defaultValue="https://designsystem.com/share/unique-id-12345"
                            readOnly
                        />
                    </div>
                    <Button type="submit" size="default" className="px-3">
                        <span className="sr-only">Copy</span>
                        <CopyIcon className="h-4 w-4"/>
                    </Button>
                </div>

                <DialogFooter className="sm:justify-end">
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">
                            Close
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};

