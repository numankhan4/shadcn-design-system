/**
 * Calendar Component Stories
 *
 * This file contains comprehensive examples and interactive controls for the Calendar component.
 *
 * Features Covered:
 * - Interactive Playground with all controls
 * - Single date, multiple dates, and date range selection modes
 * - Different caption layouts (label, dropdown variations)
 * - Calendar features (week numbers, fixed weeks, outside days, etc.)
 * - Practical examples (date of birth picker, date/time picker, natural language input)
 * - Disabled dates functionality
 * - RTL (Right-to-Left) support
 * - Action logging for development/debugging
 *
 * Controls Available:
 * - mode: 'single' | 'multiple' | 'range'
 * - captionLayout: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years'
 * - numberOfMonths: 1-12
 * - showOutsideDays: boolean
 * - fixedWeeks: boolean
 * - showWeekNumber: boolean
 * - disabled: boolean
 * - weekStartsOn: 0-6 (Sunday to Saturday)
 * - dir: 'ltr' | 'rtl'
 * - buttonVariant: button style variants
 */

import type {Meta, StoryObj} from '@storybook/react-vite';
import React, {useState, useRef, useEffect} from 'react';
import {Calendar} from '@c4/reactui/components/ui/calendar';

// Utility function for enhanced action logging
const createActionLogger = (actionName: string) => {
    return (...args: unknown[]) => {
        // Enhanced console logging for better visibility (only in development/Storybook)
        if (process.env.NODE_ENV === 'development' || process.env.STORYBOOK) {
            // eslint-disable-next-line no-console
            console.group(`?? Calendar Action: ${actionName}`);
            // eslint-disable-next-line no-console
            console.log('Arguments:', args);
            // eslint-disable-next-line no-console
            console.log('Timestamp:', new Date().toLocaleTimeString());
            // eslint-disable-next-line no-console
            console.groupEnd();
        }

        // Also log to Actions panel if available (for Storybook addon-actions)
        if (typeof window !== 'undefined') {
            const storybookWindow = window as StorybookWindow;
            const storybookAction = storybookWindow.__STORYBOOK_ADDON_ACTIONS_RECEIVED__;

            if (storybookAction) {
                storybookAction({
                    id: actionName,
                    count: 1,
                    data: {name: actionName, args}
                });
            }
        }
    };
};
import {Label} from '@c4/reactui/components/ui/label';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@c4/reactui/components/ui/select';
import {Button} from '@c4/reactui/components/ui/Button';
import {Input} from '@c4/reactui/components/ui/Input';
import {Popover, PopoverContent, PopoverTrigger} from '@c4/reactui/components/ui/popover';
import {buttonVariants} from '@c4/reactui/components/ui/Button';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@c4/reactui/components/ui/form';
import {CalendarIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon} from "@c4/shad-icons";
import {parseDate} from "chrono-node";
import type {DateRange} from "react-day-picker";
import {DayButton, getDefaultClassNames} from "react-day-picker";
import {DayPicker} from "react-day-picker/persian";
import {zodResolver} from "@hookform/resolvers/zod";
import {format} from "date-fns";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {cn} from '@c4/reactui/lib/utils';

// Define window interface for Storybook
interface StorybookWindow extends Window {
    __STORYBOOK_ADDON_ACTIONS_RECEIVED__?: (action: {
        id: string;
        count: number;
        data: { name: string; args: unknown[] };
    }) => void;
}

// Define the props interface for better typing
interface CalendarStoryProps {
    mode: 'single' | 'multiple' | 'range';
    captionLayout: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years';
    numberOfMonths: number;
    showOutsideDays: boolean;
    fixedWeeks: boolean;
    showWeekNumber: boolean;
    disabled: boolean;
    weekStartsOn: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    dir: 'ltr' | 'rtl';
    buttonVariant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    onSelect?: (value: Date | Date[] | DateRange | undefined) => void;
    onMonthChange?: (month: Date) => void;
    onDayClick?: (day: Date, modifiers: Record<string, boolean>) => void;
}

const meta: Meta<CalendarStoryProps> = {
    title: 'Components/Basic/Calendar',
    component: Calendar,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A flexible date picker calendar component built with react-day-picker and shadcn/ui styling. Supports single date, multiple dates, and date range selection modes.'
            }
        },
        actions: {
            argTypesRegex: '^on[A-Z].*',
            handles: ['onSelect', 'onMonthChange', 'onDayClick']
        }
    },
    tags: ['autodocs'],
    args: {
        mode: 'single',
        captionLayout: 'label',
        numberOfMonths: 1,
        showOutsideDays: true,
        fixedWeeks: false,
        showWeekNumber: false,
        disabled: false,
        weekStartsOn: 0,
        dir: 'ltr',
        buttonVariant: 'ghost',
        onSelect: createActionLogger('onSelect'),
        onMonthChange: createActionLogger('onMonthChange'),
        onDayClick: createActionLogger('onDayClick'),
    },
    argTypes: {
        mode: {
            control: 'select',
            options: ['single', 'multiple', 'range'],
            description: 'The selection mode of the calendar',
        },
        captionLayout: {
            control: 'select',
            options: ['label', 'dropdown', 'dropdown-months', 'dropdown-years'],
            description: 'Layout for the month/year caption',
        },
        numberOfMonths: {
            control: {type: 'number', min: 1, max: 12},
            description: 'Number of months to display',
        },
        showOutsideDays: {
            control: 'boolean',
            description: 'Show days that fall outside the current month',
        },
        fixedWeeks: {
            control: 'boolean',
            description: 'Display 6 weeks per month',
        },
        showWeekNumber: {
            control: 'boolean',
            description: 'Show week numbers',
        },
        disabled: {
            control: 'boolean',
            description: 'Disable the entire calendar',
        },
        weekStartsOn: {
            control: 'select',
            options: [0, 1, 2, 3, 4, 5, 6],
            labels: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            description: 'Day of the week to start the calendar',
        },
        dir: {
            control: 'select',
            options: ['ltr', 'rtl'],
            description: 'Text direction',
        },
        buttonVariant: {
            control: 'select',
            options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
            description: 'Button variant for navigation and day buttons',
        },
        onSelect: {
            action: 'onSelect',
            description: 'Callback when a date is selected',
        },
        onMonthChange: {
            action: 'onMonthChange',
            description: 'Callback when the month changes',
        },
        onDayClick: {
            action: 'onDayClick',
            description: 'Callback when a day is clicked',
        },
    },
};

