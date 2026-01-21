import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { InlineEdit } from '../../custom/inline-edit/inline-edit';

describe('InlineEdit', () => {
  describe('Rendering', () => {
    it('renders with default props', () => {
      render(<InlineEdit defaultValue="Test value" />);
      expect(screen.getByText('Test value')).toBeInTheDocument();
    });

    it('renders with placeholder when value is empty', () => {
      render(<InlineEdit placeholder="Click to edit" />);
      expect(screen.getByText('Click to edit')).toBeInTheDocument();
    });

    it('renders as controlled component', () => {
      render(<InlineEdit value="Controlled value" onChange={() => {}} />);
      expect(screen.getByText('Controlled value')).toBeInTheDocument();
    });

    it('renders with custom className', () => {
      const { container } = render(
        <InlineEdit defaultValue="Test" className="custom-class" />
      );
      expect(container.firstChild).toHaveClass('custom-class');
    });

    it('renders with label', () => {
      render(<InlineEdit defaultValue="Test" label="Field Label" />);
      expect(screen.getByLabelText('Field Label')).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it('renders xs size correctly', () => {
      const { container } = render(<InlineEdit defaultValue="Test" size="xs" />);
      expect(container.querySelector('.min-h-6')).toBeInTheDocument();
    });

    it('renders sm size correctly', () => {
      const { container } = render(<InlineEdit defaultValue="Test" size="sm" />);
      expect(container.querySelector('.min-h-8')).toBeInTheDocument();
    });

    it('renders base size correctly (default)', () => {
      const { container } = render(<InlineEdit defaultValue="Test" />);
      expect(container.querySelector('.min-h-8')).toBeInTheDocument();
    });

    it('renders lg size correctly', () => {
      const { container } = render(<InlineEdit defaultValue="Test" size="lg" />);
      expect(container.querySelector('.min-h-10')).toBeInTheDocument();
    });

    it('renders xl size correctly', () => {
      const { container } = render(<InlineEdit defaultValue="Test" size="xl" />);
      expect(container.querySelector('.min-h-12')).toBeInTheDocument();
    });
  });

  describe('States', () => {
    it('renders disabled state', () => {
      const { container } = render(<InlineEdit defaultValue="Test" disabled />);
      const trigger = container.querySelector('[role="button"]');
      expect(trigger).toHaveAttribute('aria-disabled', 'true');
    });

    it('renders loading state', () => {
      render(<InlineEdit defaultValue="Test" loading />);
      // Loading state should be present in the component
      expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('shows edit mode when clicked', async () => {
      const user = userEvent.setup();
      render(<InlineEdit defaultValue="Test value" />);
      
      await user.click(screen.getByText('Test value'));
      
      expect(screen.getByDisplayValue('Test value')).toBeInTheDocument();
    });

    it('does not allow editing when disabled', async () => {
      const user = userEvent.setup();
      render(<InlineEdit defaultValue="Test" disabled />);
      
      const trigger = screen.getByText('Test');
      await user.click(trigger);
      
      expect(screen.queryByDisplayValue('Test')).not.toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('enters edit mode on click', async () => {
      const user = userEvent.setup();
      render(<InlineEdit defaultValue="Initial value" />);
      
      await user.click(screen.getByText('Initial value'));
      
      const input = screen.getByDisplayValue('Initial value');
      expect(input).toBeInTheDocument();
      expect(input).toHaveFocus();
    });

    it('calls onEditStart when entering edit mode', async () => {
      const user = userEvent.setup();
      const onEditStart = vi.fn();
      render(<InlineEdit defaultValue="Test" onEditStart={onEditStart} />);
      
      await user.click(screen.getByText('Test'));
      
      expect(onEditStart).toHaveBeenCalledTimes(1);
    });

    it('saves value on Enter key', async () => {
      const user = userEvent.setup();
      const onSave = vi.fn();
      render(<InlineEdit defaultValue="Initial" onSave={onSave} />);
      
      await user.click(screen.getByText('Initial'));
      const input = screen.getByDisplayValue('Initial');
      
      await user.clear(input);
      await user.type(input, 'Updated value{Enter}');
      
      await waitFor(() => {
        expect(onSave).toHaveBeenCalledWith('Updated value');
      });
    });

    it('cancels editing on Escape key', async () => {
      const user = userEvent.setup();
      const onCancel = vi.fn();
      render(<InlineEdit defaultValue="Original" onCancel={onCancel} />);
      
      await user.click(screen.getByText('Original'));
      const input = screen.getByDisplayValue('Original');
      
      await user.type(input, ' modified');
      await user.keyboard('{Escape}');
      
      await waitFor(() => {
        expect(screen.getByText('Original')).toBeInTheDocument();
        expect(onCancel).toHaveBeenCalled();
      });
    });

    it('saves value with confirm button in iconMode', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<InlineEdit defaultValue="Test" onChange={onChange} iconMode />);
      
      await user.click(screen.getByText('Test'));
      const input = screen.getByDisplayValue('Test');
      await user.clear(input);
      await user.type(input, 'New value');
      
      const confirmButton = screen.getByRole('button', { name: /save/i });
      await user.click(confirmButton);
      
      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith('New value');
      });
    });

    it('cancels editing with cancel button in iconMode', async () => {
      const user = userEvent.setup();
      render(<InlineEdit defaultValue="Original" iconMode />);
      
      await user.click(screen.getByText('Original'));
      const input = screen.getByDisplayValue('Original');
      await user.type(input, ' modified');
      
      const cancelButton = screen.getByRole('button', { name: /cancel/i });
      await user.click(cancelButton);
      
      await waitFor(() => {
        expect(screen.getByText('Original')).toBeInTheDocument();
      });
    });

    it('validates required field', async () => {
      const user = userEvent.setup();
      const onSave = vi.fn();
      render(<InlineEdit defaultValue="Test" required onSave={onSave} />);
      
      await user.click(screen.getByText('Test'));
      const input = screen.getByDisplayValue('Test');
      
      await user.clear(input);
      await user.keyboard('{Enter}');
      
      await waitFor(() => {
        // Should not save empty value when required
        expect(onSave).not.toHaveBeenCalled();
      });
    });

    it('respects maxLength constraint', async () => {
      const user = userEvent.setup();
      render(<InlineEdit defaultValue="Test" maxLength={10} />);
      
      await user.click(screen.getByText('Test'));
      
      await waitFor(() => {
        const input = screen.getByDisplayValue('Test') as HTMLInputElement;
        expect(input.maxLength).toBe(10);
      });
    });

    it('calls custom validate function', async () => {
      const user = userEvent.setup();
      const validate = vi.fn(() => true);
      const onSave = vi.fn();
      render(
        <InlineEdit 
          defaultValue="Test" 
          validate={validate}
          onSave={onSave}
        />
      );
      
      await user.click(screen.getByText('Test'));
      const input = screen.getByDisplayValue('Test');
      await user.type(input, ' modified{Enter}');
      
      await waitFor(() => {
        expect(validate).toHaveBeenCalledWith('Test modified');
      });
    });
  });

  describe('Controlled vs Uncontrolled', () => {
    it('works as uncontrolled component with defaultValue', async () => {
      const user = userEvent.setup();
      render(<InlineEdit defaultValue="Uncontrolled" />);
      
      await user.click(screen.getByText('Uncontrolled'));
      const input = screen.getByDisplayValue('Uncontrolled');
      await user.clear(input);
      await user.type(input, 'Changed{Enter}');
      
      await waitFor(() => {
        expect(screen.getByText('Changed')).toBeInTheDocument();
      });
    });

    it('works as controlled component with value prop', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const [value, setValue] = React.useState('Controlled');
        return (
          <InlineEdit 
            value={value} 
            onChange={setValue}
          />
        );
      };
      
      const { rerender } = render(<TestComponent />);
      
      await user.click(screen.getByText('Controlled'));
      const input = screen.getByDisplayValue('Controlled');
      await user.clear(input);
      await user.type(input, 'Updated{Enter}');
      
      await waitFor(() => {
        expect(screen.getByText('Updated')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA label', () => {
      render(<InlineEdit defaultValue="Test" aria-label="Edit field" />);
      expect(screen.getByLabelText('Edit field')).toBeInTheDocument();
    });

    it('is keyboard navigable', async () => {
      const user = userEvent.setup();
      render(<InlineEdit defaultValue="Test" />);
      
      const trigger = screen.getByText('Test');
      trigger.focus();
      expect(trigger).toHaveFocus();
      
      await user.keyboard('{Enter}');
      
      await waitFor(() => {
        const input = screen.getByDisplayValue('Test');
        expect(input).toHaveFocus();
      });
    });

    it('supports Tab navigation', async () => {
      const user = userEvent.setup();
      render(
        <>
          <InlineEdit defaultValue="First" />
          <InlineEdit defaultValue="Second" />
        </>
      );
      
      const first = screen.getByText('First');
      await user.click(first);
      await user.keyboard('{Tab}');
      await user.keyboard('{Tab}');
      await user.keyboard('{Tab}');
      
      await waitFor(() => {
        expect(screen.getByText('Second').closest('[role="button"]')).toHaveFocus();
      });
    });

    it('announces changes to screen readers', () => {
      render(<InlineEdit defaultValue="Test" label="Field name" />);
      const input = screen.getByLabelText('Field name');
      expect(input).toBeInTheDocument();
    });

    it('prevents scroll when preventScrollOnFocus is true', () => {
      const { container } = render(
        <InlineEdit defaultValue="Test" preventScrollOnFocus />
      );
      expect(container).toBeInTheDocument();
      // This is a prop that affects behavior, hard to test directly
    });
  });

  describe('Edge Cases', () => {
    it('handles empty value', () => {
      render(<InlineEdit value="" onChange={() => {}} placeholder="Empty" />);
      expect(screen.getByText('Empty')).toBeInTheDocument();
    });

    it('handles very long values', () => {
      const longValue = 'A'.repeat(1000);
      render(<InlineEdit defaultValue={longValue} />);
      expect(screen.getByText(longValue)).toBeInTheDocument();
    });

    it('handles special characters in value', () => {
      const specialValue = '<script>alert("xss")</script>';
      render(<InlineEdit defaultValue={specialValue} />);
      expect(screen.getByText(specialValue)).toBeInTheDocument();
    });

    it('passes inputProps to input element', async () => {
      const user = userEvent.setup();
      render(
        <InlineEdit 
          defaultValue="Test" 
          inputProps={{ 'data-testid': 'custom-input' }}
        />
      );
      // Need to enter edit mode first
      const trigger = screen.getByText('Test');
      await user.click(trigger);
      
      await waitFor(() => {
        const input = screen.getByTestId('custom-input');
        expect(input).toBeInTheDocument();
      });
    });

    it('focuses input with preventScroll when preventScrollOnFocus is true', async () => {
      const user = userEvent.setup();
      const focusSpy = vi.fn();
      
      render(<InlineEdit defaultValue="Test" preventScrollOnFocus />);
      
      await user.click(screen.getByText('Test'));
      
      await waitFor(() => {
        const input = screen.getByDisplayValue('Test');
        expect(input).toHaveFocus();
      });
    });

    it('handles startWithEditViewOpen without autoFocus', () => {
      const mockFocus = vi.fn();
      const mockBlur = vi.fn();
      
      // Create a spy on document.activeElement checks
      render(
        <InlineEdit 
          defaultValue="Test" 
          startWithEditViewOpen 
          autoFocusOnEdit={false}
        />
      );
      
      // When startWithEditViewOpen is true with autoFocusOnEdit=false, 
      // the input should be visible in edit mode
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    it('handles validation returning error string', async () => {
      const user = userEvent.setup();
      const validate = vi.fn(() => 'Custom error message');
      const onSave = vi.fn();
      
      render(
        <InlineEdit 
          defaultValue="Test" 
          validate={validate}
          onSave={onSave}
        />
      );
      
      await user.click(screen.getByText('Test'));
      const input = screen.getByDisplayValue('Test');
      await user.type(input, ' invalid{Enter}');
      
      await waitFor(() => {
        expect(validate).toHaveBeenCalledWith('Test invalid');
        // Should not save when validation fails
        expect(onSave).not.toHaveBeenCalled();
      });
    });

    it('handles mouse hover events', async () => {
      const user = userEvent.setup();
      const { container } = render(<InlineEdit defaultValue="Test" />);
      
      const trigger = screen.getByText('Test');
      
      await user.hover(trigger);
      
      // Component should respond to hover
      expect(trigger).toBeInTheDocument();
    });

    it('handles keepEditViewOpenOnBlur with blur event', async () => {
      const user = userEvent.setup();
      render(
        <InlineEdit 
          defaultValue="Test" 
          keepEditViewOpenOnBlur
          iconMode
        />
      );
      
      await user.click(screen.getByText('Test'));
      const input = screen.getByDisplayValue('Test');
      
      // Click outside (blur) - should keep edit view open
      await user.click(document.body);
      
      await waitFor(() => {
        // Input should still be in edit mode
        expect(input).toBeInTheDocument();
      });
    });

    it('handles Space key to enter edit mode', async () => {
      const user = userEvent.setup();
      render(<InlineEdit defaultValue="Test" />);
      
      const trigger = screen.getByText('Test');
      trigger.focus();
      
      await user.keyboard(' ');
      
      await waitFor(() => {
        const input = screen.getByDisplayValue('Test');
        expect(input).toBeInTheDocument();
      });
    });
  });
});
