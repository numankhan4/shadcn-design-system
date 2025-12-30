import type {Meta, StoryObj} from '@storybook/react';
import * as React from 'react';
import { CheckIcon, ChevronsUpDownIcon, MoreHorizontalIcon } from "@c4/shad-icons";
import {Button} from '@c4/reactui/components/ui/Button';
import {Popover, PopoverContent, PopoverTrigger} from '@c4/reactui/components/ui/popover';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@c4/reactui/components/ui/command';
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
} from '@c4/reactui/components/ui/dropdown-menu';
import {Drawer, DrawerContent, DrawerTrigger} from '@c4/reactui/components/ui/drawer';
import {cn} from '@c4/reactui/lib/utils';
import {useMediaQuery} from "@c4/reactui/hooks/use-media-query";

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
                           width = 'w-full sm:w-[200px]',
                       }: {
    items?: Framework[];
    placeholder?: string;
    searchPlaceholder?: string;
    emptyText?: string;
    width?: string;
}) => {
    const [open, setOpen] = React.useState(false);
    const [value, setValue] = React.useState('');

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    size={'lg'}
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    aria-label={value ? items.find((item) => item.value === value)?.label : placeholder}
                    className={cn(width, 'justify-between bg-popover!')}
                >
                    {value ? items.find((item) => item.value === value)?.label : placeholder}
                    <ChevronsUpDownIcon className="ml-2 size-4 shrink-0 opacity-50"/>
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
                                    className='[&[data-selected="true"]]:bg-accent-alt [&[data-selected="true"]]:text-popover-foreground'
                                >
                                    {item.label}
                                    <CheckIcon
                                        className={cn(
                                            'ml-auto size-4',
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
                         }: {
    items?: Status[];
    placeholder?: string;
}) => {
    const [open, setOpen] = React.useState(false);
    const [selectedStatus, setSelectedStatus] = React.useState<Status | null>(null);

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full max-w-md mx-auto">
            <p className="text-sm text-muted-foreground whitespace-nowrap">Status</p>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full sm:w-[150px] justify-start bg-popover!"
                      aria-label={selectedStatus ? selectedStatus.label : placeholder}
                    >
                        {selectedStatus ? <>{selectedStatus.label}</> : <>{placeholder}</>}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full sm:w-[200px] p-0" align="center">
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
                                        className='[&[data-selected="true"]]:bg-accent-alt  [&[data-selected="true"]]:text-popover-foreground'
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
            className="flex w-full flex-col items-start justify-between gap-3 rounded-md border px-4 py-3 sm:flex-row sm:items-center sm:gap-0">
            <p className="text-sm font-medium leading-none">
        <span className="mr-2 rounded-lg bg-primary px-2 py-1 text-xs text-primary-foreground">
          {label}
        </span>
                <span className="text-muted-foreground">{taskText}</span>
            </p>
            <DropdownMenu open={open} onOpenChange={setOpen}>
                <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="self-end sm:self-auto bg-popover!"
                      aria-label="Open task actions menu"
                    >
                        <MoreHorizontalIcon className="size-4"/>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-full sm:w-[200px]">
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
                                                    className='[&[data-selected="true"]]:bg-accent-alt  [&[data-selected="true"]]:text-popover-foreground'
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
                            }: {
    items?: Status[];
    placeholder?: string;
}) => {
    const [open, setOpen] = React.useState(false);
    const isDesktop = useMediaQuery('(min-width: 768px)');
    const [selectedStatus, setSelectedStatus] = React.useState<Status | null>(null);

    if (isDesktop) {
        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full sm:w-[150px] justify-start bg-popover!"
                      aria-label={selectedStatus ? selectedStatus.label : placeholder}
                    >
                        {selectedStatus ? <>{selectedStatus.label}</> : <>{placeholder}</>}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full sm:w-[200px] p-0" align="start">
                    <StatusList setOpen={setOpen} setSelectedStatus={setSelectedStatus} items={items}/>
                </PopoverContent>
            </Popover>
        );
    }

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full sm:w-[150px] justify-start bg-popover!"
                  aria-label={selectedStatus ? selectedStatus.label : placeholder}
                >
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
                            className='[&[data-selected="true"]]:bg-accent-alt  [&[data-selected="true"]]:text-popover-foreground'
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
        width: 'w-full sm:w-[200px]',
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
    },
    parameters: {
        docs: {
            description: {
                story: 'Basic combobox with search functionality for selecting frameworks.',
            },
        },
    },
};