export default meta;

type Story = StoryObj<typeof meta>;

// Interactive playground with all controls
export const Playground: Story = {
    render: (args) => {
        // Initialize state based on current mode
        const [date, setDate] = useState<Date | undefined>(() => 
            args.mode === 'single' ? new Date() : undefined
        );
        const [dateRange, setDateRange] = useState<DateRange | undefined>(() => 
            args.mode === 'range' ? {
                from: new Date(),
                to: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            } : undefined
        );
        const [multipleDates, setMultipleDates] = useState<Date[] | undefined>(() => 
            args.mode === 'multiple' ? [new Date()] : undefined
        );

        const handleSelect = (value: Date | Date[] | DateRange | undefined) => {
            // Call the args handler for Actions panel
            args.onSelect?.(value);

            if (args.mode === 'single') {
                setDate(value as Date | undefined);
            } else if (args.mode === 'range') {
                setDateRange(value as DateRange | undefined);
            } else if (args.mode === 'multiple') {
                setMultipleDates(value as Date[] | undefined);
            }
        };        const handleMonthChange = (month: Date) => {
            args.onMonthChange?.(month);
        };

        const handleDayClick = (day: Date, modifiers: Record<string, boolean>) => {
            args.onDayClick?.(day, modifiers);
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
                    <h3 className="text-lg font-semibold mb-2">Interactive Calendar Playground</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Use the controls below to experiment with different calendar configurations. Check the Actions
                        panel for event logs.
                    </p>
                </div>

                <Calendar
                    mode={args.mode}
                    captionLayout={args.captionLayout}
                    numberOfMonths={args.numberOfMonths}
                    showOutsideDays={args.showOutsideDays}
                    fixedWeeks={args.fixedWeeks}
                    showWeekNumber={args.showWeekNumber}
                    disabled={args.disabled}
                    weekStartsOn={args.weekStartsOn}
                    dir={args.dir}
                    buttonVariant={args.buttonVariant}
                    selected={getSelected()}
                    onSelect={handleSelect}
                    onMonthChange={handleMonthChange}
                    onDayClick={handleDayClick}
                    className="rounded-md border shadow-sm"
                />

                <div className="p-4 bg-muted rounded-lg space-y-2">
                    <p className="font-medium text-sm">Current Selection:</p>
                    <div className="text-sm text-muted-foreground">
                        {args.mode === 'single' && date && date instanceof Date && (
                            <p>Selected: <span className="font-medium">{date.toLocaleDateString()}</span></p>
                        )}
                        {args.mode === 'range' && dateRange && (
                            <div>
                                <p>From: <span
                                    className="font-medium">{dateRange.from instanceof Date ? dateRange.from.toLocaleDateString() : 'No date'}</span>
                                </p>
                                <p>To: <span
                                    className="font-medium">{dateRange.to instanceof Date ? dateRange.to.toLocaleDateString() : 'Select end date'}</span>
                                </p>
                            </div>
                        )}
                        {args.mode === 'multiple' && multipleDates && Array.isArray(multipleDates) && multipleDates.length > 0 && (
                            <p>
                                Selected dates ({multipleDates.length}): <span
                                className="font-medium">{multipleDates.filter(d => d instanceof Date).map(d => d.toLocaleDateString()).join(', ')}</span>
                            </p>
                        )}
                        {((args.mode === 'single' && (!date || !(date instanceof Date))) ||
                            (args.mode === 'range' && !dateRange) ||
                            (args.mode === 'multiple' && (!multipleDates || !Array.isArray(multipleDates) || multipleDates.length === 0))) && (
                            <p className="italic">No dates selected</p>
                        )}
                    </div>
                </div>

                <div className="text-xs text-muted-foreground">
                    <p className="font-medium mb-1">Current Configuration:</p>
                    <ul className="space-y-0.5">
                        <li>Mode: <span className="font-medium">{args.mode}</span></li>
                        <li>Caption Layout: <span className="font-medium">{args.captionLayout}</span></li>
                        <li>Number of Months: <span className="font-medium">{args.numberOfMonths}</span></li>
                        <li>Week Starts On: <span
                            className="font-medium">{['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][args.weekStartsOn || 0]}</span>
                        </li>
                        <li>Direction: <span className="font-medium">{args.dir?.toUpperCase()}</span></li>
                        <li>Show Outside Days: <span
                            className="font-medium">{args.showOutsideDays ? 'Yes' : 'No'}</span></li>
                        <li>Show Week Numbers: <span className="font-medium">{args.showWeekNumber ? 'Yes' : 'No'}</span>
                        </li>
                        <li>Fixed Weeks: <span className="font-medium">{args.fixedWeeks ? 'Yes' : 'No'}</span></li>
                    </ul>
                </div>
            </div>
        );
    },
};

export const Default: Story = {
    render: (args) => {
        // Initialize based on mode to prevent type mismatches
        const [date, setDate] = useState<Date | undefined>(() =>
            args.mode === 'single' ? new Date() : undefined
        );
        const [dateRange, setDateRange] = useState<DateRange | undefined>(() =>
            args.mode === 'range' ? {from: new Date(), to: undefined} : undefined
        );
        const [multipleDates, setMultipleDates] = useState<Date[] | undefined>(() =>
            args.mode === 'multiple' ? [] : undefined
        );

        const handleSelect = (value: Date | Date[] | DateRange | undefined) => {
            args.onSelect?.(value);

            if (args.mode === 'single') {
                setDate(value as Date | undefined);
            } else if (args.mode === 'range') {
                setDateRange(value as DateRange | undefined);
            } else if (args.mode === 'multiple') {
                setMultipleDates(value as Date[] | undefined);
            }
        };

        const handleMonthChange = (month: Date) => {
            args.onMonthChange?.(month);
        };

        const handleDayClick = (day: Date, modifiers: Record<string, boolean>) => {
            args.onDayClick?.(day, modifiers);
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
                    <h3 className="text-lg font-semibold mb-2">Default Calendar</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Basic calendar with dropdown navigation and single date selection.
                    </p>
                </div>
                <Calendar
                    mode={args.mode}
                    captionLayout={args.captionLayout}
                    numberOfMonths={args.numberOfMonths}
                    showOutsideDays={args.showOutsideDays}
                    fixedWeeks={args.fixedWeeks}
                    showWeekNumber={args.showWeekNumber}
                    disabled={args.disabled}
                    weekStartsOn={args.weekStartsOn}
                    dir={args.dir}
                    buttonVariant={args.buttonVariant}
                    selected={getSelected()}
                    onSelect={handleSelect}
                    onMonthChange={handleMonthChange}
                    onDayClick={handleDayClick}
                    className="rounded-md border shadow-sm"
                />
                {args.mode === 'single' && date && date instanceof Date && (
                    <p className="text-sm">
                        Selected: <span className="font-medium">{date.toLocaleDateString()}</span>
                    </p>
                )}
                {args.mode === 'range' && dateRange && (
                    <div className="text-sm space-y-1">
                        <p>From: <span
                            className="font-medium">{dateRange.from instanceof Date ? dateRange.from.toLocaleDateString() : 'No date'}</span>
                        </p>
                        <p>To: <span
                            className="font-medium">{dateRange.to instanceof Date ? dateRange.to.toLocaleDateString() : 'Select end date'}</span>
                        </p>
                    </div>
                )}
                {args.mode === 'multiple' && multipleDates && Array.isArray(multipleDates) && multipleDates.length > 0 && (
                    <p className="text-sm">
                        Selected ({multipleDates.length}): <span
                        className="font-medium">{multipleDates.filter(d => d instanceof Date).map(d => d.toLocaleDateString()).join(', ')}</span>
                    </p>
                )}
            </div>
        );
    },
};

export const SingleDateMode: Story = {
    args: {
        mode: 'single',
        showOutsideDays: true,
        fixedWeeks: true,
        showWeekNumber: true,
        disabled: false,
        weekStartsOn: 2
    },

    render: (args) => {
        const [date, setDate] = useState<Date | undefined>(new Date());

        const handleSelect = (selectedDate: Date | undefined) => {
            args.onSelect?.(selectedDate);
            setDate(selectedDate);
        };

        const handleMonthChange = (month: Date) => {
            args.onMonthChange?.(month);
        };

        const handleDayClick = (day: Date, modifiers: Record<string, boolean>) => {
            args.onDayClick?.(day, modifiers);
        };

        return (
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Single Date Selection</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Select a single date. Click on any date to select it.
                    </p>
                </div>
                <Calendar
                    mode={args.mode}
                    captionLayout={args.captionLayout}
                    numberOfMonths={args.numberOfMonths}
                    showOutsideDays={args.showOutsideDays}
                    fixedWeeks={args.fixedWeeks}
                    showWeekNumber={args.showWeekNumber}
                    disabled={args.disabled}
                    weekStartsOn={args.weekStartsOn}
                    dir={args.dir}
                    buttonVariant={args.buttonVariant}
                    selected={date}
                    onSelect={handleSelect}
                    onMonthChange={handleMonthChange}
                    onDayClick={handleDayClick}
                    className="rounded-lg border shadow-sm"
                />
                {date && date instanceof Date && (
                    <p className="text-sm">
                        Selected: <span className="font-medium">{date.toLocaleDateString()}</span>
                    </p>
                )}
            </div>
        );
    }
};

export const MultipleDatesMode: Story = {
    args: {
        mode: "range",
    },
    render: (args) => {
        const [dates, setDates] = useState<Date[] | undefined>([]);

        const handleSelect = (selectedDates: Date[] | undefined) => {
            args.onSelect?.(selectedDates);
            setDates(selectedDates);
        };

        const handleMonthChange = (month: Date) => {
            args.onMonthChange?.(month);
        };

        const handleDayClick = (day: Date, modifiers: Record<string, boolean>) => {
            args.onDayClick?.(day, modifiers);
        };

        return (
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Multiple Dates Selection</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Select multiple dates. Click on dates to add/remove them from selection.
                    </p>
                </div>
                <Calendar
                    mode={args.mode}
                    captionLayout={args.captionLayout}
                    numberOfMonths={args.numberOfMonths}
                    showOutsideDays={args.showOutsideDays}
                    fixedWeeks={args.fixedWeeks}
                    showWeekNumber={args.showWeekNumber}
                    disabled={args.disabled}
                    weekStartsOn={args.weekStartsOn}
                    dir={args.dir}
                    buttonVariant={args.buttonVariant}
                    selected={dates}
                    onSelect={handleSelect}
                    onMonthChange={handleMonthChange}
                    onDayClick={handleDayClick}
                    className="rounded-lg border shadow-sm"
                />
                {dates && Array.isArray(dates) && dates.length > 0 && (
                    <div className="text-sm">
                        <p className="font-medium mb-1">Selected dates ({dates.length}):</p>
                        <p className="text-muted-foreground">
                            {dates.filter(date => date instanceof Date).map(date => date.toLocaleDateString()).join(', ')}
                        </p>
                    </div>
                )}
            </div>
        );
    },
};

// Persian Calendar Component for the story
function PersianCalendar({
                             className,
                             classNames,
                             showOutsideDays = true,
                             captionLayout = "label",
                             buttonVariant = "ghost",
                             formatters,
                             components,
                             ...props
                         }: React.ComponentProps<typeof DayPicker> & {
    buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
    const defaultClassNames = getDefaultClassNames();

    return (
        <DayPicker
            showOutsideDays={showOutsideDays}
            className={cn(
                "bg-background group/calendar p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
                String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
                String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
                className
            )}
            captionLayout={captionLayout}
            formatters={{
                formatMonthDropdown: (date) =>
                    date.toLocaleString("default", {month: "short"}),
                ...formatters,
            }}
            classNames={{
                root: cn("w-fit", defaultClassNames.root),
                months: cn(
                    "flex gap-4 flex-col md:flex-row relative",
                    defaultClassNames.months
                ),
                month: cn("flex flex-col w-full gap-4", defaultClassNames.month),
                nav: cn(
                    "flex items-center gap-1 w-full absolute top-0 inset-x-0 justify-between",
                    defaultClassNames.nav
                ),
                button_previous: cn(
                    buttonVariants({variant: buttonVariant}),
                    "size-(--cell-size) aria-disabled:opacity-50 p-0 select-none",
                    defaultClassNames.button_previous
                ),
                button_next: cn(
                    buttonVariants({variant: buttonVariant}),
                    "size-(--cell-size) aria-disabled:opacity-50 p-0 select-none",
                    defaultClassNames.button_next
                ),
                month_caption: cn(
                    "flex items-center justify-center h-(--cell-size) w-full px-(--cell-size)",
                    defaultClassNames.month_caption
                ),
                dropdowns: cn(
                    "w-full flex items-center text-sm font-medium justify-center h-(--cell-size) gap-1.5",
                    defaultClassNames.dropdowns
                ),
                dropdown_root: cn(
                    "relative has-focus:border-ring border border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] rounded-md",
                    defaultClassNames.dropdown_root
                ),
                dropdown: cn("absolute inset-0 opacity-0", defaultClassNames.dropdown),
                caption_label: cn(
                    "select-none font-medium",
                    captionLayout === "label"
                        ? "text-sm"
                        : "rounded-md pl-2 pr-1 flex items-center gap-1 text-sm size-8 [&>svg]:text-muted-foreground [&>svg]:size-3.5",
                    defaultClassNames.caption_label
                ),
                table: "w-full border-collapse",
                weekdays: cn("flex", defaultClassNames.weekdays),
                weekday: cn(
                    "text-muted-foreground rounded-md flex-1 font-normal text-[0.8rem] select-none",
                    defaultClassNames.weekday
                ),
                week: cn("flex w-full mt-2", defaultClassNames.week),
                week_number_header: cn(
                    "select-none w-(--cell-size)",
                    defaultClassNames.week_number_header
                ),
                week_number: cn(
                    "text-[0.8rem] select-none text-muted-foreground",
                    defaultClassNames.week_number
                ),
                day: cn(
                    "relative w-full h-full p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md group/day aspect-square select-none",
                    defaultClassNames.day
                ),
                range_start: cn(
                    "rounded-l-md bg-accent",
                    defaultClassNames.range_start
                ),
                range_middle: cn("rounded-none", defaultClassNames.range_middle),
                range_end: cn("rounded-r-md bg-accent", defaultClassNames.range_end),
                today: cn(
                    "bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none",
                    defaultClassNames.today
                ),
                outside: cn(
                    "text-muted-foreground aria-selected:text-muted-foreground",
                    defaultClassNames.outside
                ),
                disabled: cn(
                    "text-muted-foreground opacity-50",
                    defaultClassNames.disabled
                ),
                hidden: cn("invisible", defaultClassNames.hidden),
                ...classNames,
            }}
            components={{
                Root: ({className, rootRef, ...props}) => {
                    return (
                        <div
                            data-slot="calendar"
                            ref={rootRef}
                            className={cn(className)}
                            {...props}
                        />
                    )
                },
                Chevron: ({className, orientation, ...props}) => {
                    if (orientation === "left") {
                        return (
                            <ChevronLeftIcon className={cn("size-4", className)} {...props} />
                        )
                    }

                    if (orientation === "right") {
                        return (
                            <ChevronRightIcon
                                className={cn("size-4", className)}
                                {...props}
                            />
                        )
                    }

                    return (
                        <ChevronDownIcon className={cn("size-4", className)} {...props} />
                    )
                },
                DayButton: PersianCalendarDayButton,
                WeekNumber: ({children, ...props}) => {
                    return (
                        <td {...props}>
                            <div className="flex size-(--cell-size) items-center justify-center text-center">
                                {children}
                            </div>
                        </td>
                    )
                },
                ...components,
            }}
            {...props}
        />
    )
}

function PersianCalendarDayButton({
                                      className,
                                      day,
                                      modifiers,
                                      ...props
                                  }: React.ComponentProps<typeof DayButton>) {
    const defaultClassNames = getDefaultClassNames();

    const ref = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (modifiers.focused) ref.current?.focus();
    }, [modifiers.focused]);

    return (
        <Button
            ref={ref}
            variant="ghost"
            size="icon"
            data-day={day.date.toLocaleDateString()}
            data-selected-single={
                modifiers.selected &&
                !modifiers.range_start &&
                !modifiers.range_end &&
                !modifiers.range_middle
            }
            data-range-start={modifiers.range_start}
            data-range-end={modifiers.range_end}
            data-range-middle={modifiers.range_middle}
            className={cn(
                "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 dark:hover:text-accent-foreground flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md [&>span]:text-xs [&>span]:opacity-70",
                defaultClassNames.day,
                className
            )}
            {...props}
        />
    )
}

export const CalendarHijri: Story = {
    args: {
        dir: "ltr",
        captionLayout: "dropdown",
        mode: "range"
    },

    parameters: {
        controls: {hideNoControlsWarning: true}
    },

    render: () => {
        const [date, setDate] = React.useState<Date | undefined>(
            new Date(2025, 5, 12)
        );

        return (
            <div dir="ltr">
                <PersianCalendar
                    mode="single"
                    defaultMonth={date}
                    selected={date}
                    onSelect={setDate}
                    dir="ltr"
                    className="rounded-lg border shadow-sm"
                />
            </div>
        );
    }
};

export const DateRangeMode: StoryObj = {
    args: {
        disabled: false,
        mode: "range",
        captionLayout: "dropdown-months",
    },

    parameters: {
        controls: { hideNoControlsWarning: true },
    },

    render: () => {
        const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
            from: new Date(2025, 5, 12),
            to: new Date(2025, 6, 15),
        })

        return (
            <Calendar
                mode="range"
                defaultMonth={dateRange?.from}
                selected={dateRange}
                onSelect={setDateRange}
                numberOfMonths={2}
                className="rounded-lg border shadow-sm"
            />
        )
    },
}

