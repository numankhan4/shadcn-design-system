import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
  useFormField,
} from '../../ui/form';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';

// Test component wrapper for form testing
function TestFormComponent() {
  const form = useForm({
    defaultValues: {
      username: '',
      email: '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => {})}>
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Enter username" {...field} />
              </FormControl>
              <FormDescription>This is your public username.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}

// Test component with validation
function TestFormWithValidation() {
  const form = useForm({
    defaultValues: {
      email: '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => {})}>
        <FormField
          control={form.control}
          name="email"
          rules={{ required: 'Email is required' }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Enter email" {...field} />
              </FormControl>
              <FormDescription>Your email address.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}

// Test component for useFormField hook
function TestFormFieldHook() {
  const form = useForm({
    defaultValues: {
      test: '',
    },
  });

  function FieldInfo() {
    const fieldInfo = useFormField();
    return <div data-testid="field-info">{fieldInfo.name}</div>;
  }

  return (
    <Form {...form}>
      <FormField
        control={form.control}
        name="test"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Test</FormLabel>
            <FormControl>
              <Input {...field} />
            </FormControl>
            <FieldInfo />
          </FormItem>
        )}
      />
    </Form>
  );
}

// Helper component for custom description test
function TestCustomDescription() {
  const form = useForm({ defaultValues: { test: '' } });

  return (
    <Form {...form}>
      <FormField
        control={form.control}
        name="test"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input {...field} />
            </FormControl>
            <FormDescription className="custom-desc">Custom</FormDescription>
          </FormItem>
        )}
      />
    </Form>
  );
}

// Helper component for custom children message test
function TestCustomMessageChildren() {
  const form = useForm({ defaultValues: { test: '' } });

  return (
    <Form {...form}>
      <FormField
        control={form.control}
        name="test"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input {...field} />
            </FormControl>
            <FormMessage>Custom message</FormMessage>
          </FormItem>
        )}
      />
    </Form>
  );
}

// Helper component for error priority test
function TestMessageErrorPriority() {
  const form = useForm({ defaultValues: { test: '' } });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => {})}>
        <FormField
          control={form.control}
          name="test"
          rules={{ required: 'Field required' }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage>Custom message</FormMessage>
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}

// Helper component for form submission test
function TestFormSubmission({ onSubmit }: { onSubmit: () => void }) {
  const form = useForm({ defaultValues: { test: '' } });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="test"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}

// Helper component for validation prevention test
function TestValidationPrevention({ onSubmit }: { onSubmit: () => void }) {
  const form = useForm({ defaultValues: { test: '' } });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="test"
          rules={{ required: 'Required' }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}

// Helper component for valid data submission test
function TestValidSubmission({ onSubmit }: { onSubmit: (data: any) => void }) {
  const form = useForm({ defaultValues: { test: '' } });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="test"
          rules={{ required: 'Required' }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="Test input" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}

// Helper component for multiple fields test
function TestMultipleFields() {
  const form = useForm({
    defaultValues: {
      field1: '',
      field2: '',
    },
  });

  return (
    <Form {...form}>
      <FormField
        control={form.control}
        name="field1"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input placeholder="Field 1" {...field} />
            </FormControl>
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="field2"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input placeholder="Field 2" {...field} />
            </FormControl>
          </FormItem>
        )}
      />
    </Form>
  );
}

