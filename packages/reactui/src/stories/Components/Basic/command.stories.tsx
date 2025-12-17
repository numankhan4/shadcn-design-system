import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../../../components/ui/command";
import {
  CalendarIcon,
  SmileIcon,
  CalculatorIcon,
  UserIcon,
  CreditCardIcon,
  SettingsIcon,
  XIcon,
} from "@c4/shad-icons";
import { expect, userEvent, within } from "@storybook/test";

/**
 * Fast, composable, unstyled command menu for React.
 */
const meta: Meta<typeof Command> = {
  title: "Components/Basic/Command",
  component: Command,
  tags: ["autodocs"],
  argTypes: {},
  args: {},
  render: (args) => {
    const [searchValue, setSearchValue] = useState('');
    
    return (
      <Command 
        {...args} 
        className="min-w-[340px] md:w-[508px] md:w-[508px] max-w-full h-[376px] bg-[var(--background)] rounded-[8px] border border-[var(--input)]"
        style={{
          boxShadow: 'var(--shadow-default-lg)',
        }}
      >
        <div className="relative [&_[data-slot=command-input-wrapper]]:h-11 [&_[data-slot=command-input]]:text-foreground [&_[data-slot=command-input]::placeholder]:text-muted-foreground [&_[data-slot=command-input-wrapper]_svg]:text-muted-foreground [&_[data-slot=command-input-wrapper]_svg]:opacity-100">
          <CommandInput 
            className="h-11 px-3 py-3 pl-0 gap-0" 
            placeholder="Type a command or search..."
            value={searchValue}
            onValueChange={setSearchValue}
          />
          {searchValue && (
            <button
              onClick={() => setSearchValue('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <XIcon className="size-4" />
            </button>
          )}
        </div>
        <CommandList className="max-h-[calc(376px-44px)] [&_[data-slot=command-group]]:px-2">
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup 
            heading="Suggestions"
            className="[&_[cmdk-group-heading]]:text-[var(--muted-foreground)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-[6px]"
          >
            <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--foreground)] [&_span]:text-foreground">
              <CalendarIcon />
              <span>Calendar</span>
            </CommandItem>
            <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--foreground)] [&_span]:text-foreground">
              <SmileIcon />
              <span>Search Emoji</span>
            </CommandItem>
            <CommandItem 
              disabled 
              className="h-[44px] px-2 py-3 text-[var(--foreground)] opacity-50 data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--foreground)] [&_span]:text-foreground"
            >
              <CalculatorIcon />
              <span>Calculator</span>
            </CommandItem>
          </CommandGroup>
          <CommandGroup 
            heading="Settings"
            className="[&_[cmdk-group-heading]]:text-[var(--muted-foreground)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-[6px] border-t border-[var(--border)] pt-1"
          >
            <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--foreground)] [&_span]:text-foreground">
              <UserIcon />
              <span>Profile</span>
              <CommandShortcut className='text-card-foreground'>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--foreground)] [&_span]:text-foreground">
              <CreditCardIcon />
              <span>Billing</span>
              <CommandShortcut className='text-card-foreground'>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--foreground)] [&_span]:text-foreground">
              <SettingsIcon />
              <span>Settings</span>
              <CommandShortcut className='text-card-foreground'>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    );
  },
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Command>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the command.
 */
export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'A command menu with search input, keyboard shortcuts, icons, and disabled items. Features custom styling with design tokens and clear button functionality.'
      },
      source: {
        code: `import { useState } from 'react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  CalendarIcon,
  SmileIcon,
  CalculatorIcon,
  UserIcon,
  CreditCardIcon,
  SettingsIcon,
  XIcon,
} from "@c4/shad-icons";

export default function CommandDemo() {
  const [searchValue, setSearchValue] = useState('');
  
  return (
    <Command 
      className="w-full md:w-[508px] max-w-full h-[376px] bg-[var(--background)] rounded-[8px] border border-[var(--input)]"
      style={{
        boxShadow: 'var(--shadow-default-lg)',
      }}
    >
      {/* Search Input with Clear Button */}
      <div className="relative">
        <CommandInput 
          className="h-[44px] px-3 py-3 text-[var(--muted-foreground)] placeholder:text-[var(--muted-foreground)] [&>svg]:text-[#000823]" 
          placeholder="Type a command or search..."
          value={searchValue}
          onValueChange={setSearchValue}
        />
        {searchValue && (
          <button
            onClick={() => setSearchValue('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
            aria-label="Clear search"
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>

      {/* Command List */}
      <CommandList className="max-h-[calc(376px-44px)]">
        <CommandEmpty>No results found.</CommandEmpty>
        
        {/* Suggestions Group */}
        <CommandGroup 
          heading="Suggestions"
          className="[&_[cmdk-group-heading]]:text-[var(--muted-foreground)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-[6px]"
        >
          <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--card-foreground)]">
            <CalendarIcon />
            <span>Calendar</span>
          </CommandItem>
          <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--card-foreground)]">
            <SmileIcon />
            <span>Search Emoji</span>
          </CommandItem>
          {/* Disabled Item Example */}
          <CommandItem 
            disabled 
            className="h-[44px] px-2 py-3 text-[var(--foreground)] opacity-50 data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--card-foreground)]"
          >
            <CalculatorIcon />
            <span>Calculator</span>
          </CommandItem>
        </CommandGroup>

        {/* Settings Group with Keyboard Shortcuts - Border top for visual separation */}
        <CommandGroup 
          heading="Settings"
          className="[&_[cmdk-group-heading]]:text-[var(--muted-foreground)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-[6px] border-t border-[var(--border)] pt-1"
        >
          <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--card-foreground)]">
            <UserIcon />
            <span>Profile</span>
            <CommandShortcut className='text-card-foreground'>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--card-foreground)]">
            <CreditCardIcon />
            <span>Billing</span>
            <CommandShortcut className='text-card-foreground'>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem className="h-[44px] px-2 py-3 text-[var(--foreground)] data-[selected=true]:bg-accent-alt [&_svg]:!text-[var(--card-foreground)]">
            <SettingsIcon />
            <span>Settings</span>
            <CommandShortcut className='text-card-foreground'>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}`,
        type: 'code'
      }
    }
  }
};

export const TypingInCombobox: Story = {
  name: "when typing into the combobox, should filter results",
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("combobox");

    // Search for "calendar" which should return a single result
    await userEvent.type(input, "calen", { delay: 100 });
    expect(canvas.getAllByRole("option", { name: /calendar/i })).toHaveLength(
      1,
    );

    await userEvent.clear(input);

    // Search for "story" which should return multiple results
    await userEvent.type(input, "se", { delay: 100 });
    expect(canvas.getAllByRole("option").length).toBeGreaterThan(1);
    expect(canvas.getAllByRole("option", { name: /search/i })).toHaveLength(1);

    await userEvent.clear(input);

    // Search for "story" which should return no results
    await userEvent.type(input, "story", { delay: 100 });
    expect(canvas.queryAllByRole("option", { hidden: false })).toHaveLength(0);
    expect(canvas.getByText(/no results/i)).toBeVisible();
  },
};