export const CaptionLayoutVariations: Story = {
    args: {
        showOutsideDays: true,
        fixedWeeks: true,
        showWeekNumber: true,
        disabled: false,
        captionLayout: "label",
        weekStartsOn: 4,
        mode: "single"
    },

    render: (args) => {
        const [dropdown, setDropdown] =
            useState<React.ComponentProps<typeof Calendar>["captionLayout"]>(
                "dropdown"
            )
        const [date, setDate] = useState<Date | undefined>(
            new Date(2025, 5, 12)
        )
        return (
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Caption Layout Options</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Different ways to display the month/year navigation in the calendar header.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <Label htmlFor="dropdown" className="font-medium">
                        Caption Layout Style:
                    </Label>
                    <Select
                        value={dropdown}
                        onValueChange={(value) =>
                            setDropdown(
                                value as React.ComponentProps<typeof Calendar>["captionLayout"]
                            )
                        }
                    >
                        <SelectTrigger
                            id="dropdown"
                            className="bg-background size-48"
                        >
                            <SelectValue placeholder="Select layout"/>
                        </SelectTrigger>
                        <SelectContent align="center">
                            <SelectItem value="label">Static Label</SelectItem>
                            <SelectItem value="dropdown">Month and Year Dropdowns</SelectItem>
                            <SelectItem value="dropdown-months">Month Dropdown Only</SelectItem>
                            <SelectItem value="dropdown-years">Year Dropdown Only</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <Calendar
                    mode={args.mode}
                    numberOfMonths={args.numberOfMonths}
                    showOutsideDays={args.showOutsideDays}
                    fixedWeeks={args.fixedWeeks}
                    showWeekNumber={args.showWeekNumber}
                    disabled={args.disabled}
                    weekStartsOn={args.weekStartsOn}
                    dir={args.dir}
                    buttonVariant={args.buttonVariant}
                    defaultMonth={date}
                    selected={date}
                    onSelect={(value: Date | undefined) => {
                        args.onSelect?.(value);
                        setDate(value);
                    }}
                    onMonthChange={args.onMonthChange}
                    onDayClick={args.onDayClick}
                    captionLayout={dropdown}
                    className="rounded-lg border shadow-sm"
                />
            </div>
        );
    }
};

