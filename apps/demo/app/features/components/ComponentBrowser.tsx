'use client';

import * as React from 'react';
import { useState, useMemo } from 'react';

import {
  Button,
  Input,
  Textarea,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Badge,
  Alert,
  AlertDescription,
  AlertTitle,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  Progress,
  Switch,
  Checkbox,
  Separator,
  Slider,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
  MenubarCheckboxItem,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  Spinner,
  RadioGroup,
  RadioGroupItem,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Calendar,
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  SignatureRoot,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
  SignatureTabs,
  ConfettiButton,
  Tree,
  ColorPicker,
  Folder,
  File,
  ColorPickerSelection,
  ColorPickerEyeDropper,
  ColorPickerHue,
  ColorPickerAlpha,
  ColorPickerOutput,
  ColorPickerFormat,
  FABRoot,
  FABTrigger,
  FABMenu,
  FABItem,
  FABLabel,
  FABBadge,
} from '@c4/reactui';


import { ChevronRight, Settings, Users, Search, Plus, UserPlus, Mail, PlusCircle, MoreHorizontal, DollarSign, Star, Check, ChevronsUpDown, User, Lock, Bell, ListCollapse, ReceiptText, ShieldCheck } from 'lucide-react';
import {CodeBlock, FilterBar, SearchBar, Section} from "@/app/ui";
import {generateComponentCode} from "@/app/utils/helpers";
import {componentCategories} from "@/app/utils/navigation";
import {useSearch} from "@/app/hooks";

interface ComponentInfo {
  name: string;
  category: string;
  description: string;
  component: React.ComponentType<any>;
  defaultProps?: Record<string, any>;
  examples?: Array<{
    name: string;
    props: Record<string, any>;
    children?: React.ReactNode;
  }>;
}

