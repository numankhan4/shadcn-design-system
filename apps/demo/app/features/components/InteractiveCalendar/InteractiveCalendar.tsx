'use client';

import { useState } from 'react';
import { Calendar } from '@c4/reactui';
import type { DateRange } from 'react-day-picker';

export interface InteractiveCalendarProps {
  mode?: 'single' | 'multiple' | 'range';
  captionLayout?: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years';
  numberOfMonths?: number;
  showOutsideDays?: boolean;
  fixedWeeks?: boolean;
  showWeekNumber?: boolean;
  disabled?: boolean;
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export const InteractiveCalendar = ({
  mode = 'single',
  captionLayout = 'label',
  numberOfMonths = 1,
  showOutsideDays = true,
  fixedWeeks = false,
  showWeekNumber = false,
  disabled = false,
  weekStartsOn = 0,
  className = '',
}: InteractiveCalendarProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedDates, setSelectedDates] = useState<Date[] | undefined>(undefined);
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>(undefined);

  const renderCalendar = () => {
    const baseProps = {
      captionLayout,
      numberOfMonths,
      showOutsideDays,
      fixedWeeks,
      showWeekNumber,
      disabled,
      weekStartsOn,
      className: `rounded-md border ${className}`,
    };

    if (mode === 'single') {
      return (
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          {...baseProps}
        />
      );
    } else if (mode === 'multiple') {
      return (
        <Calendar
          mode="multiple"
          selected={selectedDates}
          onSelect={setSelectedDates}
          {...baseProps}
        />
      );
    } else if (mode === 'range') {
      return (
        <Calendar
          mode="range"
          selected={selectedRange}
          onSelect={setSelectedRange}
          {...baseProps}
        />
      );
    }
    
    return null;
  };

  return (
    <div className="space-y-3">
      {renderCalendar()}
      {/* Display selected value for testing */}
      <div className="text-sm text-gray-600 dark:text-gray-400">
        {mode === 'single' && selectedDate && (
          <p>Selected: {selectedDate.toLocaleDateString()}</p>
        )}
        {mode === 'multiple' && selectedDates && selectedDates.length > 0 && (
          <p>Selected: {selectedDates.map(d => d.toLocaleDateString()).join(', ')}</p>
        )}
        {mode === 'range' && selectedRange && (
          <p>
            Range: {selectedRange.from?.toLocaleDateString() || 'Not set'} - {selectedRange.to?.toLocaleDateString() || 'Not set'}
          </p>
        )}
      </div>
    </div>
  );
};