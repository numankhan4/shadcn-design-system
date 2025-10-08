'use client';

import { Input, Button } from '@c4/reactui';
import { Searchnormal } from '@c4/icons/react/components';
import { useSearch } from '../hooks';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

export function SearchBar({
  placeholder = 'Search...',
  onSearch,
  className = '',
}: SearchBarProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Searchnormal className="w-4 h-4 text-muted-foreground" />
      </div>
      <Input
        type="text"
        placeholder={placeholder}
        onChange={(e) => onSearch?.(e.target.value)}
        className="pl-10"
      />
    </div>
  );
}

interface FilterOption {
  label: string;
  value: string;
}

interface FilterBarProps {
  options: FilterOption[];
  selected: string[];
  onSelectionChange: (selected: string[]) => void;
  title?: string;
  className?: string;
}

export function FilterBar({
  options,
  selected,
  onSelectionChange,
  title = 'Filter by:',
  className = '',
}: FilterBarProps) {
  const handleToggle = (value: string) => {
    const newSelected = selected.includes(value)
      ? selected.filter(item => item !== value)
      : [...selected, value];
    onSelectionChange(newSelected);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {title && (
        <h3 className="text-sm font-medium text-foreground">
          {title}
        </h3>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Button
            key={option.value}
            onClick={() => handleToggle(option.value)}
            variant={selected.includes(option.value) ? "default" : "outline"}
            size="sm"
            className="h-7 px-3 text-xs rounded-full"
          >
            {option.label}
          </Button>
        ))}
      </div>
      {selected.length > 0 && (
        <Button
          onClick={() => onSelectionChange([])}
          variant="ghost"
          size="sm"
          className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
        >
          Clear all filters
        </Button>
      )}
    </div>
  );
}