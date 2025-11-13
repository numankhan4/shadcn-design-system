// generate-variant-stories.js
// This script generates Storybook stories for each variant component
// showing examples of how each variant extends shadcn UI components

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const variantsDir = path.join(__dirname, '../../reactui/src/stories/Components/Variants');

// Story templates for each variant
const stories = {
  'avatar/avatar-extended.tsx': {
    storyFile: 'avatar/AvatarExtended.stories.tsx',
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { AvatarExtended } from './avatar-extended';

const meta: Meta<typeof AvatarExtended> = {
  title: 'Variants/AvatarExtended',
  component: AvatarExtended,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Extends shadcn Avatar to add label, info text, and error display. Perfect for user profiles and contact lists.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
    },
    variant: {
      control: 'select',
      options: ['default', 'square', 'rounded'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic example showing the extended features
export const WithLabel: Story = {
  args: {
    src: 'https://i.pravatar.cc/100?img=1',
    fallback: 'JD',
    label: 'Jane Doe',
    info: 'Product Manager',
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Avatar with label and info text - useful for user cards and contact lists.',
      },
    },
  },
};

// Show error state
export const WithError: Story = {
  args: {
    src: '',
    fallback: 'ER',
    label: 'Error User',
    info: 'user@example.com',
    error: 'Failed to load profile',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability that standard shadcn Avatar lacks.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <AvatarExtended src="https://i.pravatar.cc/100?img=2" fallback="XS" label="Extra Small" size="xs" />
      <AvatarExtended src="https://i.pravatar.cc/100?img=3" fallback="SM" label="Small" size="sm" />
      <AvatarExtended src="https://i.pravatar.cc/100?img=4" fallback="MD" label="Medium" size="md" />
      <AvatarExtended src="https://i.pravatar.cc/100?img=5" fallback="LG" label="Large" size="lg" />
      <AvatarExtended src="https://i.pravatar.cc/100?img=6" fallback="XL" label="Extra Large" size="xl" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes available - extends shadcn Avatar with consistent label sizing.',
      },
    },
  },
};`
  },

  'button/button-async.tsx': {
    storyFile: 'button/ButtonAsync.stories.tsx',
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { ButtonAsync } from './button-async';

const meta: Meta<typeof ButtonAsync> = {
  title: 'Variants/ButtonAsync',
  component: ButtonAsync,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Extends shadcn Button to support async actions with loading states, success feedback, and error handling.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Simulate API call
const simulateApiCall = async () => {
  await new Promise(resolve => setTimeout(resolve, 2000));
  if (Math.random() > 0.7) {
    throw new Error('Random API error');
  }
  return 'Success!';
};

// Basic async example
export const AsyncAction: Story = {
  args: {
    children: 'Save Changes',
    onClickAsync: simulateApiCall,
    loadingText: 'Saving...',
    successText: 'Saved!',
    onSuccess: () => console.log('Success callback'),
    onError: (error) => console.error('Error callback:', error),
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Button with async action support - handles loading, success, and error states automatically.',
      },
    },
  },
};

// With error display
export const WithErrorHandling: Story = {
  args: {
    children: 'Submit Form',
    onClickAsync: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      throw new Error('Validation failed');
    },
    loadingText: 'Submitting...',
    error: 'Please fix the errors above',
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display and handling that standard shadcn Button lacks.',
      },
    },
  },
};

// Different variants
export const Variants: Story = {
  render: () => (
    <div className="flex gap-4">
      <ButtonAsync variant="default" onClickAsync={simulateApiCall}>Default</ButtonAsync>
      <ButtonAsync variant="destructive" onClickAsync={simulateApiCall}>Destructive</ButtonAsync>
      <ButtonAsync variant="outline" onClickAsync={simulateApiCall}>Outline</ButtonAsync>
      <ButtonAsync variant="secondary" onClickAsync={simulateApiCall}>Secondary</ButtonAsync>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Works with all shadcn Button variants while adding async capabilities.',
      },
    },
  },
};`
  },

  'field/field-extended.tsx': {
    storyFile: 'field/FieldExtended.stories.tsx',
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { FieldExtended } from './field-extended';
import { Input } from '@c4/reactui';

const meta: Meta<typeof FieldExtended> = {
  title: 'Variants/FieldExtended',
  component: FieldExtended,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Extends shadcn Label to add description, error messages, hints, and required indicators for complete form fields.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Complete form field example
export const CompleteField: Story = {
  args: {
    label: 'Email Address',
    description: 'We\'ll use this to send you important updates',
    hint: 'Enter a valid email address',
    required: true,
    children: <Input type="email" placeholder="you@example.com" />,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Label with description, hints, and required indicators - creating a complete form field.',
      },
    },
  },
};

