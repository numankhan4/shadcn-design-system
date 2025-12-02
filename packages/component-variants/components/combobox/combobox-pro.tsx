import * as React from 'react';
import { 
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Button,
  Checkbox,
  Avatar,
  AvatarImage,
  AvatarFallback,
  Badge,
} from '@c4/reactui';
import { Check, ChevronsUpDown, X, Plus } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Size variant styles
const sizeVariants = {
  sm: "h-8 text-xs",
  md: "h-9 text-sm", 
  lg: "h-11 text-base",
} as const;

const avatarSizeVariants = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
} as const;

// Item data interface
export interface ComboboxProItem {
  value: string;
  label: string;
  avatar?: string | React.ReactNode; // URL, icon component, or React element
  description?: string;
  disabled?: boolean;
  group?: string;
}

// Main component props
export interface ComboboxProProps {
  // Mode
  mode?: 'single' | 'multi';
  
  // Data
  items: ComboboxProItem[];
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  
  // Display
  withAvatar?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  
  // Multi-select specific
  maxSelected?: number;
  showSelectedCount?: boolean;
  allowSelectAll?: boolean;
  
  // Create new functionality
  allowCreate?: boolean;
  createLabel?: string;
  onCreateNew?: (searchValue: string) => void;
  
  // Async search
  onSearch?: (searchValue: string) => void;
  isLoading?: boolean;
  
  // Styling
  size?: keyof typeof sizeVariants;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  
  // State
  disabled?: boolean;
  error?: string;
  
  // Accessibility
  'aria-label'?: string;
}


export const ComboboxPro = React.forwardRef<
  HTMLButtonElement, 
  ComboboxProProps