export const CalendarFeatures: Story = {
    render: (args) => {
        const [date, setDate] = useState<Date | undefined>(new Date());
        const [showOutsideDays, setShowOutsideDays] = useState(args.showOutsideDays);
        const [showWeekNumber, setShowWeekNumber] = useState(args.showWeekNumber);
        const [fixedWeeks, setFixedWeeks] = useState(args.fixedWeeks);
        const [weekStartsOn, setWeekStartsOn] = useState<0 | 1 | 2 | 3 | 4 | 5 | 6>(args.weekStartsOn);
        const [numberOfMonths, setNumberOfMonths] = useState(args.numberOfMonths);

        const handleSelect = (selectedDate: Date | undefined) => {
            args.onSelect?.(selectedDate);
            setDate(selectedDate);
        };

        const handleMonthChange = (month: Date) => {
            args.onMonthChange?.(month);
        };

        const handleDayClick = (day: Date, modifiers: Record<string, boolean>) => {
            args.onDayClick?.(day, modifiers);
        };

        return (
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Calendar Features</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Customize various calendar display options and behaviors.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="showOutsideDays"
                                checked={showOutsideDays}
                                onChange={(e) => setShowOutsideDays(e.target.checked)}
                                className="rounded"
                            />
                            <Label htmlFor="showOutsideDays">Show outside days</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="showWeekNumber"
                                checked={showWeekNumber}
                                onChange={(e) => setShowWeekNumber(e.target.checked)}
                                className="rounded"
                            />
                            <Label htmlFor="showWeekNumber">Show week numbers</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="fixedWeeks"
                                checked={fixedWeeks}
                                onChange={(e) => setFixedWeeks(e.target.checked)}
                                className="rounded"
                            />
                            <Label htmlFor="fixedWeeks">Fixed weeks (6 weeks)</Label>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="weekStart">Week starts on:</Label>
                            <Select value={weekStartsOn.toString()}
                                    onValueChange={(value) => setWeekStartsOn(parseInt(value) as 0 | 1 | 2 | 3 | 4 | 5 | 6)}>
                                <SelectTrigger id="weekStart" className="w-full" aria-label="Select day week starts on">
                                    <SelectValue/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="0">Sunday</SelectItem>
                                    <SelectItem value="1">Monday</SelectItem>
                                    <SelectItem value="2">Tuesday</SelectItem>
                                    <SelectItem value="3">Wednesday</SelectItem>
                                    <SelectItem value="4">Thursday</SelectItem>
                                    <SelectItem value="5">Friday</SelectItem>
                                    <SelectItem value="6">Saturday</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="numberOfMonths">Number of months:</Label>
                            <Select value={numberOfMonths.toString()}
                                    onValueChange={(value) => setNumberOfMonths(parseInt(value))}>
                                <SelectTrigger id="numberOfMonths" className="w-full" aria-label="Select number of months to display">
                                    <SelectValue/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">1 Month</SelectItem>
                                    <SelectItem value="2">2 Months</SelectItem>
                                    <SelectItem value="3">3 Months</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                <Calendar
                    mode={args.mode}
                    captionLayout={args.captionLayout}
                    disabled={args.disabled}
                    dir={args.dir}
                    buttonVariant={args.buttonVariant}
                    selected={date}
                    onSelect={handleSelect}
                    onMonthChange={handleMonthChange}
                    onDayClick={handleDayClick}
                    showOutsideDays={showOutsideDays}
                    showWeekNumber={showWeekNumber}
                    fixedWeeks={fixedWeeks}
                    weekStartsOn={weekStartsOn}
                    numberOfMonths={numberOfMonths}
                    className="rounded-lg border shadow-sm"
                />
            </div>
        );
    },
};

