import type { Meta, StoryObj } from '@storybook/react-vite';
import { NativeSelect, NativeSelectOption, NativeSelectOptGroup } from '@c4/reactui/components/ui/native-select';

/**
 * A styled native HTML select element with consistent design system integration.
 * Use NativeSelect when you need native browser behavior, better performance, or mobile-optimized dropdowns.
 */
const meta: Meta<typeof NativeSelect> = {
  title: 'Components/Basic/Native Select',
  component: NativeSelect,
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Disable the select component',
    },
    size: {
      control: 'select',
      options: ['sm', 'default'],
      description: 'Size of the select component',
    },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled native HTML select element with consistent design system integration. Provides native browser behavior with custom styling that matches your design system.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default Native Select Component
const NativeSelectDefaultComponent = () => (
  <NativeSelect aria-label="Select status">
    <NativeSelectOption value="">Select status</NativeSelectOption>
    <NativeSelectOption value="todo">Todo</NativeSelectOption>
    <NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
    <NativeSelectOption value="done">Done</NativeSelectOption>
    <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
  </NativeSelect>
);

/**
 * Basic native select with simple options.
 */
export const Default: Story = {
  render: () => <NativeSelectDefaultComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Basic native select showing status options with a placeholder.',
      },
      source: {
        code: `import { NativeSelect, NativeSelectOption } from '@c4/reactui';

function NativeSelectDemo() {
  return (
    <NativeSelect>
      <NativeSelectOption value="">Select status</NativeSelectOption>
      <NativeSelectOption value="todo">Todo</NativeSelectOption>
      <NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
      <NativeSelectOption value="done">Done</NativeSelectOption>
      <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
    </NativeSelect>
  );
}`,
      },
    },
  },
};

// Native Select with Groups Component
const NativeSelectWithGroupsComponent = () => (
  <NativeSelect aria-label="Select department">
    <NativeSelectOption value="">Select department</NativeSelectOption>
    <NativeSelectOptGroup label="Engineering">
      <NativeSelectOption value="frontend">Frontend</NativeSelectOption>
      <NativeSelectOption value="backend">Backend</NativeSelectOption>
      <NativeSelectOption value="devops">DevOps</NativeSelectOption>
    </NativeSelectOptGroup>
    <NativeSelectOptGroup label="Sales">
      <NativeSelectOption value="sales-rep">Sales Rep</NativeSelectOption>
      <NativeSelectOption value="account-manager">Account Manager</NativeSelectOption>
      <NativeSelectOption value="sales-director">Sales Director</NativeSelectOption>
    </NativeSelectOptGroup>
    <NativeSelectOptGroup label="Operations">
      <NativeSelectOption value="support">Customer Support</NativeSelectOption>
      <NativeSelectOption value="product-manager">Product Manager</NativeSelectOption>
      <NativeSelectOption value="ops-manager">Operations Manager</NativeSelectOption>
    </NativeSelectOptGroup>
  </NativeSelect>
);

/**
 * Native select with organized option groups.
 */
export const WithGroups: Story = {
  render: () => <NativeSelectWithGroupsComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Native select with organized option groups for better categorization. Groups related options together using NativeSelectOptGroup.',
      },
      source: {
        code: `import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@c4/reactui';

function NativeSelectGroups() {
  return (
    <NativeSelect>
      <NativeSelectOption value="">Select department</NativeSelectOption>
      <NativeSelectOptGroup label="Engineering">
        <NativeSelectOption value="frontend">Frontend</NativeSelectOption>
        <NativeSelectOption value="backend">Backend</NativeSelectOption>
        <NativeSelectOption value="devops">DevOps</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sales">
        <NativeSelectOption value="sales-rep">Sales Rep</NativeSelectOption>
        <NativeSelectOption value="account-manager">Account Manager</NativeSelectOption>
        <NativeSelectOption value="sales-director">Sales Director</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Operations">
        <NativeSelectOption value="support">Customer Support</NativeSelectOption>
        <NativeSelectOption value="product-manager">Product Manager</NativeSelectOption>
        <NativeSelectOption value="ops-manager">Operations Manager</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  );
}`,
      },
    },
  },
};

// Native Select Disabled Component
const NativeSelectDisabledComponent = () => (
  <NativeSelect disabled aria-label="Select priority">
    <NativeSelectOption value="">Select priority</NativeSelectOption>
    <NativeSelectOption value="low">Low</NativeSelectOption>
    <NativeSelectOption value="medium">Medium</NativeSelectOption>
    <NativeSelectOption value="high">High</NativeSelectOption>
    <NativeSelectOption value="critical">Critical</NativeSelectOption>
  </NativeSelect>
);

/**
 * Native select with disabled state.
 */
export const Disabled: Story = {
  render: () => <NativeSelectDisabledComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Native select in disabled state. The entire select component is disabled and cannot be interacted with.',
      },
      source: {
        code: `import { NativeSelect, NativeSelectOption } from '@c4/reactui';

function NativeSelectDisabled() {
  return (
    <NativeSelect disabled>
      <NativeSelectOption value="">Select priority</NativeSelectOption>
      <NativeSelectOption value="low">Low</NativeSelectOption>
      <NativeSelectOption value="medium">Medium</NativeSelectOption>
      <NativeSelectOption value="high">High</NativeSelectOption>
      <NativeSelectOption value="critical">Critical</NativeSelectOption>
    </NativeSelect>
  );
}`,
      },
    },
  },
};