>((props, ref) => {
  const {
    mode = 'single',
    items,
    value,
    onValueChange,
    withAvatar = false,
    placeholder = 'Select item...',
    searchPlaceholder = 'Search...',
    emptyText = 'No results found.',
    maxSelected,
    showSelectedCount = true,
    allowSelectAll = false,
    allowCreate = false,
    createLabel = 'Create',
    onCreateNew,
    onSearch,
    isLoading = false,
    size = 'md',
    className,
    triggerClassName,
    contentClassName,
    disabled = false,
    error,
    'aria-label': ariaLabel,
  } = props;

  const [open, setOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');
  const isMulti = mode === 'multi';

  // Normalize value to array for easier handling
  const selectedValues = React.useMemo(() => {
    if (isMulti) {
      return Array.isArray(value) ? value : value ? [value] : [];
    }
    return value ? [value as string] : [];
  }, [value, isMulti]);

  // Group items by group property
  const groupedItems = React.useMemo(() => {
    const groups: Record<string, ComboboxProItem[]> = { __default: [] };
    
    items.forEach(item => {
      const groupName = item.group || '__default';
      if (!groups[groupName]) {
        groups[groupName] = [];
      }
      groups[groupName].push(item);
    });
    
    return groups;
  }, [items]);

  // Handle selection
  const handleSelect = React.useCallback((itemValue: string) => {
    console.log('handleSelect called with:', itemValue);
    
    if (isMulti) {
      const newValues = selectedValues.includes(itemValue)
        ? selectedValues.filter(v => v !== itemValue)
        : maxSelected && selectedValues.length >= maxSelected
          ? selectedValues
          : [...selectedValues, itemValue];
      
      console.log('Multi-select new values:', newValues);
      onValueChange?.(newValues);
    } else {
      console.log('Single-select value:', itemValue);
      onValueChange?.(itemValue);
      setOpen(false);
    }
  }, [isMulti, selectedValues, maxSelected, onValueChange]);

  // Handle select all
  const handleSelectAll = React.useCallback(() => {
    if (!isMulti) return;
    
    const allValues = items.filter(item => !item.disabled).map(item => item.value);
    const allSelected = allValues.every(v => selectedValues.includes(v));
    
    if (allSelected) {
      onValueChange?.([]);
    } else {
      const newValues = maxSelected 
        ? allValues.slice(0, maxSelected)
        : allValues;
      onValueChange?.(newValues);
    }
  }, [isMulti, items, selectedValues, maxSelected, onValueChange]);

  // Handle search
  const handleSearch = React.useCallback((value: string) => {
    setSearchValue(value);
    onSearch?.(value);
  }, [onSearch]);

  // Handle create new
  const handleCreateNew = React.useCallback(() => {
    if (onCreateNew && searchValue) {
      onCreateNew(searchValue);
      setSearchValue('');
      setOpen(false);
    }
  }, [onCreateNew, searchValue]);

  // Remove selected item (for multi-select chips)
  const handleRemoveItem = React.useCallback((itemValue: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMulti) {
      const newValues = selectedValues.filter(v => v !== itemValue);
      onValueChange?.(newValues);
    }
  }, [isMulti, selectedValues, onValueChange]);

  // Get selected items for display
  const selectedItems = React.useMemo(() => {
    return items.filter(item => selectedValues.includes(item.value));
  }, [items, selectedValues]);

  // Render avatar/icon
  const renderAvatar = React.useCallback((item: ComboboxProItem) => {
    if (!withAvatar || !item.avatar) return null;

    // If avatar is a string (URL or initials)
    if (typeof item.avatar === 'string') {
      // Check if it's a URL
      if (item.avatar.startsWith('http') || item.avatar.startsWith('/')) {
        return (
          <Avatar className={avatarSizeVariants[size]}>
            <AvatarImage src={item.avatar} alt={item.label} />
            <AvatarFallback>{item.label.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
        );
      }
      // Otherwise treat as initials
      return (
        <Avatar className={avatarSizeVariants[size]}>
          <AvatarFallback>{item.avatar}</AvatarFallback>
        </Avatar>
      );
    }

    // If avatar is a React element (icon)
    return <div className="flex items-center justify-center">{item.avatar}</div>;
  }, [withAvatar, size]);

  // Render trigger content
  const renderTriggerContent = () => {
    if (isMulti && selectedItems.length > 0) {
      const displayItems = selectedItems.slice(0, 2);
      const remainingCount = selectedItems.length - 2;

      return (
        <div className="flex items-center gap-1 flex-1 flex-wrap">
          {displayItems.map(item => (
            <Badge
              key={item.value}
              variant="secondary"
              className="gap-1"
            >
              {withAvatar && renderAvatar(item)}
              <span className="max-w-[100px] truncate">{item.label}</span>
              <Button
                type="button"
                onClick={(e) => handleRemoveItem(item.value, e)}
                className="ml-1 rounded-full hover:bg-muted"
              >
                <X className="h-2 w-2" />
              </Button>
            </Badge>
          ))}
          {remainingCount > 0 && showSelectedCount && (
            <Badge variant="secondary">+{remainingCount} more</Badge>
          )}
        </div>
      );
    }

    if (!isMulti && selectedItems.length > 0) {
      const item = selectedItems[0];
      return (
        <div className="flex items-center gap-2 flex-1">
          {withAvatar && renderAvatar(item)}
          <span className="truncate">{item.label}</span>
        </div>
      );
    }

    return <span className="text-muted-foreground">{placeholder}</span>;
  };

  const allSelected = isMulti && items.filter(i => !i.disabled).every(i => selectedValues.includes(i.value));

  return (
    <div className={cn("w-full", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-label={ariaLabel || 'Select items'}
            aria-invalid={!!error}
            disabled={disabled}
            className={cn(
              "w-full justify-between",
              sizeVariants[size],
              error && "border-destructive focus:ring-destructive/20",
              triggerClassName
            )}
          >
            {renderTriggerContent()}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        
        <PopoverContent 
          className={cn("w-[--radix-popover-trigger-width] p-0", contentClassName)} 
          align="start"
        >
          <Command shouldFilter={!onSearch} loop>
            <CommandInput
              placeholder={searchPlaceholder}
              value={searchValue}
              onValueChange={handleSearch}
            />
            <CommandList>
              <CommandEmpty>
                {isLoading ? (
                  <div className="py-6 text-center text-sm">Loading...</div>
                ) : (
                  <div className="py-6 text-center text-sm">
                    {emptyText}
                    {allowCreate && searchValue && (
                      <Button
                        onClick={handleCreateNew}
                        className="mt-2 flex items-center justify-center gap-2 w-full text-primary hover:underline"
                      >
                        <Plus className="h-4 w-4" />
                        {createLabel} "{searchValue}"
                      </Button>
                    )}
                  </div>
                )}
              </CommandEmpty>

              {/* Select All option for multi-select */}
              {isMulti && allowSelectAll && items.length > 0 && (
                <>
                  <CommandItem
                    onSelect={handleSelectAll}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center gap-2 flex-1">
                      <Checkbox
                        checked={allSelected}
                        onCheckedChange={handleSelectAll}
                        aria-label="Select all"
                      />
                      <span className="font-medium">Select All</span>
                    </div>
                  </CommandItem>
                  <CommandSeparator />
                </>
              )}

              {/* Render grouped items */}
              {Object.entries(groupedItems).map(([groupName, groupItems]) => {
                if (groupItems.length === 0) return null;

                return (
                  <CommandGroup
                    key={groupName}
                    heading={groupName !== '__default' ? groupName : undefined}
                  >
                    {groupItems.map((item) => {
                      const isSelected = selectedValues.includes(item.value);
                      const searchableValue = `${item.value}-${item.label}`.toLowerCase();
                      
                      return (
                        <CommandItem
                          key={item.value}
                          value={searchableValue}
                          keywords={[item.label, item.description || '', item.value]}
                          disabled={item.disabled}
                          onSelect={() => handleSelect(item.value)}
                          className={cn(
                            "cursor-pointer",
                            item.disabled && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          <div className="flex items-center gap-2 flex-1">
                            {/* Multi-select checkbox */}
                            {isMulti && (
                              <div className="[&_svg]:text-primary-foreground!">
                                <Checkbox
                                  checked={isSelected}
                                  disabled={item.disabled}
                                  aria-label={`Select ${item.label}`}
                                  onClick={(e) => e.stopPropagation()}
                                  onCheckedChange={() => handleSelect(item.value)}
                                />
                              </div>
                            )}

                            {/* Avatar/Icon */}
                            {withAvatar && renderAvatar(item)}

                            {/* Label and description */}
                            <div className="flex flex-col flex-1 min-w-0">
                              <span className="truncate">{item.label}</span>
                              {item.description && (
                                <span className="text-xs text-muted-foreground truncate">
                                  {item.description}
                                </span>
                              )}
                            </div>

                            {/* Single-select check mark */}
                            {!isMulti && isSelected && (
                              <Check className="h-4 w-4" />
                            )}
                          </div>
                        </CommandItem>
                      );
                    })}
                  </CommandGroup>
                );
              })}

              {/* Create new option at bottom */}
              {allowCreate && searchValue && items.length > 0 && (
                <>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandItem
                      onSelect={handleCreateNew}
                      className="cursor-pointer text-primary"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      {createLabel} "{searchValue}"
                    </CommandItem>
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* Error message */}
      {error && (
        <p 
          id="combobox-pro-error"
          className="text-destructive text-sm mt-1.5"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
});

ComboboxPro.displayName = "ComboboxPro";

// Usage Examples:
//
// Single Select (Basic):
// const [value, setValue] = React.useState('');
// <ComboboxPro
//   items={[
//     { value: 'react', label: 'React' },
//     { value: 'vue', label: 'Vue' },
//     { value: 'angular', label: 'Angular' }
//   ]}
//   value={value}
//   onValueChange={setValue}
//   placeholder="Select framework..."
// />
//
// Single Select with Avatar:
// <ComboboxPro
//   mode="single"
//   withAvatar
//   items={[
//     { value: '1', label: 'John Doe', avatar: 'https://github.com/shadcn.png' },
//     { value: '2', label: 'Jane Smith', avatar: 'JS' }
//   ]}
//   value={value}
//   onValueChange={setValue}
// />
//
// Multi-Select (Basic):
// const [values, setValues] = React.useState<string[]>([]);
// <ComboboxPro
//   mode="multi"
//   items={[
//     { value: 'react', label: 'React' },
//     { value: 'vue', label: 'Vue' },
//     { value: 'angular', label: 'Angular' }
//   ]}
//   value={values}
//   onValueChange={setValues}
//   placeholder="Select frameworks..."
// />
//
// Multi-Select with Avatar and Max Selection:
// <ComboboxPro
//   mode="multi"
//   withAvatar
//   maxSelected={3}
//   showSelectedCount
//   items={[
//     { value: '1', label: 'John Doe', avatar: 'https://github.com/shadcn.png', description: 'Developer' },
//     { value: '2', label: 'Jane Smith', avatar: 'JS', description: 'Designer' }
//   ]}
//   value={values}
//   onValueChange={setValues}
// />
//
// With Groups:
// <ComboboxPro
//   items={[
//     { value: 'react', label: 'React', group: 'Frontend' },
//     { value: 'vue', label: 'Vue', group: 'Frontend' },
//     { value: 'node', label: 'Node.js', group: 'Backend' },
//     { value: 'express', label: 'Express', group: 'Backend' }
//   ]}
//   value={value}
//   onValueChange={setValue}
// />
//
// With Create New:
// <ComboboxPro
//   allowCreate
//   createLabel="Create"
//   onCreateNew={(searchValue) => {
//     const newItem = { value: searchValue.toLowerCase(), label: searchValue };
//     setItems([...items, newItem]);
//     setValue(newItem.value);
//   }}
//   items={items}
//   value={value}
//   onValueChange={setValue}
// />
//
// With Async Search:
// const [isLoading, setIsLoading] = React.useState(false);
// const [searchResults, setSearchResults] = React.useState([]);
// <ComboboxPro
//   isLoading={isLoading}
//   onSearch={async (searchValue) => {
//     setIsLoading(true);
//     const results = await fetchData(searchValue);
//     setSearchResults(results);
//     setIsLoading(false);
//   }}
//   items={searchResults}
//   value={value}
//   onValueChange={setValue}
// />
//
// With Select All (Multi-Select):
// <ComboboxPro
//   mode="multi"
//   allowSelectAll
//   items={items}
//   value={values}
//   onValueChange={setValues}
// />
//
// Size Variants:
// <ComboboxPro size="sm" items={items} value={value} onValueChange={setValue} />
// <ComboboxPro size="md" items={items} value={value} onValueChange={setValue} />
// <ComboboxPro size="lg" items={items} value={value} onValueChange={setValue} />
//
// With Error State:
// <ComboboxPro
//   items={items}
//   value={value}
//   onValueChange={setValue}
//   error="Please select at least one item"
// />
//
// Disabled Items:
// <ComboboxPro
//   items={[
//     { value: 'react', label: 'React' },
//     { value: 'vue', label: 'Vue', disabled: true },
//     { value: 'angular', label: 'Angular' }
//   ]}
//   value={value}
//   onValueChange={setValue}
// />