export const MonthAndYearSelector: Story = {
    args: {
        disabled: false
    },

    render: (args) => {
        const [dropdown, setDropdown] =
            useState<React.ComponentProps<typeof Calendar>["captionLayout"]>(
                "dropdown"
            );
        const [date, setDate] = useState<Date | undefined>(
            new Date(2025, 5, 12)
        );

        return (
            <div className="flex flex-col gap-4">
                <Calendar
                    mode={args.mode}
                    numberOfMonths={args.numberOfMonths}
                    showOutsideDays={args.showOutsideDays}
                    fixedWeeks={args.fixedWeeks}
                    showWeekNumber={args.showWeekNumber}
                    disabled={args.disabled}
                    weekStartsOn={args.weekStartsOn}
                    dir={args.dir}
                    buttonVariant={args.buttonVariant}
                    defaultMonth={date}
                    selected={date}
                    onSelect={(value: Date | undefined) => {
                        args.onSelect?.(value);
                        setDate(value);
                    }}
                    onMonthChange={args.onMonthChange}
                    onDayClick={args.onDayClick}
                    captionLayout={dropdown}
                    className="rounded-lg border shadow-sm"
                />
                <div className="flex flex-col gap-3">
                    <Label htmlFor="dropdown" className="px-1">
                        Dropdown
                    </Label>
                    <Select
                        value={dropdown}
                        onValueChange={(value) =>
                            setDropdown(
                                value as React.ComponentProps<typeof Calendar>["captionLayout"]
                            )
                        }
                    >
                        <SelectTrigger
                            id="dropdown"
                            className="bg-background w-full"
                        >
                            <SelectValue placeholder="Dropdown"/>
                        </SelectTrigger>
                        <SelectContent align="center">
                            <SelectItem value="dropdown">Month and Year</SelectItem>
                            <SelectItem value="dropdown-months">Month Only</SelectItem>
                            <SelectItem value="dropdown-years">Year Only</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        );
    }
};

