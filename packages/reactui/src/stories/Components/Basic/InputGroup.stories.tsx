import type { Meta, StoryObj } from '@storybook/react';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from '../../../components/ui/input-group';
import { SearchIcon, MailIcon, CreditCardIcon, CheckIcon, InfoIcon } from "@c4/shad-icons";

/**
 * A flexible input group component for displaying additional information or actions
 * alongside inputs or textareas. Supports icons, text, buttons, and other content.
 */
const meta: Meta<typeof InputGroup> = {
  title: 'Components/Basic/Input Group',
  component: InputGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A flexible input group component for displaying additional information or actions to an input or textarea. Supports icons, text, buttons, and other content with proper focus state handling.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default Input Group Component
const InputGroupDefaultComponent = () => (
  <InputGroup>
    <InputGroupInput placeholder="Search..." />
    <InputGroupAddon>
      <SearchIcon className="h-4 w-4" />
    </InputGroupAddon>
  </InputGroup>
);

/**
 * Basic input group with search icon addon.
 */
export const Default: Story = {
  render: () => <InputGroupDefaultComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Basic input group with a search icon displayed as an addon at the end of the input.',
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupInput } from '@c4/reactui';
import { SearchIcon } from '@c4/shad-icons';

function InputGroupDemo() {
  return (
    <InputGroup>
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon>
        <SearchIcon className="h-4 w-4" />
      </InputGroupAddon>
    </InputGroup>
  );
}`,
      },
    },
  },
};

// Input Group with Icons Component
const InputGroupWithIconsComponent = () => (
  <div className="grid w-full max-w-sm gap-4">
    <InputGroup>
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon>
        <SearchIcon className="h-4 w-4" />
      </InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupInput type="email" placeholder="Enter your email" />
      <InputGroupAddon>
        <MailIcon className="h-4 w-4" />
      </InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupInput placeholder="Card number" />
      <InputGroupAddon>
        <CreditCardIcon className="h-4 w-4" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <CheckIcon className="h-4 w-4" />
      </InputGroupAddon>
    </InputGroup>
  </div>
);

/**
 * Input group with icon addons.
 */
export const WithIcons: Story = {
  render: () => <InputGroupWithIconsComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Input groups with various icons displayed as addons. Shows icons on both start and end positions.',
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupInput } from '@c4/reactui';
import { SearchIcon, MailIcon, CreditCardIcon, CheckIcon } from '@c4/shad-icons';

function InputGroupIcon() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput type="email" placeholder="Enter your email" />
        <InputGroupAddon>
          <MailIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>
      
      <InputGroup>
        <InputGroupInput placeholder="Card number" />
        <InputGroupAddon>
          <CreditCardIcon className="h-4 w-4" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <CheckIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// Input Group with Text Component
const InputGroupWithTextComponent = () => (
  <div className="grid w-full max-w-sm gap-4">
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>$</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="0.00" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>USD</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupInput placeholder="Enter your username" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>@company.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  </div>
);

/**
 * Input group with text addons.
 */
export const WithText: Story = {
  render: () => <InputGroupWithTextComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Input groups with text content displayed as addons. Useful for showing currency, domain extensions, or other text information.',
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@c4/reactui';

function InputGroupTextExample() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="0.00" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>USD</InputGroupText>
        </InputGroupAddon>
      </InputGroup>

      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>

      <InputGroup>
        <InputGroupInput placeholder="Enter your username" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@company.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// Input Group with Button Component
const InputGroupWithButtonComponent = () => (
  <div className="grid w-full max-w-sm gap-4">
    <InputGroup>
      <InputGroupInput placeholder="Type to search..." />
      <InputGroupAddon align="inline-end">
        <InputGroupButton variant="secondary">Search</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupInput placeholder="Enter filename" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" variant="ghost">
          <InfoIcon className="h-4 w-4" />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  </div>
);

/**
 * Input group with button addon.
 */
export const WithButton: Story = {
  render: () => <InputGroupWithButtonComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Input groups with action buttons displayed as addons. Buttons can have text or icons.',
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@c4/reactui';
import { InfoIcon } from '@c4/shad-icons';

function InputGroupButtonExample() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder="Type to search..." />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>

      <InputGroup>
        <InputGroupInput placeholder="Enter filename" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" variant="ghost">
            <InfoIcon className="h-4 w-4" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};


// Input Group Responsive Component
const InputGroupResponsiveComponent = () => (
  <div className="grid w-full max-w-sm gap-4">
    <div>
      <p className="text-sm font-medium mb-2">Search with Icon</p>
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>
    </div>

    <div>
      <p className="text-sm font-medium mb-2">Email Input</p>
      <InputGroup>
        <InputGroupInput type="email" placeholder="Enter email" />
        <InputGroupAddon>
          <MailIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>
    </div>

    <div>
      <p className="text-sm font-medium mb-2">URL Input</p>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" />
      </InputGroup>
    </div>

    <div>
      <p className="text-sm font-medium mb-2">With Button</p>
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  </div>
);

/**
 * Multiple input group examples showing various configurations.
 */
export const Responsive: Story = {
  render: () => <InputGroupResponsiveComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Collection of input group examples showing different configurations: with icons, text, buttons, and various input types.',
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from '@c4/reactui';
import { SearchIcon, MailIcon } from '@c4/shad-icons';

function InputGroupResponsive() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>

      <InputGroup>
        <InputGroupInput type="email" placeholder="Enter email" />
        <InputGroupAddon>
          <MailIcon className="h-4 w-4" />
        </InputGroupAddon>
      </InputGroup>

      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" />
      </InputGroup>

      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}`,
      },
    },
  },
};

// Input Group Multiple Addons Component
const InputGroupMultipleAddonsComponent = () => (
  <div className="grid w-full max-w-sm gap-4">
    <InputGroup>
      <InputGroupInput placeholder="Card number" />
      <InputGroupAddon>
        <CreditCardIcon className="h-4 w-4" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <CheckIcon className="h-4 w-4" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupText>CVV</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  </div>
);

/**
 * Input group with multiple addons.
 */
export const MultipleAddons: Story = {
  render: () => <InputGroupMultipleAddonsComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Input group with multiple addons on both sides. Useful for displaying multiple pieces of information or actions.',
      },
      source: {
        code: `import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@c4/reactui';
import { CreditCardIcon, CheckIcon } from '@c4/shad-icons';

function InputGroupMultipleAddons() {
  return (
    <InputGroup>
      <InputGroupInput placeholder="Card number" />
      <InputGroupAddon>
        <CreditCardIcon className="h-4 w-4" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <CheckIcon className="h-4 w-4" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupText>CVV</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}`,
      },
    },
  },
};
