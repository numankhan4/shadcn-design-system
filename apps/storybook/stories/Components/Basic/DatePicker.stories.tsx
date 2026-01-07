import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ChevronDown, Clock } from "@c4/shad-icons";
import { cn } from "@c4/reactui/lib/utils";
import { Button } from "@c4/reactui/components/ui/Button";
import { Calendar } from "@c4/reactui/components/ui/calendar";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@c4/reactui/components/ui/popover";
import { Input } from "@c4/reactui/components/ui/Input";
import { Label } from "@c4/reactui/components/ui/label";

const meta = {
	title: "Components/Basic/DatePicker",
	component: Calendar,
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component: "A date picker component built using Popover and Calendar components. Supports single dates, ranges, presets, and various input patterns."
			}
		}
	},
	tags: ["autodocs"],
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ===== 1. Basic Date Picker =====
export const Basic: Story = {
	render: () => {
		const [date, setDate] = React.useState<Date>();

		return (
			<Popover>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						data-empty={!date}
						className={cn(
							"w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
							date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
						)}
					>
						<CalendarIcon className="text-muted-foreground size-4"/>
						{date ? format(date, "PPP") : <span>Pick a date</span>}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0">
					<Calendar
						mode="single"
						selected={date}
						onSelect={setDate}
					/>
				</PopoverContent>
			</Popover>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Basic date picker with popover trigger button showing selected date or placeholder."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "@c4/shad-icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DatePickerDemo() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date}
          className={cn(
            "w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
            date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
          )}
        >
          <CalendarIcon className="text-muted-foreground size-4"/>
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
        />
      </PopoverContent>
    </Popover>
  )
}`
			}
		}
	}
};

// ===== 2. Date Picker with Icon =====
export const WithIcon: Story = {
	render: () => {
		const [date, setDate] = React.useState<Date>();

		return (
			<Popover>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						data-empty={!date}
						className={cn(
							"w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
							date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
						)}
					>
						<CalendarIcon className="text-muted-foreground size-4"/>
						{date ? format(date, "PPP") : <span>Pick a date</span>}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0">
					<Calendar
						mode="single"
						selected={date}
						onSelect={setDate}
					/>
				</PopoverContent>
			</Popover>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Date picker with calendar icon displayed before the text."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "@c4/shad-icons"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DatePickerWithIcon() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date}
          className={cn(
            "w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
            date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
          )}
        >
          <CalendarIcon className="text-muted-foreground size-4" />
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
        />
      </PopoverContent>
    </Popover>
  )
}`
			}
		}
	}
};