export const DateOfBirthPicker: Story = {
    args: {
        buttonVariant: "destructive",
        dir: "rtl"
    },

    render: (args) => {
        const [open, setOpen] = useState(false)
        const [date, setDate] = useState<Date | undefined>(undefined)

        return (
            <div className="flex flex-col gap-3">
                <Label htmlFor="date" className="px-1">
                    Date of birth
                </Label>
                <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            id="date"
                        >
                            {date && date instanceof Date ? date.toLocaleDateString() : "Select date"}
                            <ChevronDownIcon/>
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                        <Calendar
                            mode={args.mode}
                            numberOfMonths={args.numberOfMonths}
                            showOutsideDays={args.showOutsideDays}
                            fixedWeeks={args.fixedWeeks}
                            showWeekNumber={args.showWeekNumber}
                            disabled={args.disabled}
                            weekStartsOn={args.weekStartsOn}
                            dir={args.dir}
                            buttonVariant={args.buttonVariant}
                            selected={date}
                            captionLayout={args.captionLayout}
                            onSelect={(value: Date | undefined) => {
                                args.onSelect?.(value);
                                setDate(value);
                                setOpen(false);
                            }}
                            onMonthChange={args.onMonthChange}
                            onDayClick={args.onDayClick}
                        />
                    </PopoverContent>
                </Popover>
            </div>
        );
    }
};

