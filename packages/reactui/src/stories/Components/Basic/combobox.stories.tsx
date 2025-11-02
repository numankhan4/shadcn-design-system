import type {Meta, StoryObj} from '@storybook/react';
import * as React from 'react';
import { CheckIcon, ChevronsUpDownIcon, MoreHorizontalIcon } from "@c4/shad-icons";
import {Button} from '../../../components/ui/Button';
import {Popover, PopoverContent, PopoverTrigger} from '../../../components/ui/popover';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '../../../components/ui/command';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '../../../components/ui/dropdown-menu';
import {Drawer, DrawerContent, DrawerTrigger} from '../../../components/ui/drawer';
import {cn} from '../../../utils/cn';
import {useMediaQuery} from "../../../hooks/use-media-query";

// Types
type Framework = {
    value: string;
    label: string;
};

type Status = {
    value: string;
    label: string;
};

// Data
const frameworks: Framework[] = [
    {value: 'next.js', label: 'Next.js'},
    {value: 'sveltekit', label: 'SvelteKit'},
    {value: 'nuxt.js', label: 'Nuxt.js'},
    {value: 'remix', label: 'Remix'},
    {value: 'astro', label: 'Astro'},
];

const statuses: Status[] = [
    {value: 'backlog', label: 'Backlog'},
    {value: 'todo', label: 'Todo'},
    {value: 'in progress', label: 'In Progress'},
    {value: 'done', label: 'Done'},
    {value: 'canceled', label: 'Canceled'},
];

const labels = [
    'feature',
    'bug',
    'enhancement',
    'documentation',
    'design',
    'question',
    'maintenance',
];

