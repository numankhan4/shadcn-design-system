import * as React from 'react';
import { Calendar, CalendarDayButton } from '@c4/reactui/components/ui/calendar';
import { Button } from '@c4/reactui/components/ui/Button';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Preset helper functions
const getPresetDate = (preset: string): Date | { from: Date; to: Date } | Date[] | undefined => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to midnight
  const year = today.getFullYear();
  const month = today.getMonth();
  const date = today.getDate();
  const day = today.getDay();

  switch (preset) {
    case 'today':
      return new Date(year, month, date);
    case 'yesterday': {
      const yesterday = new Date(year, month, date - 1);
      yesterday.setHours(0, 0, 0, 0);
      return yesterday;
    }
    case 'this-week': {
      const weekStart = new Date(year, month, date - day);
      weekStart.setHours(0, 0, 0, 0);
      const weekEnd = new Date(year, month, date + (6 - day));
      weekEnd.setHours(0, 0, 0, 0);
      return { from: weekStart, to: weekEnd };
    }
    case 'last-week': {
      const lastWeekStart = new Date(year, month, date - day - 7);
      lastWeekStart.setHours(0, 0, 0, 0);
      const lastWeekEnd = new Date(year, month, date - day - 1);
      lastWeekEnd.setHours(0, 0, 0, 0);
      return { from: lastWeekStart, to: lastWeekEnd };
    }
    case 'this-month': {
      const monthStart = new Date(year, month, 1);
      monthStart.setHours(0, 0, 0, 0);
      const monthEnd = new Date(year, month + 1, 0);
      monthEnd.setHours(0, 0, 0, 0);
      return { from: monthStart, to: monthEnd };
    }
    case 'last-month': {
      const lastMonthStart = new Date(year, month - 1, 1);
      lastMonthStart.setHours(0, 0, 0, 0);
      const lastMonthEnd = new Date(year, month, 0);
      lastMonthEnd.setHours(0, 0, 0, 0);
      return { from: lastMonthStart, to: lastMonthEnd };
    }
    case 'this-year': {
      const yearStart = new Date(year, 0, 1);
      yearStart.setHours(0, 0, 0, 0);
      const yearEnd = new Date(year, 11, 31);
      yearEnd.setHours(0, 0, 0, 0);
      return { from: yearStart, to: yearEnd };
    }
    case 'last-year': {
      const lastYearStart = new Date(year - 1, 0, 1);
      lastYearStart.setHours(0, 0, 0, 0);
      const lastYearEnd = new Date(year - 1, 11, 31);
      lastYearEnd.setHours(0, 0, 0, 0);
      return { from: lastYearStart, to: lastYearEnd };
    }
    default:
      return undefined;
  }
};

export interface PresetOption {
  label: string;
  value: string;
}

// Size variant styles
const sizeVariants = {
  sm: "px-2 text-xs bg-transparent",
  md: "px-3 text-sm bg-transparent",
  lg: "px-4 text-base bg-transparent",
} as const;

// Option interface for convenience (if applicable)
export interface CalendarOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

// Enhanced atomic component: CalendarPro
type CalendarProProps = {
  size?: keyof typeof sizeVariants;
  className?: string;
  [key: string]: any;
}

const CalendarPro = React.forwardRef<
  HTMLDivElement,
  CalendarProProps
>(({ className, size = 'md', ...props }, ref) => {
  const sizeClass = size ? sizeVariants[size as keyof typeof sizeVariants] : '';
  return (
    <div ref={ref}>
      <Calendar
        className={cn(
          sizeClass,
          className
        )}
        {...props}
      />
    </div>
  );
});
CalendarPro.displayName = "CalendarPro";

// Enhanced atomic component: CalendarProDayButton
type CalendarProDayButtonProps = {
  size?: keyof typeof sizeVariants;
  className?: string;
  day?: any;
  modifiers?: any;
  [key: string]: any;
}

const CalendarProDayButton = React.forwardRef<
  HTMLButtonElement,
  CalendarProDayButtonProps
>(({ className, size = 'md', day, modifiers, ...props }, ref) => {
  const sizeClass = size ? sizeVariants[size as keyof typeof sizeVariants] : '';

  if (!day || !modifiers) {
    return (
      <button
        ref={ref}
        className={cn(
          sizeClass,
          className
        )}
        {...props}
      />
    );
  }

  return (
    <CalendarDayButton
      day={day}
      modifiers={modifiers}
      className={cn(
        sizeClass,
        className
      )}
      {...props}
    />
  );
});
CalendarProDayButton.displayName = "CalendarProDayButton";

// Calendar with Presets
export interface CalendarWithPresetsProps {
  size?: keyof typeof sizeVariants;
  className?: string;
  calendarClassName?: string;
  presets?: PresetOption[];
  showPresets?: boolean;
  selected?: Date | { from: Date; to: Date } | Date[] | undefined;
  onSelect?: (date: Date | { from: Date; to: Date } | Date[] | undefined) => void;
  mode?: 'single' | 'multiple' | 'range';
  [key: string]: any;
}