export const DateAndTimePicker: Story = {
    parameters: {
        controls: {hideNoControlsWarning: true}
    },
    render: () => {
        const [open, setOpen] = useState(false)
        const [date, setDate] = useState<Date | undefined>(undefined)

        return (
            <div className="flex gap-4">
                <div className="flex flex-col gap-3">
                    <Label htmlFor="date-picker" className="px-1">
                        Date
                    </Label>
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                id="date-picker"

                            >
                                {date && date instanceof Date ? date.toLocaleDateString() : "Select date"}
                                <ChevronDownIcon/>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={date}
                                captionLayout="dropdown"
                                onSelect={(date) => {
                                    setDate(date)
                                    setOpen(false)
                                }}
                            />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="flex flex-col gap-3">
                    <Label htmlFor="time-picker" className="px-1">
                        Time
                    </Label>
                    <Input
                        type="time"
                        id="time-picker"
                        step="1"
                        defaultValue="10:30:00"
                        className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                    />
                </div>
            </div>
        );
    },
};

function formatDate(date: Date | undefined) {
    if (!date || !(date instanceof Date)) {
        return ""
    }
    return date.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    })
}

export const NaturalLanguagePicker: Story = {
    render: (args) => {
        const [open, setOpen] = useState(false)
        const [value, setValue] = useState("In 2 days")
        const [date, setDate] = useState<Date | undefined>(
            parseDate(value) || undefined
        )
        const [month, setMonth] = useState<Date | undefined>(date)

        return (
            <div className="flex flex-col gap-3">
                <Label htmlFor="date" className="px-1">
                    Schedule Date
                </Label>
                <div className="relative flex gap-2">
                    <Input
                        id="date"
                        value={value}
                        placeholder="Tomorrow or next week"
                        className="bg-background pr-10"
                        onChange={(e) => {
                            setValue(e.target.value)
                            const date = parseDate(e.target.value)
                            if (date) {
                                setDate(date)
                                setMonth(date)
                            }
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "ArrowDown") {
                                e.preventDefault()
                                setOpen(true)
                            }
                        }}
                    />
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                id="date-picker"
                                variant="ghost"
                                className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
                            >
                                <CalendarIcon className="size-3.5"/>
                                <span className="sr-only">Select date</span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto overflow-hidden p-0" align="end">
                            <Calendar
                                mode={args.mode}
                                numberOfMonths={args.numberOfMonths}
                                showOutsideDays={args.showOutsideDays}
                                fixedWeeks={args.fixedWeeks}
                                showWeekNumber={args.showWeekNumber}
                                disabled={args.disabled}
                                weekStartsOn={args.weekStartsOn}
                                dir={args.dir}
                                buttonVariant={args.buttonVariant}
                                selected={date}
                                captionLayout={args.captionLayout}
                                month={month}
                                onMonthChange={setMonth}
                                onSelect={(value: Date | undefined) => {
                                    args.onSelect?.(value);
                                    setDate(value);
                                    setValue(formatDate(value));
                                    setOpen(false);
                                }}
                                onDayClick={args.onDayClick}
                            />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="text-muted-foreground px-1 text-sm">
                    Your post will be published on{" "}
                    <span className="font-medium">{formatDate(date)}</span>.
                </div>
            </div>
        );
    },
};

