import type { Meta, StoryObj } from '@storybook/react';
import { ButtonAsync } from './../../../../components/variants/button/button-async';

const meta: Meta<typeof ButtonAsync> = {
  title: 'Variants/ButtonAsync',
  component: ButtonAsync,
  parameters: {
    layout: 'fullscreen',
    viewport: {
      defaultViewport: 'responsive'
    },
    docs: {
      description: {
        component: 'Extends shadcn Button to support async actions with loading states, success feedback, and error handling.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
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
      <ButtonAsync variant="default" onClickAsync={async () => { await simulateApiCall(); }}>Default</ButtonAsync>
      <ButtonAsync variant="destructive" onClickAsync={async () => { await simulateApiCall(); }}>Destructive</ButtonAsync>
      <ButtonAsync variant="outline" onClickAsync={async () => { await simulateApiCall(); }}>Outline</ButtonAsync>
      <ButtonAsync variant="secondary" onClickAsync={async () => { await simulateApiCall(); }}>Secondary</ButtonAsync>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Works with all shadcn Button variants while adding async capabilities.',
      },
    },
  },
};