// With error state
export const WithError: Story = {
  args: {
    label: 'Password',
    description: 'Must be at least 8 characters long',
    error: 'Password is too short',
    required: true,
    children: <Input type="password" placeholder="Enter password" className="border-destructive" />,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability that standard shadcn Label lacks.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <FieldExtended label="Small Field" description="Small size description" size="sm">
        <Input placeholder="Small input" />
      </FieldExtended>
      <FieldExtended label="Medium Field" description="Medium size description" size="md">
        <Input placeholder="Medium input" />
      </FieldExtended>
      <FieldExtended label="Large Field" description="Large size description" size="lg">
        <Input placeholder="Large input" />
      </FieldExtended>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes with consistent typography scaling.',
      },
    },
  },
};`
  },

  'input/input-extended.tsx': {
    storyFile: 'input/InputExtended.stories.tsx',
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { InputExtended } from './input-extended';

const meta: Meta<typeof InputExtended> = {
  title: 'Variants/InputExtended',
  component: InputExtended,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Extends shadcn Input to add error display, size variants, filled state, and pill shape.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// With error display
export const WithError: Story = {
  args: {
    placeholder: 'Enter your email',
    error: 'Please enter a valid email address',
    type: 'email',
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Input with error display - standard shadcn Input has no error handling.',
      },
    },
  },
};

// Pill variant
export const PillVariant: Story = {
  args: {
    placeholder: 'Search...',
    pill: true,
    type: 'search',
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates pill (rounded) variant for search fields and modern UI designs.',
      },
    },
  },
};

// Filled variant
export const FilledVariant: Story = {
  args: {
    placeholder: 'Type here...',
    filled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows filled background variant for different design aesthetics.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <InputExtended placeholder="Small input" size="sm" />
      <InputExtended placeholder="Medium input" size="md" />
      <InputExtended placeholder="Large input" size="lg" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes that standard shadcn Input doesn\'t provide.',
      },
    },
  },
};`
  },

  'input/password-extended.tsx': {
    storyFile: 'input/PasswordExtended.stories.tsx',
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { PasswordExtended } from './password-extended';

const meta: Meta<typeof PasswordExtended> = {
  title: 'Variants/PasswordExtended',
  component: PasswordExtended,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Extends shadcn Input to add password visibility toggle and strength meter - essential for secure password entry.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// With strength meter
export const WithStrengthMeter: Story = {
  args: {
    label: 'Create Password',
    placeholder: 'Enter a strong password',
    showStrength: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Input with password strength indication - standard shadcn Input has no password-specific features.',
      },
    },
  },
};

// Basic password field
export const BasicPassword: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic password field with visibility toggle - a common requirement not available in standard shadcn Input.',
      },
    },
  },
};

// With error
export const WithError: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    error: 'Password must be at least 8 characters',
    showStrength: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display combined with strength meter.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <PasswordExtended label="Small" placeholder="Small password field" size="sm" />
      <PasswordExtended label="Medium" placeholder="Medium password field" size="md" />
      <PasswordExtended label="Large" placeholder="Large password field" size="lg" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes with consistent password functionality.',
      },
    },
  },
};`
  },

  'pagination/pagination-extended.tsx': {
    storyFile: 'pagination/PaginationExtended.stories.tsx',
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { PaginationExtended } from './pagination-extended';
import { useState } from 'react';

const meta: Meta<typeof PaginationExtended> = {
  title: 'Variants/PaginationExtended',
  component: PaginationExtended,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Extends shadcn Pagination to add page size selector, go-to-page input, total items display, and compact layout.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Full-featured pagination
export const FullFeatured: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(5);
    const [pageSize, setPageSize] = useState(10);
    
    return (
      <PaginationExtended
        currentPage={currentPage}
        totalPages={25}
        onPageChange={setCurrentPage}
        showPageSize
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        showGoToPage
        totalItems={248}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Pagination with page size control, go-to-page, and total items - features not available in standard shadcn Pagination.',
      },
    },
  },
};

// With go-to-page feature
export const WithGoToPage: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    return (
      <PaginationExtended
        currentPage={currentPage}
        totalPages={50}
        onPageChange={setCurrentPage}
        showGoToPage
        totalItems={500}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the go-to-page feature - allows users to jump directly to any page number.',
      },
    },
  },
};

// Compact layout
export const Compact: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(3);
    
    return (
      <PaginationExtended
        currentPage={currentPage}
        totalPages={10}
        onPageChange={setCurrentPage}
        compact
        totalItems={95}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Compact layout for mobile or sidebar use - maintains functionality in smaller spaces.',
      },
    },
  },
};

// With page size selector
export const WithPageSize: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(25);
    
    return (
      <PaginationExtended
        currentPage={currentPage}
        totalPages={Math.ceil(1000 / pageSize)}
        onPageChange={setCurrentPage}
        showPageSize
        pageSize={pageSize}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setCurrentPage(1);
        }}
        pageSizes={[10, 25, 50, 100]}
        totalItems={1000}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Page size selector allows users to control how many items per page - essential for data tables.',
      },
    },
  },
};`
  },

  'radio-group/radio-group-extended.tsx': {
    storyFile: 'radio-group/RadioGroupExtended.stories.tsx',
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroupExtended } from './radio-group-extended';
import { useState } from 'react';

