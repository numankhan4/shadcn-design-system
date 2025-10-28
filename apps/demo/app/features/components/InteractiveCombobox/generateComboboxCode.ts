import { InteractiveComboboxProps } from './InteractiveCombobox';

export const generateComboboxCode = (props: InteractiveComboboxProps): string => {
  const {
    variant = 'basic',
    placeholder = 'Select option...',
    searchPlaceholder = 'Search...',
    emptyText = 'No option found.',
    dataType = 'frameworks',
    disabled = false,
    className = '',
  } = props;

  // Build imports
  const imports = `import * as React from 'react';
import { Button, Popover, PopoverContent, PopoverTrigger, Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@c4/reactui';
import { Check, ChevronsUpDown } from 'lucide-react';`;

  // Data based on type
  const getDataDeclaration = () => {
    switch (dataType) {
      case 'frameworks':
        return `const frameworks = [
    { value: 'next.js', label: 'Next.js' },
    { value: 'sveltekit', label: 'SvelteKit' },
    { value: 'nuxt.js', label: 'Nuxt.js' },
    { value: 'remix', label: 'Remix' },
    { value: 'astro', label: 'Astro' },
  ];`;
      case 'statuses':
        return `const statuses = [
    { value: 'backlog', label: 'Backlog' },
    { value: 'todo', label: 'Todo' },
    { value: 'in progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
    { value: 'canceled', label: 'Canceled' },
  ];`;
      case 'libraries':
        return `const libraries = [
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue' },
    { value: 'angular', label: 'Angular' },
    { value: 'svelte', label: 'Svelte' },
    { value: 'solid', label: 'Solid' },
  ];`;
      default:
        return `const items = [];`;
    }
  };

  const dataName = dataType === 'frameworks' ? 'frameworks' : dataType === 'statuses' ? 'statuses' : 'libraries';

  // Build component props
  const triggerProps: string[] = [];
  if (variant === 'wide') triggerProps.push('className="w-[300px] justify-between"');
  else if (variant === 'popover') triggerProps.push('className="w-[150px] justify-start"');
  else triggerProps.push('className="w-[200px] justify-between"');
  
  if (disabled) triggerProps.push('disabled={true}');
  if (className) triggerProps.push(`className="${className}"`);

  // Build popover content props
  const contentProps: string[] = [];
  if (variant === 'wide') contentProps.push('className="w-[300px] p-0"');
  else if (variant === 'popover') contentProps.push('className="w-[200px] p-0" side="right" align="start"');
  else contentProps.push('className="w-[200px] p-0"');

  const renderPopoverVariant = () => `
export function ComboboxComponent() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState('');

  ${getDataDeclaration()}

  return (
    <div className="flex items-center space-x-4">
      <p className="text-sm text-gray-600">Status</p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" ${triggerProps.join(' ')}>
            {value ? ${dataName}.find((item) => item.value === value)?.label : '${placeholder}'}
          </Button>
        </PopoverTrigger>
        <PopoverContent ${contentProps.join(' ')}>
          <Command>
            <CommandInput placeholder="${searchPlaceholder}" />
            <CommandList>
              <CommandEmpty>${emptyText}</CommandEmpty>
              <CommandGroup>
                {${dataName}.map((item) => (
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
}`;

  const renderBasicVariant = () => `
export function ComboboxComponent() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState('');

  ${getDataDeclaration()}

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          ${triggerProps.join('\n          ')}
        >
          {value ? ${dataName}.find((item) => item.value === value)?.label : '${placeholder}'}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent ${contentProps.join(' ')}>
        <Command>
          <CommandInput placeholder="${searchPlaceholder}" className="h-9" />
          <CommandList>
            <CommandEmpty>${emptyText}</CommandEmpty>
            <CommandGroup>
              {${dataName}.map((item) => (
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
                    className={\`ml-auto h-4 w-4 \${value === item.value ? 'opacity-100' : 'opacity-0'}\`}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}`;

  const componentCode = variant === 'popover' ? renderPopoverVariant() : renderBasicVariant();

  return `${imports}

${componentCode}`;
};