// Native Select Disabled Options Component
const NativeSelectDisabledOptionsComponent = () => (
  <NativeSelect aria-label="Select a fruit">
    <NativeSelectOption value="">Select a fruit</NativeSelectOption>
    <NativeSelectOption value="apple">Apple</NativeSelectOption>
    <NativeSelectOption value="banana">Banana</NativeSelectOption>
    <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
    <NativeSelectOption value="grapes" disabled>
      Grapes
    </NativeSelectOption>
    <NativeSelectOption value="pineapple">Pineapple</NativeSelectOption>
  </NativeSelect>
);

/**
 * Native select with disabled individual options.
 */
export const DisabledOptions: Story = {
  render: () => <NativeSelectDisabledOptionsComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Native select with individual options disabled. Some options cannot be selected while others remain available.',
      },
      source: {
        code: `import { NativeSelect, NativeSelectOption } from '@c4/reactui';

function NativeSelectDisabledOptions() {
  return (
    <NativeSelect>
      <NativeSelectOption value="">Select a fruit</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
      <NativeSelectOption value="grapes" disabled>
        Grapes
      </NativeSelectOption>
      <NativeSelectOption value="pineapple">Pineapple</NativeSelectOption>
    </NativeSelect>
  );
}`,
      },
    },
  },
};

// Native Select Invalid Component
const NativeSelectInvalidComponent = () => (
  <NativeSelect aria-invalid="true" aria-label="Select role">
    <NativeSelectOption value="">Select role</NativeSelectOption>
    <NativeSelectOption value="admin">Admin</NativeSelectOption>
    <NativeSelectOption value="editor">Editor</NativeSelectOption>
    <NativeSelectOption value="viewer">Viewer</NativeSelectOption>
    <NativeSelectOption value="guest">Guest</NativeSelectOption>
  </NativeSelect>
);

/**
 * Native select in invalid state with error styling.
 */
export const Invalid: Story = {
  render: () => <NativeSelectInvalidComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Native select in invalid state showing validation errors with aria-invalid attribute and error styling (red border and ring).',
      },
      source: {
        code: `import { NativeSelect, NativeSelectOption } from '@c4/reactui';

function NativeSelectInvalid() {
  return (
    <NativeSelect aria-invalid="true">
      <NativeSelectOption value="">Select role</NativeSelectOption>
      <NativeSelectOption value="admin">Admin</NativeSelectOption>
      <NativeSelectOption value="editor">Editor</NativeSelectOption>
      <NativeSelectOption value="viewer">Viewer</NativeSelectOption>
      <NativeSelectOption value="guest">Guest</NativeSelectOption>
    </NativeSelect>
  );
}`,
      },
    },
  },
};


// Native Select Accessibility Component
const NativeSelectAccessibilityComponent = () => (
  <NativeSelect aria-label="Choose your preferred language">
    <NativeSelectOption value="">Select a language</NativeSelectOption>
    <NativeSelectOption value="en">English</NativeSelectOption>
    <NativeSelectOption value="es">Spanish</NativeSelectOption>
    <NativeSelectOption value="fr">French</NativeSelectOption>
    <NativeSelectOption value="de">German</NativeSelectOption>
    <NativeSelectOption value="it">Italian</NativeSelectOption>
  </NativeSelect>
);

/**
 * Native select with accessibility attributes.
 */
export const Accessibility: Story = {
  render: () => <NativeSelectAccessibilityComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Native select with accessibility features. Uses aria-label for screen reader support and maintains native HTML select accessibility features. The chevron icon is marked as aria-hidden to avoid duplication.',
      },
      source: {
        code: `import { NativeSelect, NativeSelectOption } from '@c4/reactui';

function NativeSelectAccessible() {
  return (
    <NativeSelect aria-label="Choose your preferred language">
      <NativeSelectOption value="">Select a language</NativeSelectOption>
      <NativeSelectOption value="en">English</NativeSelectOption>
      <NativeSelectOption value="es">Spanish</NativeSelectOption>
      <NativeSelectOption value="fr">French</NativeSelectOption>
      <NativeSelectOption value="de">German</NativeSelectOption>
      <NativeSelectOption value="it">Italian</NativeSelectOption>
    </NativeSelect>
  );
}`,
      },
    },
  },
};

// Native Select Multiple Groups Component
const NativeSelectMultipleGroupsComponent = () => (
  <NativeSelect aria-label="Select a food">
    <NativeSelectOption value="">Select a food</NativeSelectOption>
    <NativeSelectOptGroup label="Fruits">
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
    </NativeSelectOptGroup>
    <NativeSelectOptGroup label="Vegetables">
      <NativeSelectOption value="carrot">Carrot</NativeSelectOption>
      <NativeSelectOption value="broccoli">Broccoli</NativeSelectOption>
      <NativeSelectOption value="spinach">Spinach</NativeSelectOption>
    </NativeSelectOptGroup>
  </NativeSelect>
);

/**
 * Native select with multiple option groups.
 */
export const MultipleGroups: Story = {
  render: () => <NativeSelectMultipleGroupsComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Native select with multiple option groups organizing fruits and vegetables separately.',
      },
      source: {
        code: `import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@c4/reactui';

function NativeSelectMultipleGroups() {
  return (
    <NativeSelect>
      <NativeSelectOption value="">Select a food</NativeSelectOption>
      <NativeSelectOptGroup label="Fruits">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Vegetables">
        <NativeSelectOption value="carrot">Carrot</NativeSelectOption>
        <NativeSelectOption value="broccoli">Broccoli</NativeSelectOption>
        <NativeSelectOption value="spinach">Spinach</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  );
}`,
      },
    },
  },
};