const meta: Meta<typeof RadioGroupExtended> = {
  title: 'Variants/RadioGroupExtended',
  component: RadioGroupExtended,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Extends shadcn RadioGroup to add option descriptions, error display, orientation control, and size variants.',
      },
    },
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const basicOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

const optionsWithDescription = [
  { value: 'basic', label: 'Basic Plan', description: '$9/month - Perfect for personal use' },
  { value: 'pro', label: 'Pro Plan', description: '$29/month - Great for small teams' },
  { value: 'enterprise', label: 'Enterprise', description: 'Custom pricing - For large organizations' },
];

// With descriptions
export const WithDescriptions: Story = {
  render: () => {
    const [value, setValue] = useState('pro');
    
    return (
      <RadioGroupExtended
        options={optionsWithDescription}
        value={value}
        onValueChange={setValue}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic RadioGroup with option descriptions - standard shadcn RadioGroup only supports labels.',
      },
    },
  },
};

// With error display
export const WithError: Story = {
  args: {
    options: basicOptions,
    error: 'Please select an option to continue',
    required: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability that standard shadcn RadioGroup lacks.',
      },
    },
  },
};

// Horizontal orientation
export const Horizontal: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <RadioGroupExtended
        options={basicOptions}
        value={value}
        onValueChange={setValue}
        orientation="horizontal"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Horizontal layout for compact forms or inline selections.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-medium">Small</h3>
        <RadioGroupExtended options={basicOptions} size="sm" />
      </div>
      <div>
        <h3 className="mb-2 text-base font-medium">Medium</h3>
        <RadioGroupExtended options={basicOptions} size="md" />
      </div>
      <div>
        <h3 className="mb-2 text-lg font-medium">Large</h3>
        <RadioGroupExtended options={basicOptions} size="lg" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes with consistent styling - size control not available in standard shadcn RadioGroup.',
      },
    },
  },
};`
  },

  'select/select-extended.tsx': {
    storyFile: 'select/SelectExtended.stories.tsx',
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { SelectExtended } from './select-extended';
import { useState } from 'react';

const meta: Meta<typeof SelectExtended> = {
  title: 'Variants/SelectExtended',
  component: SelectExtended,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Extends shadcn Select to add option descriptions, error display, search functionality, and size variants.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const basicOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

const optionsWithDescription = [
  { value: 'us', label: 'United States', description: 'North America' },
  { value: 'uk', label: 'United Kingdom', description: 'Europe' },
  { value: 'ca', label: 'Canada', description: 'North America' },
  { value: 'de', label: 'Germany', description: 'Europe' },
  { value: 'jp', label: 'Japan', description: 'Asia' },
];

// With descriptions
export const WithDescriptions: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <SelectExtended
        options={optionsWithDescription}
        value={value}
        onValueChange={setValue}
        placeholder="Select a country"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Select with option descriptions - standard shadcn Select only supports simple labels.',
      },
    },
  },
};

// With error display
export const WithError: Story = {
  args: {
    options: basicOptions,
    placeholder: 'Choose an option',
    error: 'This field is required',
    required: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability that standard shadcn Select lacks.',
      },
    },
  },
};

// Searchable select
export const Searchable: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <SelectExtended
        options={optionsWithDescription}
        value={value}
        onValueChange={setValue}
        placeholder="Search countries..."
        searchable
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Search functionality for large option lists - not available in standard shadcn Select.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <SelectExtended options={basicOptions} placeholder="Small select" size="sm" />
      <SelectExtended options={basicOptions} placeholder="Medium select" size="md" />
      <SelectExtended options={basicOptions} placeholder="Large select" size="lg" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes that standard shadcn Select doesn\'t provide.',
      },
    },
  },
};`
  }
};

// Generate stories for each variant
async function generateStories() {
  console.log('🎭 Generating variant stories...');
  console.log('---');
  
  for (const [componentPath, storyConfig] of Object.entries(stories)) {
    const componentFile = path.join(variantsDir, componentPath);
    const storyFile = path.join(variantsDir, storyConfig.storyFile);
    
    // Check if component exists
    if (!fs.existsSync(componentFile)) {
      console.log(`⚠️  Component not found: ${componentPath}`);
      continue;
    }
    
    // Check if story already exists
    if (fs.existsSync(storyFile)) {
      console.log(`📚 Story already exists (skipped): ${storyConfig.storyFile}`);
      continue;
    }
    
    // Create story directory if needed
    const storyDir = path.dirname(storyFile);
    if (!fs.existsSync(storyDir)) {
      fs.mkdirSync(storyDir, { recursive: true });
    }
    
    // Write story file
    fs.writeFileSync(storyFile, storyConfig.content);
    console.log(`✅ Created story: ${storyConfig.storyFile}`);
  }
  
  console.log('---');
  console.log('🎭 Story generation completed!');
}

generateStories().catch(console.error);