// ===== 3. Date of Birth Picker =====
export const DateOfBirth: Story = {
	render: () => {
		const [open, setOpen] = React.useState(false);
		const [date, setDate] = React.useState<Date | undefined>(undefined);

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
							data-empty={!date}
							className={cn(
								"w-full sm:w-48 justify-between font-normal hover:!bg-accent-alt",
								date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
							)}
						>
							{date ? date.toLocaleDateString() : "Select date"}
							<ChevronDown className="text-muted-foreground"/>
						</Button>
					</PopoverTrigger>
					<PopoverContent className="w-auto overflow-hidden p-0" align="start">
						<Calendar
							mode="single"
							selected={date}
							captionLayout="dropdown"
							onSelect={(date) => {
								setDate(date);
								setOpen(false);
							}}
						/>
					</PopoverContent>
				</Popover>
			</div>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Date picker with dropdown layout for easier year/month selection, useful for date of birth inputs."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { ChevronDown } from "@c4/shad-icons"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DateOfBirthPicker() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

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
            data-empty={!date}
            className={cn(
              "w-full sm:w-48 justify-between font-normal hover:!bg-accent-alt",
              date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
            )}
          >
            {date ? date.toLocaleDateString() : "Select date"}
            <ChevronDown className="text-muted-foreground" />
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
  )
}`
			}
		}
	}
};

// ===== 4. Picker with Input =====
export const PickerWithInput: Story = {
	render: () => {
		function formatDate(date: Date | undefined) {
			if (!date) return "";
			return date.toLocaleDateString("en-US", {
				day: "2-digit",
				month: "long",
				year: "numeric",
			});
		}

		function isValidDate(date: Date | undefined) {
			if (!date) return false;
			return !isNaN(date.getTime());
		}

		const [open, setOpen] = React.useState(false);
		const [date, setDate] = React.useState<Date | undefined>(new Date("2025-06-01"));
		const [month, setMonth] = React.useState<Date | undefined>(date);
		const [value, setValue] = React.useState(formatDate(date));

		return (
			<div className="flex flex-col gap-3">
				<Label htmlFor="date" className="px-1">
					Subscription Date
				</Label>
				<div className="relative flex gap-2">
					<Input
						id="date"
						value={value}
						placeholder="June 01, 2025"
						className="bg-background pr-10"
						onChange={(e) => {
							const newDate = new Date(e.target.value);
							setValue(e.target.value);
							if (isValidDate(newDate)) {
								setDate(newDate);
								setMonth(newDate);
							}
						}}
						onKeyDown={(e) => {
							if (e.key === "ArrowDown") {
								e.preventDefault();
								setOpen(true);
							}
						}}
					/>
					<Popover open={open} onOpenChange={setOpen}>
						<PopoverTrigger asChild>
							<Button
								id="date-picker"
								variant="ghost"
								className="absolute top-1/2 right-2 size-6 -translate-y-1/2 hover:!bg-accent-alt hover:text-foreground"
							>
								<CalendarIcon className="size-4 hover:text-muted-foreground.5 hover:!text-muted-foreground" />
								<span className="sr-only">Select date</span>
							</Button>
						</PopoverTrigger>
						<PopoverContent
							className="w-auto overflow-hidden p-0"
							align="end"
							alignOffset={-8}
							sideOffset={10}
						>
							<Calendar
								mode="single"
								selected={date}
								captionLayout="dropdown"
								month={month}
								onMonthChange={setMonth}
								onSelect={(date) => {
									setDate(date);
									setValue(formatDate(date));
									setOpen(false);
								}}
							/>
						</PopoverContent>
					</Popover>
				</div>
			</div>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Date picker integrated within an input field with calendar icon button."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { CalendarIcon } from "@c4/shad-icons"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

function formatDate(date: Date | undefined) {
  if (!date) return ""
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

function isValidDate(date: Date | undefined) {
  if (!date) return false
  return !isNaN(date.getTime())
}

export function PickerWithInput() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(new Date("2025-06-01"))
  const [month, setMonth] = React.useState<Date | undefined>(date)
  const [value, setValue] = React.useState(formatDate(date))

  return (
    <div className="flex flex-col gap-3">
      <Label htmlFor="date" className="px-1">
        Subscription Date
      </Label>
      <div className="relative flex gap-2">
        <Input
          id="date"
          value={value}
          placeholder="June 01, 2025"
          className="bg-background pr-10"
          onChange={(e) => {
            const newDate = new Date(e.target.value)
            setValue(e.target.value)
            if (isValidDate(newDate)) {
              setDate(newDate)
              setMonth(newDate)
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
              <CalendarIcon className="size-4 hover:text-muted-foreground.5 hover:!text-muted-foreground" />
              <span className="sr-only">Select date</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto overflow-hidden p-0"
            align="end"
            alignOffset={-8}
            sideOffset={10}
          >
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date)
                setValue(formatDate(date))
                setOpen(false)
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}`
			}
		}
	}
};

