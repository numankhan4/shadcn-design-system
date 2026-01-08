/**
 * Calendar Pro Component Stories
 *
 * Enhanced Calendar component with size variants (sm, md, lg) and flexible configuration options.
 *
 * Features Covered:
 * - Interactive Playground with all controls
 * - Size variants (sm, md, lg) for different use cases
 * - Selection modes: single, multiple, and range
 * - Calendar with preset date ranges for quick selection
 * - Custom styling and theming support
 * - Multiple months display
 * - Dropdown navigation support
 *
 * Controls Available:
 * - size: 'sm' | 'md' | 'lg'
 * - mode: 'single' | 'multiple' | 'range'
 * - numberOfMonths: 1-12
 * - captionLayout: 'buttons' | 'dropdown' | 'dropdown-buttons'
 * - showOutsideDays: boolean
 * - disabled: boolean
 * - className: string
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import {
  CalendarPro, CalendarProDayButton, CalendarWithPresets
} from '../../../../components/variants/calendar/calendar-pro';
import { type DateRange } from "react-day-picker"

interface CalendarProStoryProps {
  size: 'sm' | 'md' | 'lg';
  mode: 'single' | 'multiple' | 'range';
  className: string;
  numberOfMonths: number;
  captionLayout: 'buttons' | 'dropdown' | 'dropdown-buttons';
  showOutsideDays: boolean;
  disabled: boolean;
  selected?: Date | DateRange | Date[];
  onSelect?: (value: Date | Date[] | DateRange | undefined) => void;
  defaultMonth?: Date;
  fromDate?: Date;
  toDate?: Date;
}

const meta: Meta<CalendarProStoryProps> = {
  title: 'Components/Variants/Calendar Pro',
  component: CalendarPro,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Enhanced Calendar component with size variants and flexible configuration. Built on react-day-picker with consistent sizing across all calendar elements. Ideal for date pickers, booking systems, and date range filters.'
      }
    }
  },
  tags: ['autodocs'],
  args: {
    size: 'md',
    mode: 'single',
    numberOfMonths: 1,
    showOutsideDays: true,
    disabled: false,
    className: 'border rounded-lg [box-shadow:var(--shadow-default-md)]',
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant affecting all calendar elements (cells, navigation, captions)',
      defaultValue: 'md',
    },
    mode: {
      control: { type: 'select' },
      options: ['single', 'multiple', 'range'],
      description: 'Date selection mode - single date, multiple dates, or date range',
      defaultValue: 'single',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes for custom styling',
    },
    numberOfMonths: {
      control: { type: 'number', min: 1, max: 12 },
      description: 'Number of calendar months to display side by side',
      defaultValue: 1,
    },
    captionLayout: {
      control: { type: 'select' },
      options: ['buttons', 'dropdown', 'dropdown-buttons'],
      description: 'Navigation layout for month/year selection',
      defaultValue: 'buttons',
    },
    showOutsideDays: {
      control: 'boolean',
      description: 'Display dates from adjacent months',
      defaultValue: true,
    },
    disabled: {
      control: 'boolean',
      description: 'Disable all date selection',
      defaultValue: false,
    },
    selected: {
      control: false,
      description: 'Currently selected date(s) - controlled component',
    },
    onSelect: {
      control: false,
      description: 'Callback fired when date selection changes',
    },
    defaultMonth: {
      control: false,
      description: 'Initial month to display',
    },
    fromDate: {
      control: false,
      description: 'Earliest selectable date',
    },
    toDate: {
      control: false,
      description: 'Latest selectable date',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: '1200px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive Playground
export const Playground: Story = {
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>(() =>
      args.mode === 'single' ? new Date() : undefined
    );
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>(() =>
      args.mode === 'range' ? {
        from: new Date(),
        to: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      } : undefined
    );
    const [multipleDates, setMultipleDates] = React.useState<Date[] | undefined>(() =>
      args.mode === 'multiple' ? [new Date()] : undefined
    );

    const handleSelect = (value: Date | Date[] | DateRange | undefined) => {
      if (args.mode === 'single') {
        setDate(value as Date | undefined);
      } else if (args.mode === 'range') {
        setDateRange(value as DateRange | undefined);
      } else if (args.mode === 'multiple') {
        setMultipleDates(value as Date[] | undefined);
      }
    };

    const getSelected = () => {
      if (args.mode === 'single') return date;
      if (args.mode === 'range') return dateRange;
      if (args.mode === 'multiple') return multipleDates;
      return undefined;
    };

    return (
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-2">Calendar Pro Playground</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Experiment with different calendar configurations using the controls below. Try different sizes, modes, and layout options.
          </p>
        </div>

        <CalendarPro
          mode={args.mode}
          size={args.size}
          numberOfMonths={args.numberOfMonths}
          captionLayout={args.captionLayout}
          showOutsideDays={args.showOutsideDays}
          disabled={args.disabled}
          selected={getSelected()}
          onSelect={handleSelect}
          className={args.className}
          classNames={{ today: "bg-transparent " }}
        />

        <div className="p-4 bg-muted rounded-lg space-y-2">
          <p className="font-medium text-sm">Current Selection:</p>
          <div className="text-sm text-muted-foreground">
            {args.mode === 'single' && date && date instanceof Date && (
              <p>Selected: <span className="font-medium">{date.toLocaleDateString()}</span></p>
            )}
            {args.mode === 'range' && dateRange && (
              <div>
                <p>From: <span className="font-medium">{dateRange.from instanceof Date ? dateRange.from.toLocaleDateString() : 'No date'}</span></p>
                <p>To: <span className="font-medium">{dateRange.to instanceof Date ? dateRange.to.toLocaleDateString() : 'Select end date'}</span></p>
              </div>
            )}
            {args.mode === 'multiple' && multipleDates && Array.isArray(multipleDates) && multipleDates.length > 0 && (
              <p>Selected dates ({multipleDates.length}): <span className="font-medium">{multipleDates.map(d => d.toLocaleDateString()).join(', ')}</span></p>
            )}
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          <p className="font-medium mb-1">Current Configuration:</p>
          <ul className="space-y-0.5">
            <li>Size: <span className="font-medium">{args.size}</span></li>
            <li>Mode: <span className="font-medium">{args.mode}</span></li>
            <li>Number of Months: <span className="font-medium">{args.numberOfMonths}</span></li>
            <li>Caption Layout: <span className="font-medium">{args.captionLayout}</span></li>
            <li>Show Outside Days: <span className="font-medium">{args.showOutsideDays ? 'Yes' : 'No'}</span></li>
          </ul>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground to experiment with all CalendarPro features and customization options.'
      },
      source: {
        code: `import { CalendarPro } from '@c4/reactui';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';

function App() {
  const [date, setDate] = useState<Date>();
  
  return (
    <CalendarPro
      mode="single"
      size="md"
      selected={date}
      onSelect={setDate}
      className="border rounded-lg [box-shadow:var(--shadow-default-md)]"
    />
  );
}`,
      },
    },
  },
};

// Basic usage examples
export const Default: Story = {
  args: {
    mode: 'single',
    size: 'md',
    className: 'border rounded-lg [box-shadow:var(--shadow-default-md)]',
  },
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    return (
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-2">Default Calendar</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Standard calendar with single date selection in medium size.
          </p>
        </div>
        <CalendarPro
          {...args}
          classNames={{ today: "bg-transparent" }}
          selected={date}
          onSelect={setDate}
        />
        {date && (
          <p className="text-sm">
            Selected: <span className="font-medium">{date.toLocaleDateString()}</span>
          </p>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        transform: (code: string, storyContext: any) => {
          const { mode = 'single', size = 'md' } = storyContext.args;
          return `import { CalendarPro } from '@c4/reactui';

<CalendarPro 
  mode="${mode}" 
  size="${size}" 
  className="border rounded-lg [box-shadow:var(--shadow-default-md)]"
/>`;
        },
      },
      description: {
        story: 'Default calendar with configurable mode and size. Use the controls to experiment with different settings.'
      }
    }
  }
};

export const Small: Story = {
  args: {
    mode: 'single',
    size: 'sm',
    className: 'border rounded-lg [box-shadow:var(--shadow-default-md)]',
  },
  parameters: {
    docs: {
      source: {
        code: `<CalendarPro 
  mode="single" 
  size="sm" 
  className="border rounded-lg [box-shadow:var(--shadow-default-md)]"
/>`,
      },
      description: {
        story: 'Compact calendar perfect for tight spaces and sidebars. Pass size md | lg accordingly.'
      }
    }
  },
  render: (args) => {
    const [selectedDates, setSelectedDates] = React.useState<Date | undefined>(new Date());
    return (
      <CalendarPro
        {...args}
        selected={selectedDates}
        onSelect={setSelectedDates}
        classNames={{ today: "bg-transparent" }}

      />
    );
  },
};

export const CaptionLayout: Story = {
  args: {
    mode: 'multiple',
    size: 'md',
    className: 'border rounded-lg [box-shadow:var(--shadow-default-md)]',
    captionLayout: "dropdown"
  },
  parameters: {
    docs: {
      source: {
        code: `<CalendarPro 
  mode="multiple" 
  size="lg" 
  className="border rounded-lg [box-shadow:var(--shadow-default-md)]"
  captionLayout="dropdown"
/>`,
      },
      description: {
        story: 'Large calendar with dropdown navigation for better visibility.'
      }
    }
  },
  render: (args) => {
    const [selectedDates, setSelectedDates] = React.useState<Date[] | undefined>([new Date(), new Date(new Date().setDate(new Date().getDate() + 3))]);
    return (
      <CalendarPro
        {...args}
        selected={selectedDates}
        onSelect={setSelectedDates}
        classNames={{ today: "bg-transparent" }}
      />
    );
  },
};

export const MultipleSelection: Story = {
  args: {
    mode: 'multiple',
    size: 'md',
    className: 'border rounded-lg [box-shadow:var(--shadow-default-md)]',
  },
  parameters: {
    docs: {
      source: {
        code: `<CalendarPro 
  mode="multiple" 
  size="md" 
  className="border rounded-lg [box-shadow:var(--shadow-default-md)]"
/>`,
      },
      description: {
        story: 'Select multiple individual dates for events or appointments.'
      }
    }
  },
  render: (args) => {
    const [selectedDates, setSelectedDates] = React.useState<Date[] | undefined>([]);
    return (
      <CalendarPro
        {...args}
        selected={selectedDates}
        onSelect={setSelectedDates}
      />
    );
  },
};



// Interactive example with state
export const WithSelection: Story = {
  render: (args) => {
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
      from: new Date(2025, 5, 12),
      to: new Date(2025, 6, 15),
    })

    return (
      <div>
        <CalendarPro
          {...args}
          mode="range"
          defaultMonth={dateRange?.from}
          selected={dateRange}
          onSelect={setDateRange}
          numberOfMonths={3}
          className="rounded-lg border [box-shadow:var(--shadow-default-md)]"
        />
        <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
          Selected: {dateRange ? `${dateRange.from?.toLocaleDateString()} - ${dateRange.to?.toLocaleDateString()}` : 'None'}
        </div>
      </div>
    );
  },
  args: {
    size: 'md',
    className: 'border rounded-lg [box-shadow:var(--shadow-default-md)]',
  },
  parameters: {
    docs: {
      source: {
        code: `const [dateRange, setDateRange] = useState<DateRange | undefined>({
  from: new Date(2025, 5, 12),
  to: new Date(2025, 6, 15),
});

<CalendarPro
  mode="range"
  size="md"
  defaultMonth={dateRange?.from}
  selected={dateRange}
  onSelect={setDateRange}
  numberOfMonths={2}
  className="rounded-lg border [box-shadow:var(--shadow-default-md)]"
/>`,
      },
      description: {
        story: 'Stateful calendar showing two months with range selection and display of selected dates.'
      }
    }
  }
};

export const WithPresetsRange: Story = {
  render: (args) => {
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
      from: new Date(new Date().setDate(new Date().getDate() - 1)),
      to: new Date(new Date().setDate(new Date().getDate() + 7)),
    });

    const handleSelect = (date: any) => {
      // Handle range selection from presets
      if (date && typeof date === 'object' && 'from' in date && 'to' in date) {
        setDateRange(date as DateRange);
      } else if (date instanceof Date) {
        // Single date selected, use it as both from and to
        setDateRange({ from: date, to: date });
      } else {
        setDateRange(date);
      }
    };

    return (
      <div>
        <CalendarWithPresets
          {...args}
          mode="range"
          selected={dateRange}
          onSelect={handleSelect}
          size="md"
          className="border rounded-md [box-shadow:var(--shadow-default-md)]"
          calendarClassName="p-0"
          classNames={{
            range_start: 'bg-accent dark:bg-accent rounded-l-full',
            range_end: 'bg-accent dark:bg-accent rounded-r-full',
            day_button:
              `data-[range-end=true]:rounded-full! data-[range-start=true]:rounded-full! 
            data-[range-start=true]:bg-primary! data-[range-start=true]:text-white!
            data-[range-start=true]:dark:bg-primary! data-[range-start=true]:group-data-[focused=true]/day:ring-primary/50 
            data-[range-start=true]:dark:group-data-[focused=true]/day:ring-primary/70 data-[range-end=true]:bg-primary! 
            data-[range-end=true]:text-white! data-[range-end=true]:dark:bg-primary! 
            data-[range-end=true]:group-data-[focused=true]/day:ring-primary/50
            data-[range-end=true]:dark:group-data-[focused=true]/day:ring-primary/70 data-[range-middle=true]:rounded-none
             data-[range-middle=true]:bg-accent data-[range-middle=true]:dark:bg-accent hover:rounded-full`,
            today:
              `rounded-lg bg-accent!
              data-[selected-single=true]:bg-primary! 
              dark:data-[selected-single=true]:bg-primary! [&_button[data-range-middle=true]]:bg-transparent!`

          }}
        />
        <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
          Selected: {dateRange?.from && dateRange?.to
            ? `${dateRange.from instanceof Date ? dateRange.from.toLocaleDateString() : ''} - ${dateRange.to instanceof Date ? dateRange.to.toLocaleDateString() : ''}`
            : 'None'}
        </div>
      </div>
    );
  },
  args: {
    size: 'md',
  },
  parameters: {
    docs: {
      source: {
        code: `const [dateRange, setDateRange] = useState<DateRange | undefined>({
  from: new Date(),
  to: new Date(new Date().setDate(new Date().getDate() + 7)),
});

const handleSelect = (date: any) => {
  if (date && typeof date === 'object' && 'from' in date && 'to' in date) {
    setDateRange(date as DateRange);
  } else if (date instanceof Date) {
    setDateRange({ from: date, to: date });
  } else {
    setDateRange(date);
  }
};

<CalendarWithPresets
  mode="range"
  selected={dateRange}
  onSelect={handleSelect}
  size="md"
  className="border rounded-lg [box-shadow:var(--shadow-default-md)] p-3"
  calendarClassName="p-0"
/>`,
      },
      description: {
        story: 'Range selection calendar with preset date ranges. Perfect for date range filters and reports.'
      }
    }
  }
};

export const WithPresets: Story = {
  render: (args) => {
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
      from: new Date(),
      to: new Date(new Date().setDate(new Date().getDate() + 7)),
    });

    const handleSelect = (date: any) => {
      // Handle range selection from presets
      if (date && typeof date === 'object' && 'from' in date && 'to' in date) {
        setDateRange(date as DateRange);
      } else if (date instanceof Date) {
        // Single date selected, use it as both from and to
        setDateRange({ from: date, to: date });
      } else {
        setDateRange(date);
      }
    };

    return (
      <div>
        <CalendarWithPresets
          {...args}
          mode="range"
          selected={dateRange}
          onSelect={handleSelect}
          size="md"
          numberOfMonths={2}
          className="border rounded-lg [box-shadow:var(--shadow-default-md)]"
          calendarClassName="p-0"
        />
        <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
          Selected: {dateRange?.from && dateRange?.to
            ? `${dateRange.from instanceof Date ? dateRange.from.toLocaleDateString() : ''} - ${dateRange.to instanceof Date ? dateRange.to.toLocaleDateString() : ''}`
            : 'None'}
        </div>
      </div>
    );
  },
  args: {
    size: 'md',
  },
  parameters: {
    docs: {
      source: {
        code: `const [dateRange, setDateRange] = useState<DateRange | undefined>({
  from: new Date(),
  to: new Date(new Date().setDate(new Date().getDate() + 7)),
});

const handleSelect = (date: any) => {
  if (date && typeof date === 'object' && 'from' in date && 'to' in date) {
    setDateRange(date as DateRange);
  } else if (date instanceof Date) {
    setDateRange({ from: date, to: date });
  } else {
    setDateRange(date);
  }
};

<CalendarWithPresets
  mode="range"
  selected={dateRange}
  onSelect={handleSelect}
  size="md"
  className="border rounded-md [box-shadow:var(--shadow-default-md)]"
  calendarClassName="p-0"
/>`,
      },
      description: {
        story: 'Range selection calendar with preset date ranges. Perfect for date range filters and reports.'
      }
    }
  }
};

export const WithCaptionLayoutPresets: Story = {
  render: (args) => {
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
      from: new Date(),
      to: new Date(new Date().setDate(new Date().getDate() + 7)),
    });

    const handleSelect = (date: any) => {
      // Handle range selection from presets
      if (date && typeof date === 'object' && 'from' in date && 'to' in date) {
        setDateRange(date as DateRange);
      } else if (date instanceof Date) {
        // Single date selected, use it as both from and to
        setDateRange({ from: date, to: date });
      } else {
        setDateRange(date);
      }
    };

    return (
      <div>
        <CalendarWithPresets
          {...args}
          mode="range"
          selected={dateRange}
          onSelect={handleSelect}
          size="md"
          className="border rounded-md [box-shadow:var(--shadow-default-md)] "
          calendarClassName="p-0"
          captionLayout={args.captionLayout}
        />
        <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
          Selected: {dateRange?.from && dateRange?.to
            ? `${dateRange.from instanceof Date ? dateRange.from.toLocaleDateString() : ''} - ${dateRange.to instanceof Date ? dateRange.to.toLocaleDateString() : ''}`
            : 'None'}
        </div>
      </div>
    );
  },
  args: {
    size: 'md',
    captionLayout: 'dropdown',
  },
  parameters: {
    docs: {
      source: {
        code: `const [dateRange, setDateRange] = useState<DateRange | undefined>({
  from: new Date(),
  to: new Date(new Date().setDate(new Date().getDate() + 7)),
});

const handleSelect = (date: any) => {
  if (date && typeof date === 'object' && 'from' in date && 'to' in date) {
    setDateRange(date as DateRange);
  } else if (date instanceof Date) {
    setDateRange({ from: date, to: date });
  } else {
    setDateRange(date);
  }
};

<CalendarWithPresets
  mode="range"
  selected={dateRange}
  onSelect={handleSelect}
  size="md"
  className="border rounded-md [box-shadow:var(--shadow-default-md)] p-3"
  calendarClassName="p-0"
/>`,
      },
      description: {
        story: 'Range selection calendar with preset date ranges. Perfect for date range filters and reports.'
      }
    }
  }
};

export const WithCustomPresets: Story = {
  render: (args) => {
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>();

    const handleSelect = (date: any) => {
      // Handle range selection from presets
      if (date && typeof date === 'object' && 'from' in date && 'to' in date) {
        setDateRange(date as DateRange);
      } else if (date instanceof Date) {
        // Single date selected, use it as both from and to
        setDateRange({ from: date, to: date });
      } else {
        setDateRange(date);
      }
    };

    return (
      <div>
        <CalendarWithPresets
          {...args}
          mode="range"
          selected={dateRange}
          onSelect={handleSelect}
          size="md"
          numberOfMonths={3}
          presets={[
            { label: 'Today', value: 'today' },
            { label: 'Yesterday', value: 'yesterday' },
            { label: 'This Week', value: 'this-week' },
          ]}
          className="border rounded-md [box-shadow:var(--shadow-default-md)]"
          calendarClassName="p-0"
        />
        <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
          Selected: {dateRange?.from && dateRange?.to
            ? `${dateRange.from instanceof Date ? dateRange.from.toLocaleDateString() : ''} - ${dateRange.to instanceof Date ? dateRange.to.toLocaleDateString() : ''}`
            : 'None'}
        </div>
      </div>
    );
  },
  args: {
    size: 'md',
  },
  parameters: {
    docs: {
      source: {
        code: `const [dateRange, setDateRange] = useState<DateRange | undefined>();

const customPresets = [
  { label: 'Today', value: 'today' },
  { label: 'Yesterday', value: 'yesterday' },
  { label: 'This Week', value: 'this-week' },
];

<CalendarWithPresets
  mode="range"
  selected={dateRange}
  onSelect={setDateRange}
  size="md"
   numberOfMonths={3}
  presets={customPresets}
  className="border rounded-md [box-shadow:var(--shadow-default-md)] p-3"
  calendarClassName="p-0"
/>`,
      },
      description: {
        story: 'Calendar with custom preset options. Define your own preset labels and values.'
      }
    }
  }
};

export const WithPresetsHidden: Story = {
  render: (args) => {
    const [selected, setSelected] = React.useState<Date | undefined>(new Date());

    return (
      <div>
        <CalendarWithPresets
          {...args}
          mode="single"
          selected={selected}
          onSelect={setSelected}
          size="md"
          showPresets={false}
          className="border rounded-md [box-shadow:var(--shadow-default-md)]"
        />
      </div>
    );
  },
  args: {
    size: 'md',
  },
  parameters: {
    docs: {
      source: {
        code: `const [selected, setSelected] = useState<Date | undefined>(new Date());

<CalendarWithPresets
  mode="single"
  selected={selected}
  onSelect={setSelected}
  size="md"
  showPresets={false}
  className="border rounded-md [box-shadow:var(--shadow-default-md)]"
/>`,
      },
      description: {
        story: 'Use CalendarWithPresets component but hide the preset buttons by setting showPresets={false}.'
      }
    }
  }
};