// All Sizes Combobox Component
const AllSizesCombobox = () => {
    const sizes = [
        { size: 'xs', height: 'h-7', fontSize: 'text-xs font-medium', labelSize: 'text-xs', label: 'Extra Small (xs)', specs: 'Height: 28px • Font: 12px' },
        { size: 'sm', height: 'h-8', fontSize: 'text-sm font-medium', labelSize: 'text-sm', label: 'Small (sm)', specs: 'Height: 32px • Font: 14px' },
        { size: 'md', height: 'h-9', fontSize: 'text-sm font-medium', labelSize: 'text-sm', label: 'Medium (md)', specs: 'Height: 36px • Font: 14px' },
        { size: 'lg', height: 'h-10', fontSize: 'text-sm font-medium', labelSize: 'text-sm', label: 'Large (lg)', specs: 'Height: 40px • Font: 14px' },
    ];

    return (
        <div className="w-full max-w-4xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sizes.map(({ size, height, fontSize, labelSize, label, specs }) => {
                    const [open, setOpen] = React.useState(false);
                    const [value, setValue] = React.useState('');

                    return (
                        <div key={size} className="space-y-2">
                            <div className="flex items-center justify-between mb-1">
                                <p className={cn(labelSize, "font-medium")}>{label}</p>
                                <p className="text-xs text-muted-foreground">{specs}</p>
                            </div>
                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        role="combobox"
                                        aria-expanded={open}
                                        aria-label={`${label} combobox`}
                                        className={cn(
                                            'w-full justify-between',
                                            height,
                                            fontSize
                                        )}
                                    >
                                        {value ? frameworks.find((item) => item.value === value)?.label : 'Select framework...'}
                                        <ChevronsUpDownIcon className={cn(
                                            'ml-2 shrink-0 opacity-50',
                                            size === 'xs' ? 'size-3' : size === 'sm' ? 'size-3.5' : 'size-4'
                                        )}/>
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-full p-0" align="start">
                                    <Command>
                                        <CommandInput 
                                            placeholder="Search framework..." 
                                            className={cn(height, fontSize)}
                                        />
                                        <CommandList>
                                            <CommandEmpty className={cn(fontSize, "py-4 text-center")}>No framework found.</CommandEmpty>
                                            <CommandGroup>
                                                {frameworks.map((item) => (
                                                    <CommandItem
                                                        key={item.value}
                                                        value={item.value}
                                                        onSelect={(currentValue) => {
                                                            setValue(currentValue === value ? '' : currentValue);
                                                            setOpen(false);
                                                        }}
                                                        className={cn(height, fontSize, "[&[data-selected=\"true\"]]:bg-accent-alt")}
                                                    >
                                                        {item.label}
                                                        <CheckIcon
                                                            className={cn(
                                                                'ml-auto',
                                                                size === 'xs' ? 'size-3' : size === 'sm' ? 'size-3.5' : 'size-4',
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
                        </div>
                    );
                })}
            </div>


        </div>
    );
};

export const AllSizes: Story = {
    render: () => <AllSizesCombobox />,
    parameters: {
        docs: {
            description: {
                story: 
                    'Combobox component in four different sizes: xs (28px), sm (32px), md (36px), and lg (40px). Each size maintains proper text alignment, icon scaling, and accessibility. Apply size classes directly to the Button trigger and Command components for consistent sizing across all elements.',
            },
            source: {
                code: `// ============================================
// Imports
// ============================================
import * as React from 'react';
import { Button } from '@/components/ui/Button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@/components/ui/command';
import { ChevronsUpDownIcon, CheckIcon } from '@c4/shad-icons';
import { cn } from '@/utils/cn';


// ============================================
// Extra Small (xs) - 28px height
// ============================================
const [open, setOpen] = React.useState(false);
const [value, setValue] = React.useState('');

<Popover open={open} onOpenChange={setOpen}>
  <PopoverTrigger asChild>
    <Button 
      variant="outline" 
      role="combobox"
      aria-expanded={open}
      className="h-7 text-xs justify-between"
    >
      {value ? frameworks.find((item) => item.value === value)?.label : 'Select framework...'}
      <ChevronsUpDownIcon className="ml-2 size-3 shrink-0 opacity-50" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-full p-0">
    <Command>
      <CommandInput placeholder="Search framework..." className="h-7 text-xs" />
      <CommandList>
        <CommandEmpty className="text-xs py-4">No framework found.</CommandEmpty>
        <CommandGroup>
          {frameworks.map((item) => (
            <CommandItem
              key={item.value}
              value={item.value}
              onSelect={(currentValue) => {
                setValue(currentValue === value ? '' : currentValue);
                setOpen(false);
              }}
              className="h-7 text-xs"
            >
              {item.label}
              <CheckIcon className={cn('ml-auto size-3', value === item.value ? 'opacity-100' : 'opacity-0')} />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  </PopoverContent>
</Popover>


// ============================================
// Small (sm) - 32px height
// ============================================
const [open, setOpen] = React.useState(false);
const [value, setValue] = React.useState('');

<Popover open={open} onOpenChange={setOpen}>
  <PopoverTrigger asChild>
    <Button 
      variant="outline" 
      role="combobox"
      aria-expanded={open}
      className="h-8 text-sm justify-between"
    >
      {value ? frameworks.find((item) => item.value === value)?.label : 'Select framework...'}
      <ChevronsUpDownIcon className="ml-2 size-3.5 shrink-0 opacity-50" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-full p-0">
    <Command>
      <CommandInput placeholder="Search framework..." className="h-8 text-sm" />
      <CommandList>
        <CommandEmpty className="text-sm py-4">No framework found.</CommandEmpty>
        <CommandGroup>
          {frameworks.map((item) => (
            <CommandItem
              key={item.value}
              value={item.value}
              onSelect={(currentValue) => {
                setValue(currentValue === value ? '' : currentValue);
                setOpen(false);
              }}
              className="h-8 text-sm"
            >
              {item.label}
              <CheckIcon className={cn('ml-auto size-3.5', value === item.value ? 'opacity-100' : 'opacity-0')} />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  </PopoverContent>
</Popover>


// ============================================
// Medium (md) - 36px height (Default)
// ============================================
const [open, setOpen] = React.useState(false);
const [value, setValue] = React.useState('');

<Popover open={open} onOpenChange={setOpen}>
  <PopoverTrigger asChild>
    <Button 
      variant="outline" 
      role="combobox"
      aria-expanded={open}
      className="h-9 text-sm justify-between"
    >
      {value ? frameworks.find((item) => item.value === value)?.label : 'Select framework...'}
      <ChevronsUpDownIcon className="ml-2 size-4 shrink-0 opacity-50" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-full p-0">
    <Command>
      <CommandInput placeholder="Search framework..." className="h-9 text-sm" />
      <CommandList>
        <CommandEmpty className="text-sm py-4">No framework found.</CommandEmpty>
        <CommandGroup>
          {frameworks.map((item) => (
            <CommandItem
              key={item.value}
              value={item.value}
              onSelect={(currentValue) => {
                setValue(currentValue === value ? '' : currentValue);
                setOpen(false);
              }}
              className="h-9 text-sm"
            >
              {item.label}
              <CheckIcon className={cn('ml-auto size-4', value === item.value ? 'opacity-100' : 'opacity-0')} />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  </PopoverContent>
</Popover>


// ============================================
// Large (lg) - 40px height
// ============================================
const [open, setOpen] = React.useState(false);
const [value, setValue] = React.useState('');

<Popover open={open} onOpenChange={setOpen}>
  <PopoverTrigger asChild>
    <Button 
      variant="outline" 
      role="combobox"
      aria-expanded={open}
      className="h-10 text-sm justify-between"
    >
      {value ? frameworks.find((item) => item.value === value)?.label : 'Select framework...'}
      <ChevronsUpDownIcon className="ml-2 size-4 shrink-0 opacity-50" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-full p-0">
    <Command>
      <CommandInput placeholder="Search framework..." className="h-10 text-sm" />
      <CommandList>
        <CommandEmpty className="text-sm py-4">No framework found.</CommandEmpty>
        <CommandGroup>
          {frameworks.map((item) => (
            <CommandItem
              key={item.value}
              value={item.value}
              onSelect={(currentValue) => {
                setValue(currentValue === value ? '' : currentValue);
                setOpen(false);
              }}
              className="h-10 text-sm"
            >
              {item.label}
              <CheckIcon className={cn('ml-auto size-4', value === item.value ? 'opacity-100' : 'opacity-0')} />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  </PopoverContent>
</Popover>`,
                type: 'code'
            }
        },
    },
};

export const PopoverStyle: Story = {
    render: (args) => <PopoverCombobox {...args}/>,
    args: {
        items: statuses,
        placeholder: '+ Set status',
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
        width: 'w-full sm:w-[300px]',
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
        width: 'w-full sm:w-[200px]',
    },
    parameters: {
        docs: {
            description: {
                story: 'Combobox with custom data set for UI libraries.',
            },
        },
    },
};