// Helper component for multiple field validation test
function TestMultipleFieldsValidation() {
  const form = useForm({
    defaultValues: {
      field1: '',
      field2: '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => {})}>
        <FormField
          control={form.control}
          name="field1"
          rules={{ required: 'Field 1 required' }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="Field 1" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="field2"
          rules={{ required: 'Field 2 required' }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="Field 2" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}

// Helper component for empty form test
function TestEmptyForm() {
  const form = useForm();
  return <Form {...form} />;
}

// Helper component for form without items test
function TestFormWithoutItems() {
  const form = useForm({ defaultValues: { test: '' } });

  return (
    <Form {...form}>
      <FormField
        control={form.control}
        name="test"
        render={({ field }) => <Input {...field} />}
      />
    </Form>
  );
}

// Helper component for undefined error message test
function TestUndefinedErrorMessage() {
  const form = useForm({ defaultValues: { test: '' } });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => {})}>
        <FormField
          control={form.control}
          name="test"
          rules={{ required: true }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}

describe('Form Component', () => {
  describe('FormItem', () => {
    it('renders without crashing', () => {
      const { container } = render(
        <FormItem>
          <p>Form item content</p>
        </FormItem>
      );

      const formItem = container.querySelector('[data-slot="form-item"]');
      expect(formItem).toBeInTheDocument();
    });

    it('applies data-slot attribute', () => {
      const { container } = render(<FormItem>Content</FormItem>);

      const formItem = container.querySelector('[data-slot="form-item"]');
      expect(formItem).toBeInTheDocument();
    });

    it('applies default grid gap classes', () => {
      const { container } = render(<FormItem>Content</FormItem>);

      const formItem = container.querySelector('[data-slot="form-item"]');
      expect(formItem).toHaveClass('grid');
      expect(formItem).toHaveClass('gap-2');
    });

    it('accepts custom className', () => {
      const { container } = render(<FormItem className="custom-class">Content</FormItem>);

      const formItem = container.querySelector('[data-slot="form-item"]');
      expect(formItem).toHaveClass('custom-class');
      expect(formItem).toHaveClass('grid');
    });

    it('renders children correctly', () => {
      render(
        <FormItem>
          <span data-testid="child">Child content</span>
        </FormItem>
      );

      expect(screen.getByTestId('child')).toBeInTheDocument();
    });

    it('forwards additional props', () => {
      const { container } = render(
        <FormItem data-testid="form-item-test">Content</FormItem>
      );

      const formItem = container.querySelector('[data-testid="form-item-test"]');
      expect(formItem).toBeInTheDocument();
    });
  });

  describe('FormLabel', () => {
    it('renders label text', () => {
      render(<TestFormComponent />);

      expect(screen.getByText('Username')).toBeInTheDocument();
    });

    it('applies data-slot attribute', () => {
      const { container } = render(<TestFormComponent />);

      const label = container.querySelector('[data-slot="form-label"]');
      expect(label).toBeInTheDocument();
    });

    it('has data-error attribute when no error', () => {
      const { container } = render(<TestFormComponent />);

      const label = container.querySelector('[data-slot="form-label"]');
      expect(label).toHaveAttribute('data-error', 'false');
    });

    it('links to form control with htmlFor', () => {
      const { container } = render(<TestFormComponent />);

      const label = container.querySelector('[data-slot="form-label"]');
      const input = screen.getByPlaceholderText('Enter username');
      
      expect(label).toHaveAttribute('for');
      expect(input).toHaveAttribute('id');
    });

    it('applies destructive text color class on error', async () => {
      const { container } = render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        const label = container.querySelector('[data-slot="form-label"]');
        expect(label).toHaveAttribute('data-error', 'true');
        expect(label).toHaveClass('data-[error=true]:text-destructive');
      });
    });
  });

  describe('FormControl', () => {
    it('renders form control', () => {
      render(<TestFormComponent />);

      const input = screen.getByPlaceholderText('Enter username');
      expect(input).toBeInTheDocument();
    });

    it('has proper id attribute', () => {
      render(<TestFormComponent />);

      const input = screen.getByPlaceholderText('Enter username');
      expect(input).toHaveAttribute('id');
      expect(input.id).toContain('form-item');
    });

    it('has aria-describedby attribute', () => {
      render(<TestFormComponent />);

      const input = screen.getByPlaceholderText('Enter username');
      expect(input).toHaveAttribute('aria-describedby');
    });

    it('links to description with aria-describedby', () => {
      const { container } = render(<TestFormComponent />);

      const input = screen.getByPlaceholderText('Enter username');
      const description = container.querySelector('[data-slot="form-description"]');
      
      const ariaDescribedBy = input.getAttribute('aria-describedby');
      expect(ariaDescribedBy).toContain(description?.id || '');
    });

    it('has aria-invalid false when no error', () => {
      render(<TestFormComponent />);

      const input = screen.getByPlaceholderText('Enter username');
      expect(input).toHaveAttribute('aria-invalid', 'false');
    });

    it('has aria-invalid true when error exists', async () => {
      render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        const input = screen.getByPlaceholderText('Enter email');
        expect(input).toHaveAttribute('aria-invalid', 'true');
      });
    });

    it('includes message id in aria-describedby when error exists', async () => {
      const { container } = render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        const input = screen.getByPlaceholderText('Enter email');
        const message = container.querySelector('[data-slot="form-message"]');
        const ariaDescribedBy = input.getAttribute('aria-describedby');
        
        expect(ariaDescribedBy).toContain(message?.id || '');
      });
    });
  });

  describe('FormDescription', () => {
    it('renders description text', () => {
      render(<TestFormComponent />);

      expect(screen.getByText('This is your public username.')).toBeInTheDocument();
    });

    it('applies data-slot attribute', () => {
      const { container } = render(<TestFormComponent />);

      const description = container.querySelector('[data-slot="form-description"]');
      expect(description).toBeInTheDocument();
    });

    it('has unique id attribute', () => {
      const { container } = render(<TestFormComponent />);

      const description = container.querySelector('[data-slot="form-description"]');
      expect(description).toHaveAttribute('id');
      expect(description?.id).toContain('form-item-description');
    });

    it('applies default text styling classes', () => {
      const { container } = render(<TestFormComponent />);

      const description = container.querySelector('[data-slot="form-description"]');
      expect(description).toHaveClass('text-muted-foreground');
      expect(description).toHaveClass('text-sm');
    });

    it('accepts custom className', () => {
      const { container } = render(<TestCustomDescription />);

      const description = container.querySelector('[data-slot="form-description"]');
      expect(description).toHaveClass('custom-desc');
      expect(description).toHaveClass('text-sm');
    });
  });

  describe('FormMessage', () => {
    it('does not render when no error', () => {
      const { container } = render(<TestFormComponent />);

      const message = container.querySelector('[data-slot="form-message"]');
      expect(message).not.toBeInTheDocument();
    });

    it('renders error message when validation fails', async () => {
      render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Email is required')).toBeInTheDocument();
      });
    });

    it('applies data-slot attribute when error exists', async () => {
      const { container } = render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        const message = container.querySelector('[data-slot="form-message"]');
        expect(message).toBeInTheDocument();
      });
    });

    it('has unique id attribute', async () => {
      const { container } = render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        const message = container.querySelector('[data-slot="form-message"]');
        expect(message).toHaveAttribute('id');
        expect(message?.id).toContain('form-item-message');
      });
    });

    it('applies destructive text color class', async () => {
      const { container } = render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        const message = container.querySelector('[data-slot="form-message"]');
        expect(message).toHaveClass('text-destructive');
        expect(message).toHaveClass('text-sm');
      });
    });

    it('renders custom children when provided and no error', () => {
      render(<TestCustomMessageChildren />);

      expect(screen.getByText('Custom message')).toBeInTheDocument();
    });

    it('prioritizes error message over children', async () => {
      render(<TestMessageErrorPriority />);
      const user = userEvent.setup();

      await user.click(screen.getByText('Submit'));

      await waitFor(() => {
        expect(screen.getByText('Field required')).toBeInTheDocument();
        expect(screen.queryByText('Custom message')).not.toBeInTheDocument();
      });
    });
  });

  describe('FormField', () => {
    it('renders field with controller', () => {
      render(<TestFormComponent />);

      const input = screen.getByPlaceholderText('Enter username');
      expect(input).toBeInTheDocument();
    });

    it('handles field value changes', async () => {
      render(<TestFormComponent />);
      const user = userEvent.setup();

      const input = screen.getByPlaceholderText('Enter username');
      await user.type(input, 'testuser');

      expect(input).toHaveValue('testuser');
    });

    it('integrates with react-hook-form validation', async () => {
      render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Email is required')).toBeInTheDocument();
      });
    });

    it('clears error when valid input provided', async () => {
      render(<TestFormWithValidation />);
      const user = userEvent.setup();

      const submitButton = screen.getByText('Submit');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Email is required')).toBeInTheDocument();
      });

      const input = screen.getByPlaceholderText('Enter email');
      await user.type(input, 'test@example.com');

      await waitFor(() => {
        expect(screen.queryByText('Email is required')).not.toBeInTheDocument();
      });
    });
  });

  describe('useFormField Hook', () => {
    it('provides field context information', () => {
      render(<TestFormFieldHook />);

      expect(screen.getByTestId('field-info')).toHaveTextContent('test');
    });

    it('throws error when used outside FormField', () => {
      // Suppress console.error for this test
      const originalError = console.error;
      console.error = vi.fn();

      function InvalidComponent() {
        useFormField();
        return null;
      }

      expect(() => render(<InvalidComponent />)).toThrow();

      console.error = originalError;
    });
  });

  describe('Form Integration', () => {
    it('renders complete form structure', () => {
      const { container } = render(<TestFormComponent />);

      expect(container.querySelector('[data-slot="form-item"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="form-label"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="form-description"]')).toBeInTheDocument();
    });

    it('handles form submission', async () => {
      const handleSubmit = vi.fn();
      render(<TestFormSubmission onSubmit={handleSubmit} />);

      const user = userEvent.setup();
      await user.click(screen.getByText('Submit'));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalled();
      });
    });

    it('prevents submission when validation fails', async () => {
      const handleSubmit = vi.fn();
      render(<TestValidationPrevention onSubmit={handleSubmit} />);

      const user = userEvent.setup();
      await user.click(screen.getByText('Submit'));

      await waitFor(() => {
        expect(screen.getByText('Required')).toBeInTheDocument();
      });

      expect(handleSubmit).not.toHaveBeenCalled();
    });

    it('submits successfully with valid data', async () => {
      const handleSubmit = vi.fn();
      render(<TestValidSubmission onSubmit={handleSubmit} />);

      const user = userEvent.setup();
      const input = screen.getByPlaceholderText('Test input');
      await user.type(input, 'valid data');
      await user.click(screen.getByText('Submit'));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith(
          expect.objectContaining({ test: 'valid data' }),
          expect.anything()
        );
      });
    });
  });

  describe('Multiple Fields', () => {
    it('handles multiple form fields independently', async () => {
      render(<TestMultipleFields />);

      const user = userEvent.setup();
      const input1 = screen.getByPlaceholderText('Field 1');
      const input2 = screen.getByPlaceholderText('Field 2');

      await user.type(input1, 'value1');
      await user.type(input2, 'value2');

      expect(input1).toHaveValue('value1');
      expect(input2).toHaveValue('value2');
    });

    it('validates multiple fields independently', async () => {
      render(<TestMultipleFieldsValidation />);

      const user = userEvent.setup();
      await user.click(screen.getByText('Submit'));

      await waitFor(() => {
        expect(screen.getByText('Field 1 required')).toBeInTheDocument();
        expect(screen.getByText('Field 2 required')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('properly links label, control, and description', () => {
      const { container } = render(<TestFormComponent />);

      const label = container.querySelector('[data-slot="form-label"]');
      const input = screen.getByPlaceholderText('Enter username');
      const description = container.querySelector('[data-slot="form-description"]');

      expect(label?.getAttribute('for')).toBe(input.id);
      expect(input.getAttribute('aria-describedby')).toContain(description?.id || '');
    });

    it('announces errors to screen readers', async () => {
      const { container } = render(<TestFormWithValidation />);
      const user = userEvent.setup();

      await user.click(screen.getByText('Submit'));

      await waitFor(() => {
        const input = screen.getByPlaceholderText('Enter email');
        const message = container.querySelector('[data-slot="form-message"]');
        
        expect(input).toHaveAttribute('aria-invalid', 'true');
        expect(input.getAttribute('aria-describedby')).toContain(message?.id || '');
      });
    });
  });

  describe('Edge Cases', () => {
    it('handles empty form', () => {
      const { container } = render(<TestEmptyForm />);

      expect(container).toBeInTheDocument();
    });

    it('handles form without FormItems', () => {
      render(<TestFormWithoutItems />);

      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    it('handles form with boolean validation rule', async () => {
      const { container } = render(<TestUndefinedErrorMessage />);

      const user = userEvent.setup();
      await user.click(screen.getByText('Submit'));

      await waitFor(() => {
        const input = screen.getByRole('textbox');
        // When required: true without message, form is still invalid
        expect(input).toHaveAttribute('aria-invalid', 'true');
      });
    });
  });
});