export const DisabledDatesExample: Story = {
    render: (args) => {
        const [date, setDate] = useState<Date | undefined>();

        const handleSelect = (selectedDate: Date | undefined) => {
            args.onSelect?.(selectedDate);
            setDate(selectedDate);
        };

        const handleMonthChange = (month: Date) => {
            args.onMonthChange?.(month);
        };

        const handleDayClick = (day: Date, modifiers: Record<string, boolean>) => {
            args.onDayClick?.(day, modifiers);
        };

        const isDisabled = (date: Date) => {
            // Disable weekends
            if (date.getDay() === 0 || date.getDay() === 6) return true;

            // Disable holidays
            const holidays = [
                new Date(2025, 11, 25).toDateString(), // Christmas
                new Date(2025, 0, 1).toDateString(),   // New Year
            ];

            return holidays.includes(date.toDateString());
        };

        return (
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Disabled Dates</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Disable specific dates, weekends, or holidays to prevent selection.
                    </p>
                </div>

                <Calendar
                    mode={args.mode}
                    captionLayout={args.captionLayout}
                    numberOfMonths={args.numberOfMonths}
                    showOutsideDays={args.showOutsideDays}
                    fixedWeeks={args.fixedWeeks}
                    showWeekNumber={args.showWeekNumber}
                    weekStartsOn={args.weekStartsOn}
                    dir={args.dir}
                    buttonVariant={args.buttonVariant}
                    selected={date}
                    onSelect={handleSelect}
                    onMonthChange={handleMonthChange}
                    onDayClick={handleDayClick}
                    disabled={isDisabled}
                    className="rounded-lg border shadow-sm"
                />

                <div className="text-sm space-y-1">
                    <p className="font-medium">Business rules:</p>
                    <ul className="text-muted-foreground text-xs list-disc list-inside space-y-0.5">
                        <li>Weekends are disabled</li>
                        <li>Holidays (Christmas, New Year) are disabled</li>
                        <li>Only business days are selectable</li>
                    </ul>
                </div>

                {date && date instanceof Date && (
                    <p className="text-sm">
                        Selected: <span className="font-medium">{date.toLocaleDateString()}</span>
                    </p>
                )}
            </div>
        );
    },
};

export const RTLSupport: Story = {
    args: {
        fixedWeeks: false,
        showOutsideDays: false,
        buttonVariant: "outline",
        dir: 'ltr'
    },

    render: (args) => {
        const [date, setDate] = useState<Date | undefined>(new Date());
        const [isRTL, setIsRTL] = useState(args.dir === 'rtl');

        const handleSelect = (selectedDate: Date | undefined) => {
            args.onSelect?.(selectedDate);
            setDate(selectedDate);
        };

        const handleMonthChange = (month: Date) => {
            args.onMonthChange?.(month);
        };

        const handleDayClick = (day: Date, modifiers: Record<string, boolean>) => {
            args.onDayClick?.(day, modifiers);
        };

        return (
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold mb-2">RTL Support</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Calendar with right-to-left text direction support.
                    </p>
                </div>

                <div className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        id="rtl-toggle"
                        checked={isRTL}
                        onChange={(e) => setIsRTL(e.target.checked)}
                        className="rounded"
                    />
                    <Label htmlFor="rtl-toggle">Enable RTL (Right-to-Left)</Label>
                </div>

                <div dir={isRTL ? 'rtl' : 'ltr'}>
                    <Calendar
                        mode={args.mode}
                        captionLayout={args.captionLayout}
                        numberOfMonths={args.numberOfMonths}
                        showOutsideDays={args.showOutsideDays}
                        fixedWeeks={args.fixedWeeks}
                        showWeekNumber={args.showWeekNumber}
                        disabled={args.disabled}
                        weekStartsOn={args.weekStartsOn}
                        buttonVariant={args.buttonVariant}
                        selected={date}
                        onSelect={handleSelect}
                        onMonthChange={handleMonthChange}
                        onDayClick={handleDayClick}
                        dir={args.dir}
                        className="rounded-lg border shadow-sm"
                    />
                </div>

                {date && date instanceof Date && (
                    <p className="text-sm" dir={isRTL ? 'rtl' : 'ltr'}>
                        {isRTL ? '???????' : 'Selected'}: <span
                        className="font-medium">{date.toLocaleDateString()}</span>
                    </p>
                )}
            </div>
        );
    },
};

const FormSchema = z.object({
    dob: z.date({
        message: "A date of birth is required.",
    }),
});

export const CalendarForm: Story = {
    parameters: {
        controls: {hideNoControlsWarning: true}
    },
    render: () => {
        const form = useForm<z.infer<typeof FormSchema>>({
            resolver: zodResolver(FormSchema),
        });

        function onSubmit(data: z.infer<typeof FormSchema>) {
            // Use console.log instead of toast for Storybook (development only)
            if (process.env.NODE_ENV === 'development' || process.env.STORYBOOK) {
                // eslint-disable-next-line no-console
                console.log("Form submitted:", data);
            }
            alert(`Form submitted with date: ${format(data.dob, "PPP")}`);
        }

        return (
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Calendar Form Integration</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Calendar component integrated with React Hook Form and Zod validation.
                    </p>
                </div>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="dob"
                            render={({field}) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Date of birth</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant="outline"
                                                    className={cn(
                                                        "w-[240px] pl-3 text-left font-normal",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value ? (
                                                        format(field.value, "PPP")
                                                    ) : (
                                                        <span>Pick a date</span>
                                                    )}
                                                    <CalendarIcon className="ml-auto size-4 opacity-50"/>
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) =>
                                                    date > new Date() || date < new Date("1900-01-01")
                                                }
                                                captionLayout="dropdown"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <FormDescription>
                                        Your date of birth is used to calculate your age.
                                    </FormDescription>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                        <Button type="submit">Submit</Button>
                    </form>
                </Form>
            </div>
        );
    },
};