const defaultPresets: PresetOption[] = [
  { label: 'Today', value: 'today' },
  { label: 'Yesterday', value: 'yesterday' },
  { label: 'This week', value: 'this-week' },
  { label: 'Last week', value: 'last-week' },
  { label: 'This month', value: 'this-month' },
  { label: 'Last month', value: 'last-month' },
  { label: 'This year', value: 'this-year' },
  { label: 'Last year', value: 'last-year' },
];

const CalendarWithPresets = React.forwardRef<
  HTMLDivElement,
  CalendarWithPresetsProps
>(({
  className,
  calendarClassName,
  size = 'md',
  presets = defaultPresets,
  showPresets = true,
  selected,
  onSelect,
  mode = 'single',
  presetClassName,
  ...props
}, ref) => {
  const sizeClass = size ? sizeVariants[size as keyof typeof sizeVariants] : '';
  const [selectedPreset, setSelectedPreset] = React.useState<string | null>(null);
  const [month, setMonth] = React.useState<Date | undefined>(undefined);

  const handlePresetClick = (presetValue: string) => {
    setSelectedPreset(presetValue);
    const presetDate = getPresetDate(presetValue);

    // Navigate calendar to show the preset date range
    if (presetDate) {
      if (typeof presetDate === 'object' && 'from' in presetDate) {
        // For range selections, navigate to the 'from' date
        setMonth(presetDate.from);
      } else if (presetDate instanceof Date) {
        // For single date selections
        setMonth(presetDate);
      } else if (Array.isArray(presetDate) && presetDate.length > 0) {
        // For multiple date selections
        setMonth(presetDate[0]);
      }
    }
    if (onSelect) {
      onSelect(presetDate);
    }
  };

  const isPresetActive = (presetValue: string): boolean => {
    if (!selected) return false;
    const presetDate = getPresetDate(presetValue);
    if (!presetDate) return false;

    // Normalize date to midnight for comparison
    const normalizeDate = (date: Date): string => {
      const normalized = new Date(date);
      normalized.setHours(0, 0, 0, 0);
      return normalized.toDateString();
    };
    if (selectedPreset === "today" || selectedPreset === "yesterday") {
      const selectedFrom = selected.from ? normalizeDate(selected.from) : undefined;
      return selectedFrom === normalizeDate(presetDate as Date);
    }
    // Handle single date selection
    if (selected instanceof Date && presetDate instanceof Date) {
      return normalizeDate(selected) === normalizeDate(presetDate);
    }

    // Handle range selection
    if (typeof selected === 'object' && 'from' in selected && typeof presetDate === 'object' && 'from' in presetDate) {
      const selectedFrom = selected.from ? normalizeDate(selected.from) : undefined;
      const selectedTo = selected.to ? normalizeDate(selected.to) : undefined;
      const presetFrom = presetDate.from ? normalizeDate(presetDate.from) : undefined;
      const presetTo = presetDate.to ? normalizeDate(presetDate.to) : undefined;

      return selectedFrom === presetFrom && selectedTo === presetTo;
    }

    return false;
  };

  return (
    <div ref={ref} className={cn("flex flex-col md:flex-row", className)}>
      <div className='border-b md:border-b-0 md:border-r border-sidebar-border'>
        {showPresets && presets.length > 0 && (
          <div className={cn("flex flex-row max-w-[350px] w-auto flex-wrap md:flex-col md:w-auto md:max-w-auto gap-2 min-w-[120px] p-3 overflow-x-auto md:overflow-x-visible", presetClassName)}>
            {presets.map((preset: PresetOption) => (
              <Button
                key={preset.value}
                variant="ghost"
                size="sm"
                className={cn(
                  "justify-start font-normal whitespace-nowrap",
                  sizeClass,
                  isPresetActive(preset.value) && "bg-accent text-accent-foreground"
                )}
                onClick={() => handlePresetClick(preset.value)}
              >
                {preset.label}
              </Button>
            ))}
          </div>
        )}
      </div>
      <div>
        <Calendar
          mode={mode}
          selected={selected}
          onSelect={onSelect}
          month={month}
          onMonthChange={setMonth}
          className={cn(sizeClass, calendarClassName,"p-3")}
          {...props}
        />
      </div>
    </div>
  );
});
CalendarWithPresets.displayName = "CalendarWithPresets";

// Export the enhanced atomic components
export {
  CalendarPro,
  CalendarProDayButton,
  CalendarWithPresets
};

// Usage Examples:

// 1. Direct atomic components (maximum flexibility):
// <CalendarPro size="lg">
//   {/* Component content */}
// </CalendarPro>

// 2. CalendarProDayButton:
// <CalendarProDayButton size="lg">
//   {/* Component content */}
// </CalendarProDayButton>

// 3. Calendar with Presets:
// <CalendarWithPresets
//   mode="single"
//   selected={selectedDate}
//   onSelect={setSelectedDate}
//   size="md"
// />

// 4. Calendar with Custom Presets:
// <CalendarWithPresets
//   mode="range"
//   selected={selectedRange}
//   onSelect={setSelectedRange}
//   presets={[
//     { label: 'Last 7 days', value: 'last-7-days' },
//     { label: 'Last 30 days', value: 'last-30-days' },
//   ]}
// />