// ===== 5. Date and Time Picker =====
export const DateAndTime: Story = {
	render: () => {
		const [open, setOpen] = React.useState(false);
		const [date, setDate] = React.useState<Date | undefined>(undefined);

		return (
			<div className="flex flex-col sm:flex-row gap-4">
				<div className="flex flex-col gap-3">
					<Label htmlFor="date-picker" className="px-1">
						Date
					</Label>
					<Popover open={open} onOpenChange={setOpen}>
						<PopoverTrigger asChild>
							<Button
								variant="outline"
								id="date-picker"
								className="w-full sm:w-48 justify-between font-normal hover:!bg-accent-alt hover:text-foreground"
							>
								{date ? date.toLocaleDateString() : "Select date"}
								<ChevronDown className="hover:!text-muted-foreground"/>
							</Button>
						</PopoverTrigger>
						<PopoverContent className="w-auto overflow-hidden p-0" align="start">
							<Calendar
								mode="single"
								selected={date}
								captionLayout="dropdown"
								onSelect={(date) => {
									setDate(date);
									setOpen(false);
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
	parameters: {
		docs: {
			description: {
				story: "Combined date and time picker with separate inputs for date and time selection."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { ChevronDown } from "@c4/shad-icons"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DateAndTimePicker() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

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
              data-empty={!date}
              className={cn(
                "w-full sm:w-48 justify-between font-normal hover:!bg-accent-alt",
                date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
              )}
            >
              {date ? date.toLocaleDateString() : "Select date"}
              <ChevronDown className="text-muted-foreground size-4" />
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
  )
}`
			}
		}
	}
};

// ===== 6. Date Picker within Input =====
export const WithinInput: Story = {
	render: () => {
		const [date, setDate] = React.useState<Date>(new Date());
		const [open, setOpen] = React.useState(false);

		return (
			<div className="relative w-full sm:w-[280px]">
				<Input
					value={date ? format(date, "PPP") : ""}
					readOnly
					className="pr-10"
					aria-label="Pick a date"
					placeholder="Pick a date"
				/>
				<Popover open={open} onOpenChange={setOpen}>
					<PopoverTrigger asChild>
						<Button
							variant="ghost"
							className="absolute top-1/2 right-2 size-6 -translate-y-1/2 p-0 hover:!bg-accent-alt hover:text-foreground"
						>
							<CalendarIcon className="size-4 hover:text-muted-foreground" />
							<span className="sr-only">Pick a date</span>
						</Button>
					</PopoverTrigger>
					<PopoverContent className="w-auto p-0" align="end">
						<Calendar
							mode="single"
							selected={date}
							onSelect={(newDate) => {
								if (newDate) {
									setDate(newDate);
									setOpen(false);
								}
							}}
						/>
					</PopoverContent>
				</Popover>
			</div>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Date picker embedded within an input field, calendar icon positioned at the end."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "@c4/shad-icons"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DatePickerWithinInput() {
  const [date, setDate] = React.useState<Date>(new Date())
  const [open, setOpen] = React.useState(false)

  return (
    <div className="relative w-full sm:w-[280px]">
      <Input
        value={date ? format(date, "PPP") : ""}
        readOnly
        className="pr-10"
      />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            className="absolute top-1/2 right-2 size-6 -translate-y-1/2 p-0 hover:!bg-accent-alt hover:text-foreground"
          >
            <CalendarIcon className="size-4 text-muted-foreground" />
            <span className="sr-only">Pick a date</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(newDate) => {
              if (newDate) {
                setDate(newDate)
                setOpen(false)
              }
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}`
			}
		}
	}
};

// ===== 7. Range Date Picker =====
export const RangePicker: Story = {
	render: () => {
		const [date, setDate] = React.useState<{ from: Date | undefined; to: Date | undefined }>({
			from: undefined,
			to: undefined,
		});

		return (
			<Popover>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						data-empty={!date.from}
						className={cn(
							"w-full sm:w-[300px] justify-start text-left font-normal hover:!bg-accent-alt",
							date.from ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
						)}
					>
						<CalendarIcon className="text-muted-foreground size-4"/>
						{date.from ? (
							date.to ? (
								<>
									{format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
								</>
							) : (
								format(date.from, "LLL dd, y")
							)
						) : (
							<span>Pick a date range</span>
						)}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0" align="start">
					<Calendar
						mode="range"
						selected={date}
						onSelect={(range) => {
							if (range) {
								setDate(range as { from: Date | undefined; to: Date | undefined });
							}
						}}
						numberOfMonths={2}
					/>
				</PopoverContent>
			</Popover>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Date range picker allowing selection of start and end dates with two-month view."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "@c4/shad-icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DateRangePicker() {
  const [date, setDate] = React.useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  })

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date.from}
          className={cn(
            "w-full sm:w-[300px] justify-start text-left font-normal hover:!bg-accent-alt",
            date.from ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
          )}
        >
          <CalendarIcon className="text-muted-foreground size-4"/>
          {date.from ? (
            date.to ? (
              <>
                {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
              </>
            ) : (
              format(date.from, "LLL dd, y")
            )
          ) : (
            <span>Pick a date range</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={date}
          onSelect={(range) => {
            if (range) {
              setDate(range as { from: Date | undefined; to: Date | undefined })
            }
          }}
          numberOfMonths={2}
        />
      </PopoverContent>
    </Popover>
  )
}`
			}
		}
	}
};

// ===== 8. Range with Presets =====
// export const RangeWithPresets: Story = {
// 	render: () => {
// 		const [date, setDate] = React.useState<{ from: Date | undefined; to: Date | undefined }>({
// 			from: new Date(2024, 0, 20),
// 			to: new Date(2024, 1, 9),
// 		});

// 		const presets = [
// 			{
// 				label: "Today",
// 				getValue: () => {
// 					const today = new Date();
// 					return { from: today, to: today };
// 				}
// 			},
// 			{
// 				label: "Yesterday",
// 				getValue: () => {
// 					const yesterday = new Date();
// 					yesterday.setDate(yesterday.getDate() - 1);
// 					return { from: yesterday, to: yesterday };
// 				}
// 			},
// 			{
// 				label: "Last 7 days",
// 				getValue: () => {
// 					const today = new Date();
// 					const weekAgo = new Date();
// 					weekAgo.setDate(weekAgo.getDate() - 7);
// 					return { from: weekAgo, to: today };
// 				}
// 			},
// 			{
// 				label: "Last 30 days",
// 				getValue: () => {
// 					const today = new Date();
// 					const monthAgo = new Date();
// 					monthAgo.setDate(monthAgo.getDate() - 30);
// 					return { from: monthAgo, to: today };
// 				}
// 			},
// 			{
// 				label: "This month",
// 				getValue: () => {
// 					const today = new Date();
// 					const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
// 					return { from: firstDay, to: today };
// 				}
// 			},
// 			{
// 				label: "Last month",
// 				getValue: () => {
// 					const today = new Date();
// 					const firstDayLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
// 					const lastDayLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
// 					return { from: firstDayLastMonth, to: lastDayLastMonth };
// 				}
// 			}
// 		];

// 		return (
// 			<Popover>
// 				<PopoverTrigger asChild>
// 					<Button
// 						variant="outline"
// 						className={cn(
// 							"w-full sm:w-[300px] justify-start text-left font-normal",
// 							!date.from && "text-muted-foreground"
// 						)}
// 					>
// 						<CalendarIcon className="hover:text-muted-foreground"/>
// 						{date.from ? (
// 							date.to ? (
// 								<>
// 									{format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
// 								</>
// 							) : (
// 								format(date.from, "LLL dd, y")
// 							)
// 						) : (
// 							<span>Pick a date range</span>
// 						)}
// 					</Button>
// 				</PopoverTrigger>
// 				<PopoverContent className="w-auto p-0" align="start">
// 					<div className="flex">
// 						<div className=" border-r p-3 space-y-1 w-min">
// 							<div className="text-sm font-medium mb-2">Presets</div>
// 							{presets.map((preset) => (
// 								<Button
// 									key={preset.label}
// 									variant="ghost"
// 									size="sm"
// 									className="w-full justify-start font-normal"
// 									onClick={() => setDate(preset.getValue())}
// 								>
// 									{preset.label}
// 								</Button>
// 							))}
// 						</div>
// 						<div className={'flex-3/4'}>
// 							<div className={'grid grid-cols-1 gap-2'}>
// 								<Calendar
// 									className={'w-full'}
// 									mode="range"
// 									selected={date}
// 									onSelect={(range) => {
// 										if (range) {
// 											setDate(range as { from: Date | undefined; to: Date | undefined });
// 										}
// 									}}
// 									numberOfMonths={2}
// 								/>
// 							</div>
// 						</div>
// 					</div>
// 				</PopoverContent>
// 			</Popover>
// 		);
// 	},
// 	parameters: {
// 		docs: {
// 			description: {
// 				story: "Date range picker with preset options like Today, Last 7 days, Last 30 days, etc."
// 			},
// 			source: {
// 				code: `"use client"

// import * as React from "react"
// import { format } from "date-fns"
// import { Calendar as CalendarIcon } from "@c4/shad-icons"
// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"
// import { Calendar } from "@/components/ui/calendar"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"

// export function DateRangeWithPresets() {
//   const [date, setDate] = React.useState<{ from: Date | undefined; to: Date | undefined }>({
//     from: new Date(2024, 0, 20),
//     to: new Date(2024, 1, 9),
//   })

//   const presets = [
//     {
//       label: "Today",
//       getValue: () => {
//         const today = new Date()
//         return { from: today, to: today }
//       }
//     },
//     {
//       label: "Yesterday",
//       getValue: () => {
//         const yesterday = new Date()
//         yesterday.setDate(yesterday.getDate() - 1)
//         return { from: yesterday, to: yesterday }
//       }
//     },
//     {
//       label: "Last 7 days",
//       getValue: () => {
//         const today = new Date()
//         const weekAgo = new Date()
//         weekAgo.setDate(weekAgo.getDate() - 7)
//         return { from: weekAgo, to: today }
//       }
//     },
//     {
//       label: "Last 30 days",
//       getValue: () => {
//         const today = new Date()
//         const monthAgo = new Date()
//         monthAgo.setDate(monthAgo.getDate() - 30)
//         return { from: monthAgo, to: today }
//       }
//     },
//     {
//       label: "This month",
//       getValue: () => {
//         const today = new Date()
//         const firstDay = new Date(today.getFullYear(), today.getMonth(), 1)
//         return { from: firstDay, to: today }
//       }
//     },
//     {
//       label: "Last month",
//       getValue: () => {
//         const today = new Date()
//         const firstDayLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
//         const lastDayLastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
//         return { from: firstDayLastMonth, to: lastDayLastMonth }
//       }
//     }
//   ]

//   return (
//     <Popover>
//       <PopoverTrigger asChild>
//         <Button
//           variant="outline"
//           className={cn(
//             "w-full sm:w-[300px] justify-start text-left font-normal",
//             !date.from && "text-muted-foreground"
//           )}
//         >
//           <CalendarIcon className="hover:text-muted-foreground"/>
//           {date.from ? (
//             date.to ? (
//               <>
//                 {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
//               </>
//             ) : (
//               format(date.from, "LLL dd, y")
//             )
//           ) : (
//             <span>Pick a date range</span>
//           )}
//         </Button>
//       </PopoverTrigger>
//       <PopoverContent className="w-auto p-0" align="start">
//         <div className="flex">
//           <div className="border-r p-3 space-y-1">
//             <div className="text-sm font-medium mb-2">Presets</div>
//             {presets.map((preset) => (
//               <Button
//                 key={preset.label}
//                 variant="ghost"
//                 size="sm"
//                 className="w-full justify-start font-normal"
//                 onClick={() => setDate(preset.getValue())}
//               >
//                 {preset.label}
//               </Button>
//             ))}
//           </div>
//           <div>
//             <Calendar
//               mode="range"
//               selected={date}
//               onSelect={(range) => {
//                 if (range) {
//                   setDate(range as { from: Date | undefined; to: Date | undefined })
//                 }
//               }}
//               numberOfMonths={2}
//             />
//           </div>
//         </div>
//       </PopoverContent>
//     </Popover>
//   )
// }`
// 			}
// 		}
// 	}
// };

// ===== 9. Disabled Dates =====
export const DisabledDates: Story = {
	render: () => {
		const [date, setDate] = React.useState<Date>();

		return (
			<Popover>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						data-empty={!date}
						className={cn(
							"w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
							date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
						)}
					>
						<CalendarIcon className="text-muted-foreground size-4"/>
						{date ? format(date, "PPP") : <span>Pick a date</span>}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0">
					<Calendar
						mode="single"
						selected={date}
						onSelect={setDate}
						disabled={(date) =>
							date < new Date() || date < new Date("1900-01-01")
						}
					/>
				</PopoverContent>
			</Popover>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Date picker with disabled past dates - only future dates can be selected."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "@c4/shad-icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DisabledDatesPicker() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date}
          className={cn(
            "w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
            date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
          )}
        >
          <CalendarIcon className="text-muted-foreground size-4"/>
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={(date) =>
            date < new Date() || date < new Date("1900-01-01")
          }
        />
      </PopoverContent>
    </Popover>
  )
}`
			}
		}
	}
};

// ===== 10. With Default Month =====
export const WithDefaultMonth: Story = {
	render: () => {
		const [date, setDate] = React.useState<Date>();

		return (
			<Popover>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						data-empty={!date}
						className={cn(
							"w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
							date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
						)}
					>
						<CalendarIcon className="text-muted-foreground size-4"/>
						{date ? format(date, "PPP") : <span>Pick a date</span>}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0">
					<Calendar
						mode="single"
						selected={date}
						onSelect={setDate}
						defaultMonth={new Date(2025, 11)}
					/>
				</PopoverContent>
			</Popover>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Date picker with a default month displayed when opened (December 2025)."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "@c4/shad-icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DatePickerWithDefaultMonth() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date}
          className={cn(
            "w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
            date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
          )}
        >
          <CalendarIcon className="text-muted-foreground size-4"/>
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          defaultMonth={new Date(2025, 11)}
        />
      </PopoverContent>
    </Popover>
  )
}`
			}
		}
	}
};

// ===== 11. Inline Calendar =====
export const InlineCalendar: Story = {
	render: () => {
		const [date, setDate] = React.useState<Date | undefined>(new Date());

		return (
			<div className="space-y-4">
				<div className="text-sm text-muted-foreground">
					Selected: {date ? format(date, "PPP") : "No date selected"}
				</div>
				<Calendar
					mode="single"
					selected={date}
					onSelect={setDate}
					className="rounded-md border"
				/>
			</div>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Inline calendar displayed directly without popover, useful for persistent date selection."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar } from "@/components/ui/calendar"

export function InlineCalendar() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Selected: {date ? format(date, "PPP") : "No date selected"}
      </div>
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border"
      />
    </div>
  )
}`
			}
		}
	}
};

// ===== 12. Multi-Month Calendar =====
export const MultiMonth: Story = {
	render: () => {
		const [date, setDate] = React.useState<Date>();

		return (
			<Popover>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						data-empty={!date}
						className={cn(
							"w-full sm:w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
							date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
						)}
					>
						<CalendarIcon className="text-muted-foreground size-4"/>
						{date ? format(date, "PPP") : <span>Pick a date</span>}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0">
					<Calendar
						mode="single"
						selected={date}
						onSelect={setDate}
						numberOfMonths={2}
					/>
				</PopoverContent>
			</Popover>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Date picker displaying multiple months at once for easier date selection."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "@c4/shad-icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function MultiMonthDatePicker() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date}
          className={cn(
            "w-[280px] justify-start text-left font-normal hover:!bg-accent-alt",
            date ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
          )}
        >
          <CalendarIcon className="text-muted-foreground size-4"/>
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          numberOfMonths={2}
        />
      </PopoverContent>
    </Popover>
  )
}`
			}
		}
	}
};

