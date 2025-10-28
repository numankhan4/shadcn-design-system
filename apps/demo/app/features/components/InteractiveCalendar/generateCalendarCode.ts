import { InteractiveCalendarProps } from './InteractiveCalendar';

export const generateCalendarCode = (props: InteractiveCalendarProps): string => {
  const {
    mode = 'single',
    captionLayout = 'label',
    numberOfMonths = 1,
    showOutsideDays = true,
    fixedWeeks = false,
    showWeekNumber = false,
    disabled = false,
    weekStartsOn = 0,
    className = '',
  } = props;

  // Build imports
  const imports = `import { useState } from 'react';
import { Calendar } from '@c4/reactui';`;

  // Build state management based on mode
  const stateDeclaration = mode === 'single' 
    ? `const [date, setDate] = useState<Date>();`
    : mode === 'multiple'
    ? `const [dates, setDates] = useState<Date[]>();`
    : `const [dateRange, setDateRange] = useState<{from: Date | undefined; to: Date | undefined}>();`;

  // Build props array
  const propsArray: string[] = [];
  
  if (mode !== 'single') propsArray.push(`mode="${mode}"`);
  if (captionLayout !== 'label') propsArray.push(`captionLayout="${captionLayout}"`);
  if (numberOfMonths !== 1) propsArray.push(`numberOfMonths={${numberOfMonths}}`);
  if (!showOutsideDays) propsArray.push(`showOutsideDays={false}`);
  if (fixedWeeks) propsArray.push(`fixedWeeks={true}`);
  if (showWeekNumber) propsArray.push(`showWeekNumber={true}`);
  if (disabled) propsArray.push(`disabled={true}`);
  if (weekStartsOn !== 0) propsArray.push(`weekStartsOn={${weekStartsOn}}`);
  if (className) propsArray.push(`className="${className}"`);

  // Add selection props
  const selectedProp = mode === 'single' 
    ? 'selected={date}'
    : mode === 'multiple'
    ? 'selected={dates}'
    : 'selected={dateRange}';
  
  const onSelectProp = mode === 'single'
    ? 'onSelect={setDate}'
    : mode === 'multiple'
    ? 'onSelect={setDates}'
    : 'onSelect={setDateRange}';

  propsArray.push(selectedProp);
  propsArray.push(onSelectProp);

  const propsString = propsArray.length > 0 ? `\n      ${propsArray.join('\n      ')}\n    ` : '';

  return `${imports}

export function CalendarComponent() {
  ${stateDeclaration}

  return (
    <Calendar${propsString}/>
  );
}`;
};