// Basic Combobox Component
const BasicCombobox = ({
                           items = frameworks,
                           placeholder = 'Select framework...',
                           searchPlaceholder = 'Search framework...',
                           emptyText = 'No framework found.',
                           width = 'w-[200px]',
                           size = 'default',
                       }: {
    items?: Framework[];
    placeholder?: string;
    searchPlaceholder?: string;
    emptyText?: string;
    width?: string;
    size?: 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';
}) => {
    const [open, setOpen] = React.useState(false);
    const [value, setValue] = React.useState('');

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    size={size}
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn(width, 'justify-between')}
                >
                    {value ? items.find((item) => item.value === value)?.label : placeholder}
                    <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50"/>
                </Button>
            </PopoverTrigger>
            <PopoverContent className={cn(width, 'p-0')}>
                <Command>
                    <CommandInput placeholder={searchPlaceholder} className="h-9"/>
                    <CommandList>
                        <CommandEmpty>{emptyText}</CommandEmpty>
                        <CommandGroup>
                            {items.map((item) => (
                                <CommandItem
                                    key={item.value}
                                    value={item.value}
                                    onSelect={(currentValue) => {
                                        setValue(currentValue === value ? '' : currentValue);
                                        setOpen(false);
                                    }}
                                >
                                    {item.label}
                                    <CheckIcon
                                        className={cn(
                                            'ml-auto h-4 w-4',
                                            value === item.value ? 'opacity-100' : 'opacity-0'
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

// Popover Status Combobox
const PopoverCombobox = ({
                             items = statuses,
                             placeholder = '+ Set status',
                             size = 'default',
                         }: {
    items?: Status[];
    placeholder?: string;
    size?: 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';
}) => {
    const [open, setOpen] = React.useState(false);
    const [selectedStatus, setSelectedStatus] = React.useState<Status | null>(null);

    return (
        <div className="flex items-center space-x-4">
            <p className="text-sm text-muted-foreground">Status</p>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" size={size} className="w-[150px] justify-start">
                        {selectedStatus ? <>{selectedStatus.label}</> : <>{placeholder}</>}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0" side="right" align="start">
                    <Command>
                        <CommandInput placeholder="Change status..."/>
                        <CommandList>
                            <CommandEmpty>No results found.</CommandEmpty>
                            <CommandGroup>
                                {items.map((status) => (
                                    <CommandItem
                                        key={status.value}
                                        value={status.value}
                                        onSelect={(value) => {
                                            setSelectedStatus(
                                                items.find((priority) => priority.value === value) || null
                                            );
                                            setOpen(false);
                                        }}
                                    >
                                        {status.label}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
};

// Dropdown Menu with Combobox
const DropdownCombobox = ({
                              labelsList = labels,
                              initialLabel = 'feature',
                              taskText = 'Create a new project',
                          }: {
    labelsList?: string[];
    initialLabel?: string;
    taskText?: string;
}) => {
    const [label, setLabel] = React.useState(initialLabel);
    const [open, setOpen] = React.useState(false);

    return (
        <div
            className="flex w-full min-w-xs flex-col items-start justify-between rounded-md border px-4 py-3 sm:flex-row sm:items-center">
            <p className="text-sm font-medium leading-none">
                <span className="mr-2 rounded-lg bg-primary px-2 py-1 text-xs text-primary-foreground">
                    {label}
                </span>
                <span className="text-muted-foreground">{taskText}</span>
            </p>
            <DropdownMenu open={open} onOpenChange={setOpen}>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                        <MoreHorizontalIcon/>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[200px]">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuGroup>
                        <DropdownMenuItem>Assign to...</DropdownMenuItem>
                        <DropdownMenuItem>Set due date...</DropdownMenuItem>
                        <DropdownMenuSeparator/>
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger>Apply label</DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="p-0">
                                <Command>
                                    <CommandInput placeholder="Filter label..." autoFocus={true} className="h-9"/>
                                    <CommandList>
                                        <CommandEmpty>No label found.</CommandEmpty>
                                        <CommandGroup>
                                            {labelsList.map((l) => (
                                                <CommandItem
                                                    key={l}
                                                    value={l}
                                                    onSelect={(value) => {
                                                        setLabel(value);
                                                        setOpen(false);
                                                    }}
                                                >
                                                    {l}
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </DropdownMenuSubContent>
                        </DropdownMenuSub>
                        <DropdownMenuSeparator/>
                        <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};

// Responsive Combobox
const ResponsiveCombobox = ({
                                items = statuses,
                                placeholder = '+ Set status',
                                size = 'default',
                            }: {
    items?: Status[];
    placeholder?: string;
    size?: 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';
}) => {
    const [open, setOpen] = React.useState(false);
    const isDesktop = useMediaQuery('(min-width: 768px)');
    const [selectedStatus, setSelectedStatus] = React.useState<Status | null>(null);

    if (isDesktop) {
        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" size={size} className="w-[150px] justify-start">
                        {selectedStatus ? <>{selectedStatus.label}</> : <>{placeholder}</>}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0" align="start">
                    <StatusList setOpen={setOpen} setSelectedStatus={setSelectedStatus} items={items}/>
                </PopoverContent>
            </Popover>
        );
    }

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                <Button variant="outline" size={size} className="w-[150px] justify-start">
                    {selectedStatus ? <>{selectedStatus.label}</> : <>{placeholder}</>}
                </Button>
            </DrawerTrigger>
            <DrawerContent>
                <div className="mt-4 border-t">
                    <StatusList setOpen={setOpen} setSelectedStatus={setSelectedStatus} items={items}/>
                </div>
            </DrawerContent>
        </Drawer>
    );
};

function StatusList({
                        setOpen,
                        setSelectedStatus,
                        items = statuses,
                    }: {
    setOpen: (open: boolean) => void;
    setSelectedStatus: (status: Status | null) => void;
    items?: Status[];
}) {
    return (
        <Command>
            <CommandInput placeholder="Filter status..."/>
            <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>
                <CommandGroup>
                    {items.map((status) => (
                        <CommandItem
                            key={status.value}
                            value={status.value}
                            onSelect={(value) => {
                                setSelectedStatus(
                                    items.find((priority) => priority.value === value) || null
                                );
                                setOpen(false);
                            }}
                        >
                            {status.label}
                        </CommandItem>
                    ))}
                </CommandGroup>
            </CommandList>
        </Command>
    );
}

// Meta configuration
const meta: Meta = {
    title: 'Components/Basic/Combobox',
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Autocomplete input and command palette with a list of suggestions. The Combobox is built using a composition of the Popover and Command components.',
            },
        },
        visualTest: {
            disable: false,
            viewport: {
                width: 1280,
                height: 720,
            },
            threshold: 0.01,
        },
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

// Stories
export const Basic: Story = {
    render: (args) => <BasicCombobox {...args}/>,
    args: {
        items: frameworks,
        placeholder: 'Select framework...',
        searchPlaceholder: 'Search framework...',
        emptyText: 'No framework found.',
        width: 'w-[200px]',
        size: 'default',
    },
    argTypes: {
        items: {
            control: 'object',
            description: 'Array of items to display in the combobox',
        },
        placeholder: {
            control: 'text',
            description: 'Placeholder text when no item is selected',
        },
        searchPlaceholder: {
            control: 'text',
            description: 'Placeholder text for the search input',
        },
        emptyText: {
            control: 'text',
            description: 'Text to display when no items match the search',
        },
        width: {
            control: 'text',
            description: 'Width of the combobox',
        },
        size: {
            control: 'select',
            options: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'],
            description: 'Size of the trigger button (default: h-9, sm: h-8, lg: h-10, icon: size-9)',
        },
    },
    parameters: {
        docs: {
            description: {
                story: 'Basic combobox with search functionality for selecting frameworks.',
            },
        },
    },
};

export const PopoverStyle: Story = {
    render: (args) => <PopoverCombobox {...args}/>,
    args: {
        items: statuses,
        placeholder: '+ Set status',
        size: 'default',
    },
    argTypes: {
        items: {
            control: 'object',
            description: 'Array of status items',
        },
        placeholder: {
            control: 'text',
            description: 'Placeholder text for the trigger button',
        },
        size: {
            control: 'select',
            options: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'],
            description: 'Size of the trigger button',
        },
    },
    parameters: {
        docs: {
            description: {
                story: 'Combobox with a label and popover positioning for status selection.',
            },
        },
    },
};

export const DropdownMenuStyle: Story = {
    render: (args) => <DropdownCombobox {...args}/>,
    args: {
        labelsList: labels,
        initialLabel: 'feature',
        taskText: 'Create a new project',
    },
    argTypes: {
        labelsList: {
            control: 'object',
            description: 'Array of available labels',
        },
        initialLabel: {
            control: 'select',
            options: labels,
            description: 'Initially selected label',
        },
        taskText: {
            control: 'text',
            description: 'Task description text',
        },
    },
    parameters: {
        docs: {
            description: {
                story:
                    'Combobox integrated within a dropdown menu for applying labels to tasks. Demonstrates a more complex use case.',
            },
        },
    },
};

export const Responsive: Story = {
    render: (args) => <ResponsiveCombobox {...args}/>,
    args: {
        items: statuses,
        placeholder: '+ Set status',
        size: 'default',
    },
    argTypes: {
        items: {
            control: 'object',
            description: 'Array of status items',
        },
        placeholder: {
            control: 'text',
            description: 'Placeholder text for the trigger button',
        },
        size: {
            control: 'select',
            options: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'],
            description: 'Size of the trigger button (responsive)',
        },
    },
    parameters: {
        docs: {
            description: {
                story:
                    'Responsive combobox that uses Popover on desktop (≥768px) and Drawer on mobile. Resize your browser window to see the difference.',
            },
        },
    },
};

export const WithCustomWidth: Story = {
    render: (args) => <BasicCombobox {...args}/>,
    args: {
        items: frameworks,
        placeholder: 'Select framework...',
        searchPlaceholder: 'Search framework...',
        emptyText: 'No framework found.',
        width: 'w-[300px]',
        size: 'default',
    },
    parameters: {
        docs: {
            description: {
                story: 'Combobox with custom width to fit longer content.',
            },
        },
    },
};

export const WithCustomData: Story = {
    render: (args) => <BasicCombobox {...args}/>,
    args: {
        items: [
            {value: 'react', label: 'React'},
            {value: 'vue', label: 'Vue'},
            {value: 'angular', label: 'Angular'},
            {value: 'svelte', label: 'Svelte'},
            {value: 'solid', label: 'Solid'},
        ],
        placeholder: 'Select library...',
        searchPlaceholder: 'Search library...',
        emptyText: 'No library found.',
        width: 'w-[200px]',
        size: 'default',
    },
    parameters: {
        docs: {
            description: {
                story: 'Combobox with custom data set for UI libraries.',
            },
        },
    },
};

export const Sizes: Story = {
    render: () => (
        <div className="space-y-6">
            <div className="space-y-2">
                <p className="text-sm font-medium">Small Size</p>
                <BasicCombobox
                    items={frameworks}
                    placeholder="Small combobox..."
                    size="sm"
                    width="w-[220px]"
                />
                <p className="text-xs text-muted-foreground">
                    Height: 32px (h-8) | Padding: px-3 | Gap: 1.5
                </p>
            </div>

            <div className="space-y-2">
                <p className="text-sm font-medium">Default Size</p>
                <BasicCombobox
                    items={frameworks}
                    placeholder="Default combobox..."
                    size="default"
                    width="w-[220px]"
                />
                <p className="text-xs text-muted-foreground">
                    Height: 36px (h-9) | Padding: px-4 | Standard styling
                </p>
            </div>

            <div className="space-y-2">
                <p className="text-sm font-medium">Large Size</p>
                <BasicCombobox
                    items={frameworks}
                    placeholder="Large combobox..."
                    size="lg"
                    width="w-[220px]"
                />
                <p className="text-xs text-muted-foreground">
                    Height: 40px (h-10) | Padding: px-6 | Larger touch targets
                </p>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Different size variants for the Combobox trigger button. Sizes affect height, padding, and overall appearance.',
            },
        },
    },
};
