'use client';

import * as React from 'react';
import { Button, Popover, PopoverContent, PopoverTrigger, Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@c4/reactui';
import { Check, ChevronsUpDown } from 'lucide-react';

export interface InteractiveComboboxProps {
  variant?: 'basic' | 'popover' | 'wide';
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  dataType?: 'frameworks' | 'statuses' | 'libraries';
  disabled?: boolean;
  className?: string;
}

export const InteractiveCombobox = ({
  variant = 'basic',
  placeholder = 'Select option...',
  searchPlaceholder = 'Search...',
  emptyText = 'No option found.',
  dataType = 'frameworks',
  disabled = false,
  className = '',
}: InteractiveComboboxProps) => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState('');

  const getDataOptions = () => {
    switch (dataType) {
      case 'frameworks':
        return [
          { value: 'next.js', label: 'Next.js' },
          { value: 'sveltekit', label: 'SvelteKit' },
          { value: 'nuxt.js', label: 'Nuxt.js' },
          { value: 'remix', label: 'Remix' },
          { value: 'astro', label: 'Astro' },
        ];
      case 'statuses':
        return [
          { value: 'backlog', label: 'Backlog' },
          { value: 'todo', label: 'Todo' },
          { value: 'in progress', label: 'In Progress' },
          { value: 'done', label: 'Done' },
          { value: 'canceled', label: 'Canceled' },
        ];
      case 'libraries':
        return [
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue' },
          { value: 'angular', label: 'Angular' },
          { value: 'svelte', label: 'Svelte' },
          { value: 'solid', label: 'Solid' },
        ];
      default:
        return [];
    }
  };

  const getWidth = () => {
    switch (variant) {
      case 'wide':
        return 'w-[300px]';
      case 'popover':
        return 'w-[200px]';
      default:
        return 'w-[200px]';
    }
  };

  const data = getDataOptions();

  const renderBasic = () => (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={`${getWidth()} justify-between ${className}`}
          disabled={disabled}
        >
          {value ? data.find((item) => item.value === value)?.label : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className={`${getWidth()} p-0`}>
        <Command>
          <CommandInput placeholder={searchPlaceholder} className="h-9" />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {data.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? '' : currentValue);
                    setOpen(false);
                  }}
                >
                  {item.label}
                  <Check
                    className={`ml-auto h-4 w-4 ${value === item.value ? 'opacity-100' : 'opacity-0'}`}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );

  const renderPopover = () => (
    <div className="flex items-center space-x-4">
      <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button 
            variant="outline" 
            className="w-[150px] justify-start"
            disabled={disabled}
          >
            {value ? data.find((item) => item.value === value)?.label : placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" side="right" align="start">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {data.map((item) => (
                  <CommandItem
                    key={item.value}
                    value={item.value}
                    onSelect={(currentValue) => {
                      setValue(currentValue === value ? '' : currentValue);
                      setOpen(false);
                    }}
                  >
                    {item.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );

  const renderCombobox = () => {
    switch (variant) {
      case 'popover':
        return renderPopover();
      case 'basic':
      case 'wide':
      default:
        return renderBasic();
    }
  };

  return (
    <div className="space-y-2">
      {renderCombobox()}
      {value && (
        <p className="text-xs text-gray-600 dark:text-gray-400">
          Selected: {data.find((item) => item.value === value)?.label}
        </p>
      )}
    </div>
  );
};