// ===== 13. Time Picker =====
export const TimePicker: Story = {
	render: () => {
		const [time, setTime] = React.useState("10:30");

		return (
			<Popover>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						className="w-[180px] justify-between text-left font-normal hover:!bg-accent-alt hover:text-foreground"
					>
						<span>{time}</span>
						<Clock className="text-muted-foreground size-4"/>
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-4">
					<div className="flex flex-col gap-3">
						<Label htmlFor="time">Select Time</Label>
						<Input
							type="time"
							id="time"
							value={time}
							onChange={(e) => setTime(e.target.value)}
							className="w-[180px]"
						/>
					</div>
				</PopoverContent>
			</Popover>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Time picker with popover trigger button showing selected time."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { Clock } from "@c4/shad-icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function TimePicker() {
  const [time, setTime] = React.useState("10:30")

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-[180px] justify-between text-left font-normal hover:!bg-accent-alt hover:text-foreground"
        >
          <span>{time}</span>
          <Clock className="text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-4">
        <div className="flex flex-col gap-3">
          <Label htmlFor="time">Select Time</Label>
          <Input
            type="time"
            id="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-[180px]"
          />
        </div>
      </PopoverContent>
    </Popover>
  )
}`
			}
		}
	}
};

// ===== 14. Sizes =====
export const Sizes: Story = {
	render: () => {
		const [xsDate, setXsDate] = React.useState<Date>();
		const [smDate, setSmDate] = React.useState<Date>();
		const [mdDate, setMdDate] = React.useState<Date>();
		const [lgDate, setLgDate] = React.useState<Date>();
		const [xsTime, setXsTime] = React.useState("10:30");
		const [smTime, setSmTime] = React.useState("10:30");
		const [mdTime, setMdTime] = React.useState("10:30");
		const [lgTime, setLgTime] = React.useState("10:30");

		return (
			<div className="w-full max-w-5xl space-y-8">
				{/* Introduction */}
				<div className="space-y-2">
					<h3 className="text-lg font-semibold">DatePicker & TimePicker Size Variants</h3>
					<p className="text-sm text-muted-foreground">
						Four size variants available: xs (28px), sm (32px), md (36px), and lg (40px). 
						All sizes maintain proper accessibility and responsive behavior.
					</p>
				</div>

				{/* Date Pickers */}
				<div className="space-y-4">
					<h4 className="text-base font-medium">Date Pickers</h4>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{/* Extra Small (xs) */}
						<div className="space-y-3">
							<div className="space-y-1 mb-1">
								<Label className="text-xs font-medium">Extra Small</Label>
								<p className="text-xs text-muted-foreground">Height: 28px | Font: 12px | Icon: 12px</p>
							</div>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										data-empty={!xsDate}
										className={cn(
											"w-full justify-start text-left font-normal h-7 !px-2.5 !py-1 text-xs rounded-sm hover:!bg-accent-alt",
											xsDate ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
										)}
									>
										<CalendarIcon className="size-4 text-muted-foreground" />
										{xsDate ? format(xsDate, "PPP") : <span>Pick a date</span>}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0">
									<Calendar
										mode="single"
										selected={xsDate}
										onSelect={setXsDate}
									/>
								</PopoverContent>
							</Popover>
						</div>

						{/* Small (sm) */}
						<div className="space-y-3">
							<div className="space-y-1 mb-1">
								<Label className="text-sm font-medium">Small</Label>
								<p className="text-xs text-muted-foreground">Height: 32px | Font: 14px | Icon: 14px</p>
							</div>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										data-empty={!smDate}
										className={cn(
											"w-full justify-start text-left font-normal h-8 !px-3 !py-1.5 text-sm rounded-sm hover:!bg-accent-alt",
											smDate ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
										)}
									>
										<CalendarIcon className="size-4 text-muted-foreground" />
										{smDate ? format(smDate, "PPP") : <span>Pick a date</span>}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0">
									<Calendar
										mode="single"
										selected={smDate}
										onSelect={setSmDate}
									/>
								</PopoverContent>
							</Popover>
						</div>

						{/* Medium (md) */}
						<div className="space-y-3">
							<div className="space-y-1 mb-1">
								<Label className="text-sm font-medium">Medium (Default)</Label>
								<p className="text-xs text-muted-foreground">Height: 36px | Font: 14px | Icon: 16px</p>
							</div>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										data-empty={!mdDate}
										className={cn(
											"w-full justify-start text-left font-normal h-9 !px-3 !py-2 text-sm rounded-md hover:!bg-accent-alt",
											mdDate ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
										)}
									>
										<CalendarIcon className="size-4 text-muted-foreground" />
										{mdDate ? format(mdDate, "PPP") : <span>Pick a date</span>}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0">
									<Calendar
										mode="single"
										selected={mdDate}
										onSelect={setMdDate}
									/>
								</PopoverContent>
							</Popover>
						</div>

						{/* Large (lg) */}
						<div className="space-y-3">
							<div className="space-y-1 mb-1">
								<Label className="text-sm font-medium">Large</Label>
								<p className="text-xs text-muted-foreground">Height: 40px | Font: 14px | Icon: 16px</p>
							</div>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										data-empty={!lgDate}
										className={cn(
											"w-full justify-start text-left font-normal !h-10 !px-3.5 !py-2.5 text-sm rounded-lg hover:!bg-accent-alt",
											lgDate ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-muted-foreground"
										)}
									>
										<CalendarIcon className="size-4 text-muted-foreground" />
										{lgDate ? format(lgDate, "PPP") : <span>Pick a date</span>}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0">
									<Calendar
										mode="single"
										selected={lgDate}
										onSelect={setLgDate}
									/>
								</PopoverContent>
							</Popover>
						</div>
					</div>
				</div>

				{/* Time Pickers */}
				<div className="space-y-4">
					<h4 className="text-base font-medium">Time Pickers</h4>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{/* Extra Small (xs) */}
						<div className="space-y-3">
							<div className="space-y-1 mb-1">
								<Label className="text-xs font-medium">Extra Small</Label>
								<p className="text-xs text-muted-foreground">Height: 28px | Font: 12px | Icon: 12px</p>
							</div>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className="w-full justify-between text-left font-normal h-7 !px-2.5 !py-1 text-xs rounded-sm hover:!bg-accent-alt hover:text-foreground"
									>
										<span>{xsTime}</span>
										<Clock className="size-4 text-muted-foreground" />
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-4">
									<div className="flex flex-col gap-3">
										<Label htmlFor="time-xs" className="text-sm">Select Time</Label>
										<Input
											type="time"
											id="time-xs"
											value={xsTime}
											onChange={(e) => setXsTime(e.target.value)}
											className="w-[180px] h-7 px-2 text-xs"
										/>
									</div>
								</PopoverContent>
							</Popover>
						</div>

						{/* Small (sm) */}
						<div className="space-y-3">
							<div className="space-y-1 mb-1">
								<Label className="text-sm font-medium">Small</Label>
								<p className="text-xs text-muted-foreground">Height: 32px | Font: 14px | Icon: 14px</p>
							</div>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className="w-full justify-between text-left font-normal h-8 !px-3 !py-1.5 text-sm rounded-sm hover:!bg-accent-alt hover:text-foreground"
									>
										<span>{smTime}</span>
										<Clock className="size-4 text-muted-foreground" />
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-4">
									<div className="flex flex-col gap-3">
										<Label htmlFor="time-sm" className="text-sm">Select Time</Label>
										<Input
											type="time"
											id="time-sm"
											value={smTime}
											onChange={(e) => setSmTime(e.target.value)}
											className="w-[180px] h-8 px-2.5 text-sm"
										/>
									</div>
								</PopoverContent>
							</Popover>
						</div>

						{/* Medium (md) */}
						<div className="space-y-3">
							<div className="space-y-1 mb-1">
								<Label className="text-sm font-medium">Medium (Default)</Label>
								<p className="text-xs text-muted-foreground">Height: 36px | Font: 14px | Icon: 16px</p>
							</div>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className="w-full justify-between text-left font-normal h-9 !px-3 !py-2 text-sm rounded-md hover:!bg-accent-alt hover:text-foreground"
									>
										<span>{mdTime}</span>
										<Clock className="size-4 text-muted-foreground" />
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-4">
									<div className="flex flex-col gap-3">
										<Label htmlFor="time-md" className="text-sm">Select Time</Label>
										<Input
											type="time"
											id="time-md"
											value={mdTime}
											onChange={(e) => setMdTime(e.target.value)}
											className="w-[180px] h-9 px-3 text-sm"
										/>
									</div>
								</PopoverContent>
							</Popover>
						</div>

						{/* Large (lg) */}
						<div className="space-y-3">
							<div className="space-y-1 mb-1">
								<Label className="text-sm font-medium">Large</Label>
								<p className="text-xs text-muted-foreground">Height: 40px | Font: 14px | Icon: 16px</p>
							</div>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className="w-full justify-between text-left font-normal !h-10 !px-3.5 !py-2.5 text-sm rounded-lg hover:!bg-accent-alt hover:text-foreground"
									>
										<span>{lgTime}</span>
										<Clock className="size-4 text-muted-foreground" />
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-4">
									<div className="flex flex-col gap-3">
										<Label htmlFor="time-lg" className="text-sm">Select Time</Label>
										<Input
											type="time"
											id="time-lg"
											value={lgTime}
											onChange={(e) => setLgTime(e.target.value)}
											className="w-[180px] !h-10 px-3.5 text-sm"
										/>
									</div>
								</PopoverContent>
							</Popover>
						</div>
					</div>
				</div>

			</div>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Comprehensive showcase of all DatePicker and TimePicker size variants: xs (28px), sm (32px), md (36px), and lg (40px). Each size includes properly scaled trigger buttons, icons, and input fields while maintaining accessibility standards. Use Tailwind 4 CSS variables for consistent typography across all sizes."
			}
		}
	}
};

// ===== 15. Natural Language Picker (with chrono-node) =====
export const NaturalLanguagePicker: Story = {
	render: () => {
		// Simple date parser without chrono-node dependency
		function parseNaturalDate(value: string): Date | null {
			const today = new Date();
			const lower = value.toLowerCase().trim();

			if (lower === "today") return today;
			if (lower === "tomorrow") {
				const tomorrow = new Date(today);
				tomorrow.setDate(tomorrow.getDate() + 1);
				return tomorrow;
			}
			if (lower === "yesterday") {
				const yesterday = new Date(today);
				yesterday.setDate(yesterday.getDate() - 1);
				return yesterday;
			}

			// Match "in X days"
			const inDaysMatch = lower.match(/^in (\d+) days?$/);
			if (inDaysMatch) {
				const days = parseInt(inDaysMatch[1]);
				const future = new Date(today);
				future.setDate(future.getDate() + days);
				return future;
			}

			// Match "X days ago"
			const daysAgoMatch = lower.match(/^(\d+) days? ago$/);
			if (daysAgoMatch) {
				const days = parseInt(daysAgoMatch[1]);
				const past = new Date(today);
				past.setDate(past.getDate() - days);
				return past;
			}

			// Match "next week"
			if (lower === "next week") {
				const nextWeek = new Date(today);
				nextWeek.setDate(nextWeek.getDate() + 7);
				return nextWeek;
			}

			// Try standard date parsing
			const parsedDate = new Date(value);
			return !isNaN(parsedDate.getTime()) ? parsedDate : null;
		}

		function formatDate(date: Date | undefined) {
			if (!date) return "";
			return date.toLocaleDateString("en-US", {
				day: "2-digit",
				month: "long",
				year: "numeric",
			});
		}

		const [open, setOpen] = React.useState(false);
		const [value, setValue] = React.useState("In 2 days");
		const [date, setDate] = React.useState<Date | undefined>(parseNaturalDate("In 2 days") || undefined);
		const [month, setMonth] = React.useState<Date | undefined>(date);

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
							setValue(e.target.value);
							const parsedDate = parseNaturalDate(e.target.value);
							if (parsedDate) {
								setDate(parsedDate);
								setMonth(parsedDate);
							}
						}}
						onKeyDown={(e) => {
							if (e.key === "ArrowDown") {
								e.preventDefault();
								setOpen(true);
							}
						}}
					/>
					<Popover open={open} onOpenChange={setOpen}>
						<PopoverTrigger asChild>
							<Button
								id="date-picker"
								variant="ghost"
								className="absolute top-1/2 right-2 size-6 -translate-y-1/2 hover:!bg-accent-alt hover:text-foreground"
							>
								<CalendarIcon className="size-4 hover:text-muted-foreground.5" />
								<span className="sr-only">Select date</span>
							</Button>
						</PopoverTrigger>
						<PopoverContent className="w-auto overflow-hidden p-0" align="end">
							<Calendar
								mode="single"
								selected={date}
								captionLayout="dropdown"
								month={month}
								onMonthChange={setMonth}
								onSelect={(selectedDate) => {
									setDate(selectedDate);
									setValue(formatDate(selectedDate));
									setOpen(false);
								}}
							/>
						</PopoverContent>
					</Popover>
				</div>
				<div className="text-muted-foreground px-1 text-sm">
					Your post will be published on <span className="font-medium">{formatDate(date)}</span>.
				</div>
			</div>
		);
	},
	parameters: {
		docs: {
			description: {
				story: "Natural language date picker supporting phrases like 'today', 'tomorrow', 'in 2 days', 'next week'. In production, use chrono-node library for more robust parsing."
			},
			source: {
				code: `"use client"

import * as React from "react"
import { parseDate } from "chrono-node"
import { CalendarIcon } from "@c4/shad-icons"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

function formatDate(date: Date | undefined) {
  if (!date) return ""
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export function NaturalLanguagePicker() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("In 2 days")
  const [date, setDate] = React.useState<Date | undefined>(
    parseDate(value) || undefined
  )
  const [month, setMonth] = React.useState<Date | undefined>(date)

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
              <CalendarIcon className="size-4 hover:text-muted-foreground.5" />
              <span className="sr-only">Select date</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="end">
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date)
                setValue(formatDate(date))
                setOpen(false)
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
      <div className="text-muted-foreground px-1 text-sm">
        Your post will be published on <span className="font-medium">{formatDate(date)}</span>.
      </div>
    </div>
  )
}

// Note: Install chrono-node for production use:
// npm install chrono-node`
			}
		}
	}
};
