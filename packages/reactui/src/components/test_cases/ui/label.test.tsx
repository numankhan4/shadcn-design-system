import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { Label } from '../../ui/label';

describe('Label Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<Label>Test Label</Label>);
      expect(screen.getByText('Test Label')).toBeInTheDocument();
    });

    it('renders with children text', () => {
      render(<Label>Email Address</Label>);
      expect(screen.getByText('Email Address')).toBeInTheDocument();
    });

    it('renders with data-slot attribute', () => {
      render(<Label data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveAttribute('data-slot', 'label');
    });

    it('renders as a label element', () => {
      const { container } = render(<Label>Test</Label>);
      const label = container.querySelector('label');
      expect(label).toBeInTheDocument();
    });

    it('renders with htmlFor attribute', () => {
      render(<Label htmlFor="email-input">Email</Label>);
      const label = screen.getByText('Email');
      expect(label).toHaveAttribute('for', 'email-input');
    });

    it('renders with complex children', () => {
      render(
        <Label>
          <span>Required</span>
          <span className="text-destructive">*</span>
        </Label>
      );
      expect(screen.getByText('Required')).toBeInTheDocument();
      expect(screen.getByText('*')).toBeInTheDocument();
    });
  });

  describe('Associations', () => {
    it('associates with input using htmlFor', () => {
      render(
        <div>
          <Label htmlFor="username">Username</Label>
          <input id="username" type="text" />
        </div>
      );
      const label = screen.getByText('Username');
      const input = screen.getByRole('textbox');
      expect(label).toHaveAttribute('for', 'username');
      expect(input).toHaveAttribute('id', 'username');
    });

    it('clicking label focuses associated input', async () => {
      const user = userEvent.setup();
      render(
        <div>
          <Label htmlFor="email">Email</Label>
          <input id="email" type="email" />
        </div>
      );
      const label = screen.getByText('Email');
      const input = screen.getByRole('textbox');

      await user.click(label);

      expect(input).toHaveFocus();
    });

    it('wraps input element directly', () => {
      render(
        <Label>
          Username
          <input type="text" />
        </Label>
      );
      const input = screen.getByRole('textbox');
      const label = input.closest('label');
      expect(label).toBeInTheDocument();
      expect(label).toHaveTextContent('Username');
    });

    it('clicking wrapped label focuses nested input', async () => {
      const user = userEvent.setup();
      render(
        <Label>
          Password
          <input type="password" />
        </Label>
      );
      const label = screen.getByText('Password');
      const input = screen.getByLabelText('Password');

      await user.click(label);

      expect(input).toHaveFocus();
    });
  });

  describe('States', () => {
    it('applies disabled styles when group is disabled', () => {
      render(
        <div data-disabled="true">
          <Label data-testid="label">Disabled Label</Label>
        </div>
      );
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('group-data-[disabled=true]:pointer-events-none', 'group-data-[disabled=true]:opacity-50');
    });

    it('applies peer-disabled styles', () => {
      render(
        <div>
          <input disabled className="peer" />
          <Label data-testid="label">Disabled Input Label</Label>
        </div>
      );
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('peer-disabled:cursor-not-allowed', 'peer-disabled:opacity-50');
    });

    it('does not focus input when label is in disabled group', async () => {
      const user = userEvent.setup();
      render(
        <div data-disabled="true">
          <Label htmlFor="disabled-input">Disabled</Label>
          <input id="disabled-input" disabled />
        </div>
      );
      const label = screen.getByText('Disabled');
      const input = screen.getByRole('textbox');

      await user.click(label);

      expect(input).not.toHaveFocus();
    });
  });

  describe('User Interactions', () => {
    it('triggers input focus on click', async () => {
      const user = userEvent.setup();
      render(
        <div>
          <Label htmlFor="click-input">Click Me</Label>
          <input id="click-input" type="text" />
        </div>
      );
      const label = screen.getByText('Click Me');
      const input = screen.getByRole('textbox');

      await user.click(label);

      expect(input).toHaveFocus();
    });

    it('triggers checkbox toggle on click', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(
        <div>
          <Label htmlFor="terms">Accept Terms</Label>
          <input id="terms" type="checkbox" onChange={handleChange} />
        </div>
      );
      const label = screen.getByText('Accept Terms');
      const checkbox = screen.getByRole('checkbox');

      await user.click(label);

      expect(checkbox).toBeChecked();
      expect(handleChange).toHaveBeenCalled();
    });

    it('works with custom onClick handler', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<Label onClick={handleClick}>Clickable Label</Label>);
      const label = screen.getByText('Clickable Label');

      await user.click(label);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('prevents text selection with select-none class', () => {
      render(<Label data-testid="label">Non-selectable Text</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('select-none');
    });
  });

  describe('Accessibility', () => {
    it('provides accessible name for associated input', () => {
      render(
        <div>
          <Label htmlFor="accessible-input">Full Name</Label>
          <input id="accessible-input" type="text" />
        </div>
      );
      const input = screen.getByLabelText('Full Name');
      expect(input).toBeInTheDocument();
    });

    it('supports aria-label for screen readers', () => {
      render(
        <Label aria-label="Custom accessible label" data-testid="label">
          Visual Label
        </Label>
      );
      const label = screen.getByTestId('label');
      expect(label).toHaveAttribute('aria-label', 'Custom accessible label');
    });

    it('supports aria-describedby for additional context', () => {
      render(
        <div>
          <Label htmlFor="password" aria-describedby="password-hint">
            Password
          </Label>
          <input id="password" type="password" aria-describedby="password-hint" />
          <span id="password-hint">Must be at least 8 characters</span>
        </div>
      );
      const label = screen.getByText('Password');
      expect(label).toHaveAttribute('aria-describedby', 'password-hint');
    });

    it('associates with input for screen readers', () => {
      render(
        <div>
          <Label htmlFor="sr-input">Screen Reader Label</Label>
          <input id="sr-input" type="text" />
        </div>
      );
      // Screen readers will announce "Screen Reader Label" when input is focused
      const input = screen.getByLabelText('Screen Reader Label');
      expect(input).toBeInTheDocument();
    });

    it('works with required inputs', () => {
      render(
        <div>
          <Label htmlFor="required-input">
            Required Field
            <span aria-label="required">*</span>
          </Label>
          <input id="required-input" type="text" required />
        </div>
      );
      const label = screen.getByText(/Required Field/);
      const input = screen.getByLabelText(/Required Field/);
      expect(input).toHaveAttribute('required');
      expect(label).toBeInTheDocument();
    });

    it('supports multiple labels for same input', () => {
      render(
        <div>
          <Label htmlFor="multi-label">First Label</Label>
          <Label htmlFor="multi-label">Second Label</Label>
          <input id="multi-label" type="text" />
        </div>
      );
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('id', 'multi-label');
    });
  });

  describe('Custom Styling', () => {
    it('applies custom className', () => {
      render(<Label className="custom-label-class" data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('custom-label-class');
    });

    it('merges custom className with default classes', () => {
      render(<Label className="my-label" data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('my-label');
      expect(label).toHaveClass('flex', 'items-center', 'gap-2');
    });

    it('applies default layout classes', () => {
      render(<Label data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('flex', 'items-center', 'gap-2');
    });

    it('applies default text styling classes', () => {
      render(<Label data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('text-sm', 'leading-none', 'font-medium');
    });

    it('applies select-none for user interaction', () => {
      render(<Label data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('select-none');
    });

    it('applies group disabled state classes', () => {
      render(<Label data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('group-data-[disabled=true]:pointer-events-none', 'group-data-[disabled=true]:opacity-50');
    });

    it('applies peer disabled state classes', () => {
      render(<Label data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('peer-disabled:cursor-not-allowed', 'peer-disabled:opacity-50');
    });

    it('supports inline styles', () => {
      render(
        <Label style={{ color: 'red', fontSize: '16px' }} data-testid="label">
          Styled Label
        </Label>
      );
      const label = screen.getByTestId('label');
      expect(label).toHaveAttribute('style');
      expect(label.style.color).toBe('red');
      expect(label.style.fontSize).toBe('16px');
    });

    it('applies gap between items', () => {
      render(<Label data-testid="label">Test</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('gap-2');
    });
  });

  describe('Edge Cases', () => {
    it('handles empty label gracefully', () => {
      render(<Label data-testid="label" />);
      const label = screen.getByTestId('label');
      expect(label).toBeInTheDocument();
      expect(label).toBeEmptyDOMElement();
    });

    it('forwards ref correctly', () => {
      const ref = React.createRef<HTMLLabelElement>();
      render(<Label ref={ref}>Test</Label>);
      expect(ref.current).toBeInstanceOf(HTMLLabelElement);
    });

    it('forwards additional HTML attributes', () => {
      render(
        <Label data-testid="label" id="my-label" title="Tooltip text">
          Test
        </Label>
      );
      const label = screen.getByTestId('label');
      expect(label).toHaveAttribute('id', 'my-label');
      expect(label).toHaveAttribute('title', 'Tooltip text');
    });

    it('handles very long text content', () => {
      const longText = 'This is a very long label text that might wrap to multiple lines and should still work correctly with all the styling and functionality';
      render(<Label data-testid="label">{longText}</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveTextContent(longText);
    });

    it('handles special characters in text', () => {
      const specialText = 'Label with & < > " \'';
      render(<Label data-testid="label">{specialText}</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveTextContent(specialText);
    });

    it('works without htmlFor attribute', () => {
      render(<Label data-testid="label">Standalone Label</Label>);
      const label = screen.getByTestId('label');
      expect(label).not.toHaveAttribute('for');
      expect(label).toBeInTheDocument();
    });

    it('handles multiple clicks', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<Label onClick={handleClick}>Clickable</Label>);
      const label = screen.getByText('Clickable');

      await user.click(label);
      await user.click(label);
      await user.click(label);

      expect(handleClick).toHaveBeenCalledTimes(3);
    });

    it('works with form elements', () => {
      render(
        <form>
          <Label htmlFor="form-input">Form Label</Label>
          <input id="form-input" type="text" />
        </form>
      );
      const input = screen.getByLabelText('Form Label');
      expect(input).toBeInTheDocument();
    });

    it('handles nested elements with event propagation', async () => {
      const user = userEvent.setup();
      const labelClick = vi.fn();
      const spanClick = vi.fn();
      render(
        <Label onClick={labelClick} data-testid="label">
          <span onClick={spanClick}>Click me</span>
        </Label>
      );
      const span = screen.getByText('Click me');

      await user.click(span);

      expect(spanClick).toHaveBeenCalledTimes(1);
      expect(labelClick).toHaveBeenCalledTimes(1); // Event bubbles up
    });

    it('maintains functionality with dynamic children', () => {
      const { rerender } = render(
        <Label htmlFor="dynamic-input">Initial Text</Label>
      );
      expect(screen.getByText('Initial Text')).toBeInTheDocument();

      rerender(<Label htmlFor="dynamic-input">Updated Text</Label>);
      expect(screen.getByText('Updated Text')).toBeInTheDocument();
      expect(screen.queryByText('Initial Text')).not.toBeInTheDocument();
    });
  });

  describe('Form Integration', () => {
    it('works with checkbox inputs', async () => {
      const user = userEvent.setup();
      render(
        <div>
          <input type="checkbox" id="checkbox-1" className="peer" />
          <Label htmlFor="checkbox-1">Checkbox Label</Label>
        </div>
      );
      const label = screen.getByText('Checkbox Label');
      const checkbox = screen.getByRole('checkbox');

      await user.click(label);

      expect(checkbox).toBeChecked();
    });

    it('works with radio inputs', async () => {
      const user = userEvent.setup();
      render(
        <div>
          <input type="radio" id="radio-1" name="option" className="peer" />
          <Label htmlFor="radio-1">Radio Label</Label>
        </div>
      );
      const label = screen.getByText('Radio Label');
      const radio = screen.getByRole('radio');

      await user.click(label);

      expect(radio).toBeChecked();
    });

    it('works with textarea elements', () => {
      render(
        <div>
          <Label htmlFor="textarea-1">Message</Label>
          <textarea id="textarea-1" />
        </div>
      );
      const textarea = screen.getByLabelText('Message');
      expect(textarea).toBeInTheDocument();
    });

    it('works with select elements', () => {
      render(
        <div>
          <Label htmlFor="select-1">Choose Option</Label>
          <select id="select-1">
            <option>Option 1</option>
            <option>Option 2</option>
          </select>
        </div>
      );
      const select = screen.getByLabelText('Choose Option');
      expect(select).toBeInTheDocument();
    });
  });

  describe('Layout Patterns', () => {
    it('supports horizontal layout with gap', () => {
      render(
        <Label data-testid="label">
          <span>Icon</span>
          <span>Text</span>
        </Label>
      );
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('flex', 'items-center', 'gap-2');
    });

    it('centers items vertically', () => {
      render(<Label data-testid="label">Centered Content</Label>);
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('items-center');
    });

    it('supports custom gap override', () => {
      render(
        <Label className="gap-4" data-testid="label">
          Custom Gap
        </Label>
      );
      const label = screen.getByTestId('label');
      expect(label).toHaveClass('gap-4');
    });
  });
});

/**
 * Test Coverage Summary
 * =====================
 * 
 * ✅ Rendering (6 tests)
 *    - Renders without crashing
 *    - Renders with children text
 *    - Renders with data-slot attribute
 *    - Renders as a label element
 *    - Renders with htmlFor attribute
 *    - Renders with complex children
 * 
 * ✅ Associations (4 tests)
 *    - Associates with input using htmlFor
 *    - Clicking label focuses associated input
 *    - Wraps input element directly
 *    - Clicking wrapped label focuses nested input
 * 
 * ✅ States (3 tests)
 *    - Applies disabled styles when group is disabled
 *    - Applies peer-disabled styles
 *    - Does not focus input when label is in disabled group
 * 
 * ✅ User Interactions (5 tests)
 *    - Triggers input focus on click
 *    - Triggers checkbox toggle on click
 *    - Works with custom onClick handler
 *    - Prevents text selection with select-none class
 * 
 * ✅ Accessibility (6 tests)
 *    - Provides accessible name for associated input
 *    - Supports aria-label for screen readers
 *    - Supports aria-describedby for additional context
 *    - Associates with input for screen readers
 *    - Works with required inputs
 *    - Supports multiple labels for same input
 * 
 * ✅ Custom Styling (9 tests)
 *    - Applies custom className
 *    - Merges custom className with default classes
 *    - Applies default layout classes
 *    - Applies default text styling classes
 *    - Applies select-none for user interaction
 *    - Applies group disabled state classes
 *    - Applies peer disabled state classes
 *    - Supports inline styles
 *    - Applies gap between items
 * 
 * ✅ Edge Cases (10 tests)
 *    - Handles empty label gracefully
 *    - Forwards ref correctly
 *    - Forwards additional HTML attributes
 *    - Handles very long text content
 *    - Handles special characters in text
 *    - Works without htmlFor attribute
 *    - Handles multiple clicks
 *    - Works with form elements
 *    - Handles nested elements with event propagation
 *    - Maintains functionality with dynamic children
 * 
 * ✅ Form Integration (4 tests)
 *    - Works with checkbox inputs
 *    - Works with radio inputs
 *    - Works with textarea elements
 *    - Works with select elements
 * 
 * ✅ Layout Patterns (3 tests)
 *    - Supports horizontal layout with gap
 *    - Centers items vertically
 *    - Supports custom gap override
 * 
 * Total Tests: 50
 * Coverage Target: 95%+
 */