// Combobox example components
const BasicFrameworkSelector = () => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState('');
  const frameworks = [
    { value: 'next.js', label: 'Next.js' },
    { value: 'sveltekit', label: 'SvelteKit' },
    { value: 'nuxt.js', label: 'Nuxt.js' },
    { value: 'remix', label: 'Remix' },
    { value: 'astro', label: 'Astro' },
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {value ? frameworks.find((framework) => framework.value === value)?.label : 'Select framework...'}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search framework..." />
          <CommandList>
            <CommandEmpty>No framework found.</CommandEmpty>
            <CommandGroup>
              {frameworks.map((framework) => (
                <CommandItem
                  key={framework.value}
                  value={framework.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? '' : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${value === framework.value ? 'opacity-100' : 'opacity-0'}`}
                  />
                  {framework.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

const StatusSelector = () => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState('');
  const statuses = [
    { value: 'backlog', label: 'Backlog' },
    { value: 'todo', label: 'Todo' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
    { value: 'canceled', label: 'Canceled' },
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {value ? statuses.find((status) => status.value === value)?.label : 'Select status...'}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search status..." />
          <CommandList>
            <CommandEmpty>No status found.</CommandEmpty>
            <CommandGroup>
              {statuses.map((status) => (
                <CommandItem
                  key={status.value}
                  value={status.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? '' : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${value === status.value ? 'opacity-100' : 'opacity-0'}`}
                  />
                  {status.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

const WideCombobox = () => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState('');
  const libraries = [
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue.js' },
    { value: 'angular', label: 'Angular' },
    { value: 'svelte', label: 'Svelte' },
    { value: 'solid', label: 'SolidJS' },
    { value: 'alpine', label: 'Alpine.js' },
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[300px] justify-between"
        >
          {value ? libraries.find((library) => library.value === value)?.label : 'Select JavaScript library...'}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput placeholder="Search libraries..." />
          <CommandList>
            <CommandEmpty>No library found.</CommandEmpty>
            <CommandGroup>
              {libraries.map((library) => (
                <CommandItem
                  key={library.value}
                  value={library.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? '' : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${value === library.value ? 'opacity-100' : 'opacity-0'}`}
                  />
                  {library.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

// Component definitions with examples
const componentData: ComponentInfo[] = [
  {
    name: 'Calendar',
    category: 'Input',
    description: 'Date picker with range and day selection',
    component: Calendar,
    examples: [
      {
        name: 'Default',
        props: {},
      },
      {
        name: 'With Range Selection',
        props: { mode: 'range' },
      },
      {
        name: 'With Multiple Selection',
        props: { mode: 'multiple' },
      },
    ],
  },
  {
    name: 'Button',
    category: 'Input',
    description: 'Displays a button with various styles and states',
    component: Button,
    examples: [
      { name: 'Primary', props: { variant: 'default' }, children: 'Primary Button' },
      { name: 'Secondary', props: { variant: 'secondary' }, children: 'Secondary Button' },
      { name: 'Destructive', props: { variant: 'destructive' }, children: 'Delete' },
      { name: 'Outline', props: { variant: 'outline' }, children: 'Outline Button' },
      { name: 'Ghost', props: { variant: 'ghost' }, children: 'Ghost Button' },
      { name: 'Small', props: { size: 'sm' }, children: 'Small Button' },
      { name: 'Large', props: { size: 'lg' }, children: 'Large Button' },
      { name: 'Loading', props: { disabled: true }, children: 'Loading...' },
    ]
  },
  {
    name: 'Input',
    category: 'Input',
    description: 'Text input field with various states',
    component: Input,
    examples: [
      { name: 'Default', props: { placeholder: 'Enter text...' } },
      { name: 'With value', props: { value: 'Sample text', readOnly: true } },
      { name: 'Disabled', props: { placeholder: 'Disabled input', disabled: true } },
      { name: 'Email type', props: { type: 'email', placeholder: 'Enter email...' } },
    ]
  },
  {
    name: 'Select',
    category: 'Input',
    description: 'Dropdown selection component with multiple variants and grouping options',
    component: Select,
    examples: [
      {
        name: 'Basic',
        props: {},
        children: (
          <Select>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="orange">Orange</SelectItem>
              <SelectItem value="grape">Grape</SelectItem>
            </SelectContent>
          </Select>
        )
      },
      {
        name: 'With Groups',
        props: {},
        children: (
          <Select>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select food" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruits</SelectLabel>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
                <SelectItem value="orange">Orange</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>Vegetables</SelectLabel>
                <SelectItem value="carrot">Carrot</SelectItem>
                <SelectItem value="broccoli">Broccoli</SelectItem>
                <SelectItem value="spinach">Spinach</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        )
      },
      {
        name: 'With Icons',
        props: {},
        children: (
          <Select>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Choose platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="github">
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </span>
              </SelectItem>
              <SelectItem value="google">
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  </svg>
                  Google
                </span>
              </SelectItem>
              <SelectItem value="twitter">
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                  Twitter
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        )
      },
      {
        name: 'Small Size',
        props: {},
        children: (
          <Select>
            <SelectTrigger className="w-40" size="sm">
              <SelectValue placeholder="Small select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="xs">Extra Small</SelectItem>
              <SelectItem value="sm">Small</SelectItem>
              <SelectItem value="md">Medium</SelectItem>
              <SelectItem value="lg">Large</SelectItem>
            </SelectContent>
          </Select>
        )
      },
      {
        name: 'Disabled State',
        props: {},
        children: (
          <Select disabled>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Disabled select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="option1">Option 1</SelectItem>
              <SelectItem value="option2">Option 2</SelectItem>
            </SelectContent>
          </Select>
        )
      }
    ]
  },
  {
    name: 'Combobox',
    category: 'Input',
    description: 'Autocomplete input and command palette with a list of suggestions',
    component: Popover, // We'll use Popover as the base component for simplicity
    examples: [
      {
        name: 'Basic Framework Selector',
        props: {},
        children: <BasicFrameworkSelector />
      },
      {
        name: 'Status Selector',
        props: {},
        children: <StatusSelector />
      },
      {
        name: 'With Custom Width',
        props: {},
        children: <WideCombobox />
      }
    ]
  },
  {
    name: 'Menubar',
    category: 'Navigation',
    description: 'A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands',
    component: Menubar,
    examples: [
      {
        name: 'Default',
        props: {},
        children: (
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  New Tab <MenubarShortcut>⌘T</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>New Window</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Share</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Print</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  Undo <MenubarShortcut>⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Redo <MenubarShortcut>⌘⇧Z</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  Cut <MenubarShortcut>⌘X</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Copy <MenubarShortcut>⌘C</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Paste <MenubarShortcut>⌘V</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>View</MenubarTrigger>
              <MenubarContent>
                <MenubarCheckboxItem>Show Sidebar</MenubarCheckboxItem>
                <MenubarCheckboxItem checked>
                  Show Status Bar
                </MenubarCheckboxItem>
                <MenubarSeparator />
                <MenubarItem>Hide Toolbar</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        )
      },
      {
        name: 'Simple Structure',
        props: {},
        children: (
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>New</MenubarItem>
                <MenubarItem>Open</MenubarItem>
                <MenubarItem>Save</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Exit</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Cut</MenubarItem>
                <MenubarItem>Copy</MenubarItem>
                <MenubarItem>Paste</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>View</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Zoom In</MenubarItem>
                <MenubarItem>Zoom Out</MenubarItem>
                <MenubarItem>Full Screen</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        )
      },
      {
        name: 'With Keyboard Shortcuts',
        props: {},
        children: (
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  New File <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Open File <MenubarShortcut>⌘O</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Save <MenubarShortcut>⌘S</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Save As... <MenubarShortcut>⌘⇧S</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  Print <MenubarShortcut>⌘P</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  Undo <MenubarShortcut>⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Redo <MenubarShortcut>⌘⇧Z</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  Cut <MenubarShortcut>⌘X</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Copy <MenubarShortcut>⌘C</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Paste <MenubarShortcut>⌘V</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  Select All <MenubarShortcut>⌘A</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Find <MenubarShortcut>⌘F</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Replace <MenubarShortcut>⌘H</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        )
      }
    ]
  },
  {
    name: 'InputOTP',
    category: 'Input',
    description: 'One-time password input field with customizable layout and validation',
    component: InputOTP,
    examples: [
      {
        name: 'Default',
        props: {},
        children: (
          <InputOTP maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        )
      },
      {
        name: 'Pattern (Numbers Only)',
        props: {},
        children: (
          <InputOTP maxLength={4} pattern="^[0-9]+$">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        )
      },
      {
        name: 'With Form',
        props: {},
        children: (
          <div className="space-y-2">
            <Label htmlFor="pin">One-time password</Label>
            <InputOTP maxLength={6} id="pin">
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
            <p className="text-xs text-gray-600">Please enter the one-time password sent to your device.</p>
          </div>
        )
      }
    ]
  },
  {
    name: 'Textarea',
    category: 'Input',
    description: 'Multi-line text input with various configurations and states',
    component: Textarea,
    examples: [
      {
        name: 'Default',
        props: { placeholder: 'Type your message here.' },
        children: null
      },
      {
        name: 'Disabled',
        props: { disabled: true, placeholder: 'Type your message here.' },
        children: null
      },
      {
        name: 'With Error',
        props: {},
        children: (
          <div className="grid w-full gap-1.5">
            <Label htmlFor="feedback">Feedback</Label>
            <Textarea
              id="feedback"
              placeholder="Type your message here."
              className="border-red-500 focus-visible:ring-red-500"
            />
            <p className="text-sm text-red-500">This field is required.</p>
          </div>
        )
      },
      {
        name: 'With Label',
        props: {},
        children: (
          <div className="grid w-full gap-1.5">
            <Label htmlFor="message">Your message</Label>
            <Textarea
              id="message"
              placeholder="Type your message here."
              aria-describedby="message-desc"
            />
            <p id="message-desc" className="text-sm text-slate-500">
              Please keep your message concise and relevant.
            </p>
          </div>
        )
      }
    ]
  },
  {
    name: 'Badge',
    category: 'Display',
    description: 'Small status indicator or label with multiple variants and interactive options',
    component: Badge,
    examples: [
      {
        name: 'Default',
        props: { variant: 'default' },
        children: (
          <Badge>Default</Badge>
        )
      },
      {
        name: 'Secondary',
        props: { variant: 'secondary' },
        children: (
          <Badge variant="secondary">Secondary</Badge>
        )
      },
      {
        name: 'Destructive',
        props: { variant: 'destructive' },
        children: (
          <Badge variant="destructive">Destructive</Badge>
        )
      },
      {
        name: 'Outline',
        props: { variant: 'outline' },
        children: (
          <Badge variant="outline">Outline</Badge>
        )
      },
      {
        name: 'All Variants',
        props: {},
        children: (
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        )
      },
      {
        name: 'With Icons',
        props: {},
        children: (
          <div className="flex flex-wrap gap-2">
            <Badge>
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Verified
            </Badge>
            <Badge variant="secondary">
              New
              <svg className="w-3 h-3 ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Badge>
          </div>
        )
      },
      {
        name: 'Interactive',
        props: {},
        children: (
          <div className="flex flex-wrap gap-2">
            <Badge
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => alert('Clickable badge clicked!')}
              role="button"
            >
              Clickable
            </Badge>
            <Badge
              variant="secondary"
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => alert('Filter clicked!')}
              role="button"
            >
              Filter
            </Badge>
          </div>
        )
      },
      {
        name: 'Status Badges',
        props: {},
        children: (
          <div className="flex flex-wrap gap-2">
            <Badge className="border-transparent bg-green-500 text-white hover:bg-green-600">Active</Badge>
            <Badge className="border-transparent bg-yellow-500 text-white hover:bg-yellow-600">Pending</Badge>
            <Badge variant="destructive">Inactive</Badge>
            <Badge variant="secondary">Draft</Badge>
          </div>
        )
      },
      {
        name: 'Shapes and Sizes',
        props: {},
        children: (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge className="text-xs px-2 py-0.5">Small</Badge>
              <Badge className="text-xs px-2.5 py-0.5">Default</Badge>
              <Badge className="text-sm px-3 py-1">Large</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="rounded-sm">Square</Badge>
              <Badge className="rounded-md">Rounded</Badge>
              <Badge className="rounded-full">Pill</Badge>
            </div>
          </div>
        )
      }
    ]
  },
  {
    name: 'Spinner',
    category: 'Feedback',
    description: 'Indicates loading or processing state.',
    component: Spinner,
    examples: [
      {
        name: 'Default',
        props: {},
        children: <Spinner />
      },
      {
        name: 'With Label',
        props: {},
        children: (
          <div className="flex items-center gap-2">
            <Spinner />
            <span>Loading data...</span>
          </div>
        )
      },
      {
        name: 'Sizes',
        props: {},
        children: (
          <div className="flex items-center gap-6">
            <Spinner className="size-3" />
            <Spinner className="size-4" />
            <Spinner className="size-6" />
            <Spinner className="size-8" />
          </div>
        )
      },
      {
        name: 'Colors',
        props: {},
        children: (
          <div className="flex items-center gap-6">
            <Spinner className="size-6 text-red-500" />
            <Spinner className="size-6 text-green-500" />
            <Spinner className="size-6 text-blue-500" />
            <Spinner className="size-6 text-yellow-500" />
            <Spinner className="size-6 text-purple-500" />
          </div>
        )
      },
      {
        name: 'With Button',
        props: {},
        children: (
          <div className="flex items-center gap-4">
            <Button className="btn btn-primary" disabled>
              <Spinner className="size-4" /> Loading...
            </Button>
          </div>
        )
      },
      {
        name: 'With Badge',
        props: {},
        children: (
          <div className="flex items-center gap-4">
            <Badge variant='default'>
              <Spinner className="size-4" /> Syncing
            </Badge>
          </div>
        )
      }
      // Add more variants as needed from your story
    ]
  },
  {
    name: 'Pagination',
    category: 'Navigation',
    description: 'Component for navigating between pages of content.',
    component: Pagination,
    examples: [
      {
        name: 'Default',
        props: {},
        children: (
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">8</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        ),
      },
    ],
  },
  {
    name: 'Card',
    category: 'Layout',
    description: 'Container for displaying related information with optional header, content, and footer',
    component: Card,
    examples: [
      {
        name: 'Basic',
        props: {},
        children: (
          <Card className="w-96">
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
        )
      },
      {
        name: 'With Form',
        props: {},
        children: (
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>
                Enter your email below to login to your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" required />
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button type="submit" className="w-full">
                Login
              </Button>
              <Button variant="outline" className="w-full">
                Login with Google
              </Button>
            </CardFooter>
          </Card>
        )
      },
      {
        name: 'Stats Card',
        props: {},
        children: (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 w-full max-w-4xl">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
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
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+2350</div>
                <p className="text-xs text-muted-foreground">
                  +180.1% from last month
                </p>
              </CardContent>
            </Card>
          </div>
        )
      },
      {
        name: 'Product Card',
        props: {},
        children: (
          <Card className="w-48">
            <CardContent className="p-3">
              <div className="aspect-square rounded-md bg-gray-200 mb-2">
                <div className="flex items-center justify-center h-full text-muted-foreground text-xs">
                  Product Image
                </div>
              </div>
              <CardTitle className="text-sm mb-1">Wireless Headphones</CardTitle>
              <CardDescription className="text-xs mb-2 line-clamp-2">
                High-quality wireless headphones
              </CardDescription>
              <div className="flex items-center space-x-1 mb-2">
                <div className="flex">
                  {[1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="h-3 w-3 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <Star className="h-3 w-3 text-gray-300" />
                </div>
                <span className="text-xs text-muted-foreground">(4.0)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">$199</span>
                <Button size="sm" className="text-xs px-2 py-1 h-7">Add</Button>
              </div>
            </CardContent>
          </Card>
        )
      }
    ]
  },
  {
    name: 'Alert',
    category: 'Feedback',
    description: 'Displays important messages and notifications',
    component: Alert,
    examples: [
      {
        name: 'Default',
        props: {},
        children: (
          <Alert>
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
              You can add components to your app using the cli.
            </AlertDescription>
          </Alert>
        )
      },
      {
        name: 'Destructive',
        props: {},
        children: (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Your session has expired. Please log in again.
            </AlertDescription>
          </Alert>
        )
      }
    ]
  },
  {
    name: 'AlertDialog',
    category: 'Feedback',
    description: 'Modal dialog for critical confirmations and destructive actions',
    component: AlertDialog,
    examples: [
      {
        name: 'Confirmation',
        props: {},
        children: (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">Delete Account</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your account
                  and remove your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )
      },
      {
        name: 'Warning',
        props: {},
        children: (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Clear Data</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear all data?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will remove all your saved preferences and data.
                  This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Clear Data</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )
      }
    ]
  },
  {
    name: 'Dialog',
    category: 'Feedback',
    description: 'Modal dialog for general content, forms, and user interactions',
    component: Dialog,
    examples: [
      {
        name: 'Default',
        props: {},
        children: (
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you're done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="name" className="text-right text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    defaultValue="Pedro Duarte"
                    className="col-span-3 h-10 px-3 rounded-md border border-input bg-background"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="username" className="text-right text-sm font-medium">
                    Username
                  </label>
                  <input
                    id="username"
                    defaultValue="@peduarte"
                    className="col-span-3 h-10 px-3 rounded-md border border-input bg-background"
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>Save Changes</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )
      },
      {
        name: 'With Form',
        props: {},
        children: (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Subscribe</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Subscribe to Newsletter</DialogTitle>
                <DialogDescription>
                  Enter your details below to get the latest updates.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="flex flex-col gap-3">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    placeholder="john@example.com"
                    className="h-10 px-3 rounded-md border border-input bg-background"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="updates" className="rounded border border-input" />
                  <label htmlFor="updates" className="text-sm cursor-pointer">
                    Send me occasional email updates
                  </label>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>Subscribe</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )
      },
      {
        name: 'Confirmation',
        props: {},
        children: (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="destructive">Delete Item</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm Deletion</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete this item? This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant="destructive">Delete</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )
      }
    ]
  },
  {
    name: 'Avatar',
    category: 'Display',
    description: 'Display user profile pictures or initials',
    component: Avatar,
    examples: [
      {
        name: 'With Image',
        props: {},
        children: (
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        )
      },
      {
        name: 'Fallback',
        props: {},
        children: (
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        )
      }
    ]
  },
  {
    name: 'AvatarGroup',
    category: 'Display',
    description: 'Display multiple user avatars in an overlapping group',
    component: Avatar, // Use Avatar as base component
    examples: [
      {
        name: 'Default Group',
        props: {},
        children: (
          <div className="flex -space-x-2">
            <Avatar className="border-2 border-background">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar className="border-2 border-background">
              <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <Avatar className="border-2 border-background">
              <AvatarImage src="https://github.com/nextjs.png" alt="@nextjs" />
              <AvatarFallback>NJ</AvatarFallback>
            </Avatar>
            <Avatar className="border-2 border-background">
              <AvatarFallback>+2</AvatarFallback>
            </Avatar>
          </div>
        )
      },
      {
        name: 'Large Size',
        props: {},
        children: (
          <div className="flex -space-x-3">
            <Avatar className="h-12 w-12 border-2 border-background">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar className="h-12 w-12 border-2 border-background">
              <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <Avatar className="h-12 w-12 border-2 border-background">
              <AvatarFallback>+3</AvatarFallback>
            </Avatar>
          </div>
        )
      }
    ]
  },
  {
    name: 'Accordion',
    category: 'Layout',
    description: 'Collapsible content sections with smooth animations',
    component: Accordion,
    examples: [
      {
        name: 'Single Accordion',
        props: {},
        children: (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern and uses proper keyboard navigation.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is it styled?</AccordionTrigger>
              <AccordionContent>
                Yes. It comes with default styles that match the design system aesthetics.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )
      },
      {
        name: 'Multiple Accordion',
        props: {},
        children: (
          <Accordion type="multiple" className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Features</AccordionTrigger>
              <AccordionContent>
                Multiple items can be opened simultaneously with the multiple type.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Performance</AccordionTrigger>
              <AccordionContent>
                Built with performance in mind using efficient animations.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )
      },
      {
        name: 'Nested Accordion',
        props: {},
        children: (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <Settings className="h-4 w-4 text-gray-600" />
                  <span>Account Settings</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-7">
                <div className="space-y-2">
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                      <ChevronRight className="h-3 w-3 transition-transform" />
                      Profile Information
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                      Update your name, email, and profile picture. Changes are saved automatically.
                    </CollapsibleContent>
                  </Collapsible>
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                      <ChevronRight className="h-3 w-3 transition-transform" />
                      Password Settings
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                      Change your password, enable two-factor authentication, and manage security settings.
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-gray-600" />
                  <span>Team Management</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-7">
                <div className="space-y-2">
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                      <ChevronRight className="h-3 w-3 transition-transform" />
                      Team Members
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                      Invite new members, manage roles and permissions, and remove inactive users.
                    </CollapsibleContent>
                  </Collapsible>
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                      <ChevronRight className="h-3 w-3 transition-transform" />
                      Roles & Permissions
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                      Create custom roles, assign permissions, and control access to different features.
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )
      }
    ]
  },
  {
    name: 'DropdownMenu',
    category: 'Navigation',
    description: 'Menu component triggered by a button with various options and actions',
    component: DropdownMenu,
    examples: [
      {
        name: 'Default Menu',
        props: {},
        children: (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Open Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuItem>Subscription</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
      {
        name: 'With Shortcuts',
        props: {},
        children: (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Controls</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Controls</DropdownMenuLabel>
              <DropdownMenuItem>
                Back
                <DropdownMenuShortcut>⌘[</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem disabled>
                Forward
                <DropdownMenuShortcut>⌘]</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                Reload
                <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
      {
        name: 'With Submenus',
        props: {},
        children: (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Actions</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuItem>
                <Search className="mr-2 h-4 w-4" />
                <span>Search</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Plus className="mr-2 h-4 w-4" />
                  <span>New Team</span>
                  <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <UserPlus className="mr-2 h-4 w-4" />
                    <span>Invite users</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem>
                        <Mail className="mr-2 h-4 w-4" />
                        <span>Email</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        <span>More...</span>
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
      {
        name: 'Radio Items',
        props: {},
        children: (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Status</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel inset>Status</DropdownMenuLabel>
              <DropdownMenuRadioGroup value="warning">
                <DropdownMenuRadioItem value="info">Info</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="warning">Warning</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="error">Error</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
      {
        name: 'Checkbox Items',
        props: {},
        children: (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Preferences</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Preferences</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem defaultChecked>
                Autosave
                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Show Comments</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Show Toolbar</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
      {
        name: 'Icon Menu',
        props: {},
        children: (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuLabel>File Actions</DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem>New File...</DropdownMenuItem>
                <DropdownMenuItem>Share...</DropdownMenuItem>
                <DropdownMenuItem disabled>Download</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      }
    ]
  },
  {
    name: 'ContextMenu',
    category: 'Navigation',
    description: 'Context menu component triggered by right-click with various options and actions',
    component: ContextMenu,
    examples: [
      {
        name: 'Default',
        props: {},
        children: (
          <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
              Right click here
            </ContextMenuTrigger>
            <ContextMenuContent className="w-32">
              <ContextMenuItem>Profile</ContextMenuItem>
              <ContextMenuItem>Billing</ContextMenuItem>
              <ContextMenuItem>Team</ContextMenuItem>
              <ContextMenuItem>Subscription</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        )
      },
      {
        name: 'With Shortcuts',
        props: {},
        children: (
          <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
              Right click here
            </ContextMenuTrigger>
            <ContextMenuContent className="w-32">
              <ContextMenuItem>
                Back
                <ContextMenuShortcut>⌘[</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem disabled>
                Forward
                <ContextMenuShortcut>⌘]</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Reload
                <ContextMenuShortcut>⌘R</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        )
      },
      {
        name: 'With Submenu',
        props: {},
        children: (
          <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
              Right click here
            </ContextMenuTrigger>
            <ContextMenuContent className="w-32">
              <ContextMenuItem>
                New Tab
                <ContextMenuShortcut>⌘N</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSub>
                <ContextMenuSubTrigger>More Tools</ContextMenuSubTrigger>
                <ContextMenuSubContent>
                  <ContextMenuItem>
                    Save Page As...
                    <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuItem>Create Shortcut...</ContextMenuItem>
                  <ContextMenuItem>Name Window...</ContextMenuItem>
                  <ContextMenuSeparator />
                  <ContextMenuItem>Developer Tools</ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
            </ContextMenuContent>
          </ContextMenu>
        )
      },
      {
        name: 'With Checkboxes',
        props: {},
        children: (
          <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
              Right click here
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuCheckboxItem checked>
                Show Comments
                <ContextMenuShortcut>⌘⇧C</ContextMenuShortcut>
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem>Show Preview</ContextMenuCheckboxItem>
            </ContextMenuContent>
          </ContextMenu>
        )
      },
      {
        name: 'With Radio Group',
        props: {},
        children: (
          <ContextMenu>
            <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
              Right click here
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64">
              <ContextMenuRadioGroup value="light">
                <ContextMenuLabel inset>Theme</ContextMenuLabel>
                <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
                <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuContent>
          </ContextMenu>
        )
      }
    ]
  },
  {
    name: 'Progress',
    category: 'Feedback',
    description: 'Shows completion progress of a task',
    component: Progress,
    examples: [
      { name: '25%', props: { value: 25 } },
      { name: '50%', props: { value: 50 } },
      { name: '75%', props: { value: 75 } },
      { name: 'Complete', props: { value: 100 } },
    ]
  },
  {
    name: 'Switch',
    category: 'Input',
    description: 'Toggle switch for boolean values',
    component: Switch,
    examples: [
      { name: 'Default', props: {} },
      { name: 'Checked', props: { defaultChecked: true } },
      { name: 'Disabled', props: { disabled: true } },
    ]
  },
  {
    name: 'Tabs',
    category: 'Navigation',
    description: 'A set of layered sections of content—known as tab panels—that are displayed one at a time.',
    component: Tabs,
    examples: [
      {
        name: 'Default',
        props: {},
        children: (
          <Tabs defaultValue="account" className="w-96">
            <TabsList className="grid grid-cols-2">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
            </TabsList>
            <TabsContent value="account">Make changes to your account here.</TabsContent>
            <TabsContent value="password">Change your password here.</TabsContent>
          </Tabs>
        )
      },
      {
        name: 'Multiple Tabs',
        props: {},
        children: (
          <Tabs defaultValue="profile" className="w-96">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>
            <TabsContent value="profile">Your profile information goes here.</TabsContent>
            <TabsContent value="settings">Adjust your settings here.</TabsContent>
            <TabsContent value="notifications">Manage your notifications here.</TabsContent>
          </Tabs>
        )
      },
      {
        name: 'Tabs With Icons',
        props: {},
        children: (
          <Tabs defaultValue="account" className="w-96">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="account" className="flex items-center gap-2">
                <User className="w-4 h-4" /> Account
              </TabsTrigger>
              <TabsTrigger value="password" className="flex items-center gap-2">
                <Lock className="w-4 h-4" /> Password
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center gap-2">
                <Bell className="w-4 h-4" /> Notifications
              </TabsTrigger>
            </TabsList>
            <TabsContent value="account">Account content</TabsContent>
            <TabsContent value="password">Password content</TabsContent>
            <TabsContent value="notifications">Notifications content</TabsContent>
          </Tabs>
        )
      },
      {
        name: 'Disabled Tab',
        props: {},
        children: (
          <Tabs defaultValue="account" className="w-96">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="billing" disabled>
                Billing (Disabled)
              </TabsTrigger>
            </TabsList>
            <TabsContent value="account">Account info.</TabsContent>
            <TabsContent value="password">Password settings.</TabsContent>
            <TabsContent value="billing">Billing is unavailable.</TabsContent>
          </Tabs>
        )
      },
      {
        name: 'Underline Tabs',
        props: {},
        children: (
          <Tabs defaultValue="general" className="w-96">
            <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start overflow-x-auto">
              <TabsTrigger
                value="general"
                className="flex items-center gap-2 bg-background data-[state=active]:border-[#1336EF] data-[state=active]:text-[#1336EF] dark:data-[state=active]:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              >
                <ListCollapse className="w-4 h-4" />
                General
              </TabsTrigger>
              <TabsTrigger
                value="billing"
                className="flex items-center gap-2 bg-background data-[state=active]:border-[#1336EF] data-[state=active]:text-[#1336EF] dark:data-[state=active]:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              >
                <ReceiptText className="w-4 h-4" />
                Billing
              </TabsTrigger>
              <TabsTrigger
                value="security"
                className="flex items-center gap-2 bg-background data-[state=active]:border-[#1336EF] data-[state=active]:text-[#1336EF] dark:data-[state=active]:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                Security
              </TabsTrigger>
            </TabsList>
            <TabsContent value="general">General content.</TabsContent>
            <TabsContent value="billing">Billing content.</TabsContent>
            <TabsContent value="security">Security content.</TabsContent>
          </Tabs>
        )
      }
    ]
  },
  {
    name: 'Checkbox',
    category: 'Input',
    description: 'Checkbox for selecting multiple options',
    component: Checkbox,
    examples: [
      {
        name: 'Default',
        props: {}
      },
      {
        name: 'With Text',
        props: {},
        children: (
          <div className="flex items-center space-x-2">
            <Checkbox id="terms" />
            <Label
              htmlFor="terms"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Accept terms and conditions
            </Label>
          </div>
        )
      },
      {
        name: 'Disabled',
        props: { disabled: true }
      },
      {
        name: 'Indeterminate',
        props: { checked: 'indeterminate' as any }
      },
      {
        name: 'With Description',
        props: {},
        children: (
          <div className="items-top flex space-x-2">
            <Checkbox id="terms1" />
            <div className="grid gap-1.5 leading-none">
              <Label
                htmlFor="terms1"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Accept terms and conditions
              </Label>
              <p className="text-xs text-muted-foreground">
                You agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        )
      }
    ]
  },
  {
    name: 'RadioGroup',
    category: 'Forms',
    description: 'A set of options where only one can be selected at a time.',
    component: RadioGroup,
    examples: [
      {
        name: 'Default',
        props: {},
        children: (
          <RadioGroup defaultValue="option-1">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-1" id="r1" />
              <label htmlFor="r1" className="text-sm">Option 1</label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-2" id="r2" />
              <label htmlFor="r2" className="text-sm">Option 2</label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-3" id="r3" />
              <label htmlFor="r3" className="text-sm">Option 3</label>
            </div>
          </RadioGroup>
        )
      },
      {
        name: 'With Description',
        props: {},
        children: (
          <RadioGroup defaultValue="b">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="a" id="a" />
              <label htmlFor="a" className="text-sm">Apple</label>
              <RadioGroupItem value="b" id="b" />
              <label htmlFor="b" className="text-sm">Banana</label>
              <RadioGroupItem value="c" id="c" />
              <label htmlFor="c" className="text-sm">Cherry</label>
            </div>
          </RadioGroup>
        )
      },
      {
        name: 'Disabled Option',
        props: {},
        children: (
          <RadioGroup defaultValue="2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="1" id="d1" />
              <label htmlFor="d1" className="text-sm">Enabled</label>
              <RadioGroupItem value="2" id="d2" disabled />
              <label htmlFor="d2" className="text-sm">Disabled</label>
              <RadioGroupItem value="3" id="d3" />
              <label htmlFor="d3" className="text-sm">Enabled</label>
            </div>
          </RadioGroup>
        )
      },
      {
        name: 'Horizontal Layout',
        props: {},
        children: (
          <RadioGroup defaultValue="left" orientation="horizontal">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="left" id="h1" />
              <label htmlFor="h1" className="text-sm">Left</label>
              <RadioGroupItem value="center" id="h2" />
              <label htmlFor="h2" className="text-sm">Center</label>
              <RadioGroupItem value="right" id="h3" />
              <label htmlFor="h3" className="text-sm">Right</label>
            </div>
          </RadioGroup>
        )
      }
    ]
  },
  {
    name: 'Separator',
    category: 'Layout',
    description: 'Visual separator between content sections',
    component: Separator,
    examples: [
      { name: 'Horizontal', props: {} },
      { name: 'Vertical', props: { orientation: 'vertical', className: 'h-4' } },
    ]
  },
  {
    name: 'Slider',
    category: 'Input',
    description: 'Range input for numeric values',
    component: Slider,
    examples: [
      { name: 'Default', props: { defaultValue: [50] } },
      { name: 'Range', props: { defaultValue: [25, 75] } },
      { name: 'Disabled', props: { defaultValue: [50], disabled: true } },
    ]
  },
  {
    name: 'Table',
    category: 'Display',
    description: 'A responsive table component.',
    component: Table,
    examples: [
      {
        name: 'Invoice Table',
        props: { className: "border border-secondary rounded-lg shadow w-full" },
        children: (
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
                {[
                  { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
                  { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
                  { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
                  { invoice: "INV004", paymentStatus: "Paid", totalAmount: "$450.00", paymentMethod: "Credit Card" },
                  { invoice: "INV005", paymentStatus: "Paid", totalAmount: "$550.00", paymentMethod: "PayPal" },
                  { invoice: "INV006", paymentStatus: "Pending", totalAmount: "$200.00", paymentMethod: "Bank Transfer" },
                  { invoice: "INV007", paymentStatus: "Unpaid", totalAmount: "$300.00", paymentMethod: "Credit Card" },
                ].map((invoice) => (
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
      {
        name: 'User Management Table',
        props: {},
        children: (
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
        )
      },
      {
        name: 'Responsive Orders Table',
        props: {},
        children: (
          <div className="w-full max-w-4xl mx-auto p-6">
            {/* Desktop Table */}
            <div className="hidden md:block">
              <Table>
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
                  {[
                    { id: "ORD001", customer: "John Doe", product: "MacBook Pro", status: "Shipped", date: "2024-01-15", amount: "$2,499.00" },
                    { id: "ORD002", customer: "Sarah Wilson", product: "iPhone 15", status: "Processing", date: "2024-01-16", amount: "$999.00" },
                    { id: "ORD003", customer: "Mike Johnson", product: "AirPods Pro", status: "Delivered", date: "2024-01-14", amount: "$249.00" },
                    { id: "ORD004", customer: "Emma Brown", product: "iPad Air", status: "Pending", date: "2024-01-17", amount: "$599.00" },
                    { id: "ORD005", customer: "David Lee", product: "Apple Watch", status: "Shipped", date: "2024-01-13", amount: "$399.00" },
                  ].map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>{order.product}</TableCell>
                      <TableCell>
                        <Badge variant={
                          order.status === "Delivered" ? "default"
                            : order.status === "Shipped" ? "secondary"
                              : order.status === "Processing" ? "outline"
                                : order.status === "Pending" ? "destructive"
                                  : "outline"
                        }>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell className="text-right">{order.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {[
                { id: "ORD001", customer: "John Doe", product: "MacBook Pro", status: "shipped", date: "2024-01-15", amount: "$2,499.00" },
                { id: "ORD002", customer: "Sarah Wilson", product: "iPhone 15", status: "processing", date: "2024-01-16", amount: "$999.00" },
                { id: "ORD003", customer: "Mike Johnson", product: "AirPods Pro", status: "delivered", date: "2024-01-14", amount: "$249.00" },
                { id: "ORD004", customer: "Emma Brown", product: "iPad Air", status: "pending", date: "2024-01-17", amount: "$599.00" },
                { id: "ORD005", customer: "David Lee", product: "Apple Watch", status: "shipped", date: "2024-01-13", amount: "$399.00" },
              ].map((order) => (
                <Card key={order.id}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between text-base">
                      <span>{order.id}</span>
                      <Badge variant={
                        order.status === "delivered" ? "default"
                          : order.status === "shipped" ? "secondary"
                            : order.status === "processing" ? "outline"
                              : order.status === "pending" ? "destructive"
                                : "outline"
                      }>
                        {order.status}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Customer</span>
                      <span className="text-sm font-medium">{order.customer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Product</span>
                      <span className="text-sm font-medium">{order.product}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Date</span>
                      <span className="text-sm font-medium">{order.date}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t">
                      <span className="text-sm text-muted-foreground">Amount</span>
                      <span className="text-sm font-semibold">{order.amount}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )
      },
      {
        name: 'Empty State Table',
        props: {},
        children: (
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
                {/* <TableCell colSpan={2} className="text-center text-muted-foreground">No users found.</TableCell> */}
              </TableRow>
            </TableBody>
          </Table>
        )
      }
    ]
  },
  {
    name: 'Signature',
    category: 'Input',
    description: 'A signature component with drawing and upload modes for capturing user signatures.',
    component: SignatureRoot,
    examples: [
      {
        name: 'Draw Mode',
        props: {},
        children: (
          <div className="w-full max-w-2xl mx-auto">
            <SignatureRoot defaultMode="draw">
              <SignatureTabs />
              <SignatureCanvas width={560} height={300} />
              <SignatureUpload width={560} height={300} />
              <SignatureToolbar />
            </SignatureRoot>
          </div>
        )
      },
      {
        name: 'Upload Mode',
        props: {},
        children: (
          <div className="w-full max-w-2xl mx-auto">
            <SignatureRoot defaultMode="upload">
              <SignatureTabs />
              <SignatureCanvas width={560} height={300} />
              <SignatureUpload width={560} height={300} />
              <SignatureToolbar />
            </SignatureRoot>
          </div>
        )
      },
      {
        name: 'Draw Only',
        props: {},
        children: (
          <div className="w-full max-w-2xl mx-auto">
            <SignatureRoot defaultMode="draw" showTabs={false}>
              <SignatureCanvas width={560} height={300} />
              <SignatureToolbar />
            </SignatureRoot>
          </div>
        )
      },
      {
        name: 'Minimal Toolbar',
        props: {},
        children: (
          <div className="w-full max-w-2xl mx-auto">
            <SignatureRoot defaultMode="draw" showTabs={false}>
              <SignatureCanvas width={560} height={300} />
              <SignatureToolbar 
                showColorPicker={false}
                showStrokeWidth={false}
                showUndo={false}
                showRedo={false}
              />
            </SignatureRoot>
          </div>
        )
      },
      {
        name: 'Custom Styling',
        props: {},
        children: (
          <div className="w-full max-w-2xl mx-auto">
            <SignatureRoot 
              defaultMode="draw" 
              showTabs={false}
              defaultStrokeColor="#EF4444"
              defaultStrokeWidth={4}
            >
              <SignatureCanvas width={560} height={300} backgroundColor="#F9FAFB" />
              <SignatureToolbar 
                colors={["#000000", "#EF4444", "#3B82F6", "#10B981", "#F59E0B"]}
                strokeWidths={[2, 4, 6, 8, 10]}
              />
            </SignatureRoot>
          </div>
        )
      }
    ]
  },
  {
    name: 'ConfettiButton',
    category: 'Feedback',
    description: 'Animated confetti button for celebrations and achievements with customizable effects',
    component: ConfettiButton,
    examples: [
      {
        name: 'Basic Celebration',
        props: {},
        children: '🎉 Celebrate!'
      },
      {
        name: 'Custom Colors',
        props: {
          options: {
            colors: ['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1']
          }
        },
        children: 'C4 Colors 🎨'
      },
      {
        name: 'Star Shapes',
        props: {
          options: {
            shapes: ['star'],
            particleCount: 50
          }
        },
        children: 'Stars ⭐'
      },
      {
        name: 'Emoji Party',
        props: {
          options: {
            shapes: ['🎉', '🎊', '✨', '💫'],
            scalar: 2
          }
        },
        children: 'Emoji Party 🎊'
      }
    ]
  },
  {
    name: 'ColorPicker',
    category: 'Input',
    description: 'Advanced color picker with multiple formats, eye dropper, and C4 design system integration',
    component: ColorPicker,
    examples: [
      {
        name: 'Default',
        props: {
          defaultValue: '#522424',
          className: 'w-full rounded-md border bg-background p-4 shadow-sm',
          showAlpha: false,
          showCopyButton: false,
          showInput: false,
          showFormatSwitch: false,
          showEyeDropper: false
        },
        children: (
          <>
            <ColorPickerSelection className="aspect-square w-full overflow-hidden rounded-md border" />
            <div className="flex items-center gap-4">
              <ColorPickerEyeDropper />
              <div className="grid w-full gap-1">
                <ColorPickerHue />
                <ColorPickerAlpha />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ColorPickerOutput />
              <ColorPickerFormat />
            </div>
          </>
        )
      }
    ]
  },
  {
    name: 'FileTree',
    category: 'Navigation',
    description: 'Modular file tree component with expandable folders, selection, and keyboard navigation',
    component: Tree,
    examples: [
      {
        name: 'Basic File Tree',
        props: {
          initialExpandedItems: ['src', 'components'],
          showSelection: true
        },
        children: (
          <Tree initialExpandedItems={['src', 'components']} showSelection={true}>
            <Folder value="src" element="src">
              <Folder value="components" element={''}>
                <File value="Button.tsx" />
                <File value="Input.tsx" />
              </Folder>
              <Folder value="utils" element={''}>
                <File value="cn.ts" />
                <File value="helpers.ts" />
              </Folder>
              <File value="index.ts" />
            </Folder>
            <Folder value="public" element={''}>
              <File value="favicon.ico" />
            </Folder>
            <File value="package.json" />
            <File value="README.md" />
          </Tree>
        )
      },
      {
        name: 'With Selection',
        props: {
          initialSelectedId: 'Button.tsx',
          showSelection: true,
          onSelectionChange: (id: string | null) => console.log('Selected:', id)
        },
        children: (
          <Tree initialSelectedId="Button.tsx" showSelection={true} onSelectionChange={(id: string | null) => console.log('Selected:', id)}>
            <Folder value="app" element="app">
              <Folder value="components" element="components">
                <File value="Button.tsx" />
                <File value="Card.tsx" />
              </Folder>
              <File value="page.tsx"/>
            </Folder>
          </Tree>
        )
      }
    ]
  },
  // {
  //   name: 'FAB',
  //   category: 'Navigation',
  //   description: 'Floating Action Button with menu, badges, and animations',
  //   component: FABRoot,
  //   examples: [
  //     {
  //       name: 'Basic FAB',
  //       props: {},
  //       children: (
  //         <FABRoot position="bottom-right">
  //           <FABTrigger icon="Plus" ariaLabel="Actions" />
  //         </FABRoot>
  //       )
  //     },
  //     {
  //       name: 'FAB with Badge',
  //       props: {},
  //       children: (
  //         <FABRoot position="bottom-right">
  //           <FABTrigger icon="MessageSquare" ariaLabel="Messages">
  //             <FABBadge count={5} />
  //           </FABTrigger>
  //         </FABRoot>
  //       )
  //     },
  //     {
  //       name: 'FAB with Menu',
  //       props: {},
  //       children: (
  //         <FABRoot position="bottom-right">
  //           <FABTrigger icon="Plus" ariaLabel="Actions" />
  //           <FABMenu>
  //             <FABItem id="edit" label="Edit" icon="Edit">
  //               <FABLabel>Edit</FABLabel>
  //             </FABItem>
  //             <FABItem id="share" label="Share" icon="Share2">
  //               <FABLabel>Share</FABLabel>
  //             </FABItem>
  //             <FABItem id="delete" label="Delete" icon="Trash2" variant="destructive">
  //               <FABLabel>Delete</FABLabel>
  //             </FABItem>
  //           </FABMenu>
  //         </FABRoot>
  //       )
  //     },
  //     {
  //       name: 'Different Variants',
  //       props: {},
  //       children: (
  //         <div className="flex gap-4 flex-wrap">
  //           <FABRoot position="bottom-right" variant="primary">
  //             <FABTrigger icon="Plus" />
  //           </FABRoot>
  //           <FABRoot position="bottom-right" variant="secondary">
  //             <FABTrigger icon="Plus" />
  //           </FABRoot>
  //           <FABRoot position="bottom-right" variant="success">
  //             <FABTrigger icon="Check" />
  //           </FABRoot>
  //           <FABRoot position="bottom-right" variant="destructive">
  //             <FABTrigger icon="Trash2" />
  //           </FABRoot>
  //         </div>
  //       )
  //     },
  //     {
  //       name: 'Different Sizes',
  //       props: {},
  //       children: (
  //         <div className="flex gap-4 items-center">
  //           <FABRoot position="bottom-right" size="sm">
  //             <FABTrigger icon="Plus" />
  //           </FABRoot>
  //           <FABRoot position="bottom-right" size="md">
  //             <FABTrigger icon="Plus" />
  //           </FABRoot>
  //           <FABRoot position="bottom-right" size="lg">
  //             <FABTrigger icon="Plus" />
  //           </FABRoot>
  //           <FABRoot position="bottom-right" size="xl">
  //             <FABTrigger icon="Plus" />
  //           </FABRoot>
  //         </div>
  //       )
  //     },
  //     {
  //       name: 'Menu Directions',
  //       props: {},
  //       children: (
  //         <div className="grid grid-cols-2 gap-8 w-full max-w-2xl">
  //           <FABRoot position="bottom-right" menuDirection="up">
  //             <FABTrigger icon="ChevronUp" ariaLabel="Up" />
  //             <FABMenu>
  //               <FABItem id="1" label="Edit" icon="Edit"><FABLabel>Edit</FABLabel></FABItem>
  //               <FABItem id="2" label="Share" icon="Share2"><FABLabel>Share</FABLabel></FABItem>
  //               <FABItem id="3" label="Archive" icon="Archive"><FABLabel>Archive</FABLabel></FABItem>
  //             </FABMenu>
  //           </FABRoot>
  //           <FABRoot position="bottom-left" menuDirection="right">
  //             <FABTrigger icon="ChevronRight" ariaLabel="Right" />
  //             <FABMenu>
  //               <FABItem id="1" label="Edit" icon="Edit"><FABLabel>Edit</FABLabel></FABItem>
  //               <FABItem id="2" label="Share" icon="Share2"><FABLabel>Share</FABLabel></FABItem>
  //               <FABItem id="3" label="Archive" icon="Archive"><FABLabel>Archive</FABLabel></FABItem>
  //             </FABMenu>
  //           </FABRoot>
  //         </div>
  //       )
  //     },
  //     {
  //       name: 'With Animation',
  //       props: {},
  //       children: (
  //         <FABRoot position="bottom-right">
  //           <FABTrigger icon="Sparkles" ariaLabel="Animated menu" />
  //           <FABMenu animation="scale" staggerDelay={50}>
  //             <FABItem id="1" label="New Post" icon="FileText"><FABLabel>New Post</FABLabel></FABItem>
  //             <FABItem id="2" label="Upload" icon="Upload"><FABLabel>Upload</FABLabel></FABItem>
  //             <FABItem id="3" label="Settings" icon="Settings"><FABLabel>Settings</FABLabel></FABItem>
  //           </FABMenu>
  //         </FABRoot>
  //       )
  //     }
  //   ]
  // },
];

export function ComponentBrowser() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<ComponentInfo | null>(null);

  const filteredByCategory = useMemo(() => {
    if (selectedCategories.length === 0) return componentData;
    return componentData.filter(component => selectedCategories.includes(component.category));
  }, [selectedCategories]);

  const { query, setQuery, filteredItems } = useSearch(
    filteredByCategory,
    ['name', 'category', 'description'],
    300
  );

  const categoryOptions = componentCategories.map(category => ({
    label: category.name,
    value: category.name,
  }));

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="space-y-4">
        <SearchBar
          placeholder="Search components by name or description..."
          onSearch={setQuery}
          className="max-w-md"
        />

        <FilterBar
          title="Filter by category:"
          options={categoryOptions}
          selected={selectedCategories}
          onSelectionChange={setSelectedCategories}
        />
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600 dark:text-gray-400">
        Showing {filteredItems.length} of {componentData.length} components
        {query && ` for "${query}"`}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Component List */}
        <div className="lg:col-span-1">
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredItems.map((component) => (
              <ComponentCard
                key={component.name}
                component={component}
                selected={selectedComponent?.name === component.name}
                onClick={() => setSelectedComponent(component)}
              />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-8">
              <div className="text-gray-400 dark:text-gray-600 mb-2">
                No components found
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </div>

        {/* Component Details */}
        <div className="lg:col-span-2">
          {selectedComponent ? (
            <ComponentDetails component={selectedComponent} />
          ) : (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-600 p-8 text-center">
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                Select a component
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Choose a component from the list to see its examples and documentation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface ComponentCardProps {
  component: ComponentInfo;
  selected: boolean;
  onClick: () => void;
}

function ComponentCard({ component, selected, onClick }: ComponentCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${selected
        ? 'border-blue-300 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20'
        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
        }`}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className={`font-medium truncate ${selected ? 'text-blue-900 dark:text-blue-100' : 'text-gray-900 dark:text-gray-100'
            }`}>
            {component.name}
          </h3>
          <p className={`text-sm mt-1 ${selected ? 'text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400'
            }`}>
            {component.description}
          </p>
        </div>
        <Badge
          variant={selected ? 'default' : 'secondary'}
          className="ml-2 text-xs"
        >
          {component.category}
        </Badge>
      </div>
    </button>
  );
}

interface ComponentDetailsProps {
  component: ComponentInfo;
}

function ComponentDetails({ component }: Readonly<ComponentDetailsProps>) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          {component.name}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {component.description}
        </p>
      </div>

      {/* Examples */}
      {component.examples && (
        <Section title="Examples" description="Different variations and states">
          <div className="space-y-6">
            {component.examples.map((example, index) => (
              <ExampleCard
                key={index}
                component={component}
                example={example}
              />
            ))}
          </div>
        </Section>
      )}

      {/* Basic Usage */}
      <Section title="Basic Usage">
        <CodeBlock
          title={`${component.name} Import`}
          code={`import { ${component.name} } from '@c4/reactui';

${generateComponentCode(component.name, component.defaultProps || {})}`}
        />
      </Section>
    </div>
  );
}

interface ExampleCardProps {
  component: ComponentInfo;
  example: {
    name: string;
    props: Record<string, any>;
    children?: React.ReactNode;
  };
}

function ExampleCard({ component, example }: ExampleCardProps) {
  const Component = component.component;
  const code = generateComponentCode(component.name, example.props);

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      {/* Preview */}
      <div className="p-6 bg-white dark:bg-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-gray-900 dark:text-gray-100">
            {example.name}
          </h4>
        </div>
        <div className="flex items-center justify-center py-4">
          {example.children ? (
            <Component {...example.props}>
              {example.children}
            </Component>
          ) : (
            <Component {...example.props} />
          )}
        </div>
      </div>

      {/* Code */}
      <div className="border-t border-gray-200 dark:border-gray-700">
        <CodeBlock
          code={example.children ? `<${component.name} {...props}>\n  {children}\n</${component.name}>` : code}
          showCopy={true}
        />
      </div>
    </div>
  );
}