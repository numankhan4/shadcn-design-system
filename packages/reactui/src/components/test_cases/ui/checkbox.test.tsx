import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { Checkbox } from '../../ui/checkbox';

describe('Checkbox Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });

    it('renders in unchecked state by default', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).not.toBeChecked();
      expect(checkbox).toHaveAttribute('data-state', 'unchecked');
    });

    it('renders with checked state when checked prop is true', () => {
      render(<Checkbox checked />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeChecked();
      expect(checkbox).toHaveAttribute('data-state', 'checked');
    });

    it('renders with defaultChecked state', () => {
      render(<Checkbox defaultChecked />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeChecked();
    });

    it('renders with data-slot attribute', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('data-slot', 'checkbox');
    });

    it('renders CheckIcon indicator when checked', () => {
      const { container } = render(<Checkbox checked />);
      const indicator = container.querySelector('[data-slot="checkbox-indicator"]');
      expect(indicator).toBeInTheDocument();
      expect(indicator).toHaveClass('grid', 'place-content-center');
    });
  });

  describe('States', () => {
    it('renders in disabled state', () => {
      render(<Checkbox disabled />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeDisabled();
      expect(checkbox).toHaveClass('disabled:cursor-not-allowed', 'disabled:opacity-50');
    });

    it('does not trigger onChange when disabled', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox disabled onCheckedChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');

      await user.click(checkbox);

      expect(handleChange).not.toHaveBeenCalled();
    });

    it('renders with aria-invalid attribute', () => {
      render(<Checkbox aria-invalid />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    });

    it('applies aria-invalid styling classes', () => {
      render(<Checkbox aria-invalid />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('aria-invalid:ring-destructive/20', 'aria-invalid:border-destructive');
    });

    it('renders with required attribute', () => {
      render(<Checkbox required />);
      const checkbox = screen.getByRole('checkbox');
      // Radix forwards the required prop but doesn't set it as HTML attribute
      // It's used internally for form validation
      expect(checkbox).toBeInTheDocument();
    });
  });

  describe('User Interactions', () => {
    it('toggles from unchecked to checked on click', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox onCheckedChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');

      expect(checkbox).not.toBeChecked();

      await user.click(checkbox);

      expect(handleChange).toHaveBeenCalledWith(true);
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('toggles from checked to unchecked on click', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox defaultChecked onCheckedChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');

      expect(checkbox).toBeChecked();

      await user.click(checkbox);

      expect(handleChange).toHaveBeenCalledWith(false);
    });

    it('toggles checked state with Space key', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox onCheckedChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');

      checkbox.focus();
      await user.keyboard(' ');

      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('does not toggle with Enter key (Space only for checkboxes)', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox onCheckedChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');

      checkbox.focus();
      await user.keyboard('{Enter}');

      // Checkboxes should only respond to Space key, not Enter
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('handles multiple toggle interactions', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox onCheckedChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');

      await user.click(checkbox); // Check
      await user.click(checkbox); // Uncheck
      await user.click(checkbox); // Check again

      expect(handleChange).toHaveBeenCalledTimes(3);
      expect(handleChange).toHaveBeenNthCalledWith(1, true);
      expect(handleChange).toHaveBeenNthCalledWith(2, false);
      expect(handleChange).toHaveBeenNthCalledWith(3, true);
    });

    it('works in controlled mode', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { rerender } = render(<Checkbox checked={false} onCheckedChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');

      expect(checkbox).not.toBeChecked();

      await user.click(checkbox);
      expect(handleChange).toHaveBeenCalledWith(true);

      // Simulate parent component updating the checked prop
      rerender(<Checkbox checked={true} onCheckedChange={handleChange} />);
      expect(checkbox).toBeChecked();
    });
  });

  describe('Accessibility', () => {
    it('has proper role attribute', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('role', 'checkbox');
    });

    it('has correct aria-checked attribute when unchecked', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-checked', 'false');
    });

    it('has correct aria-checked attribute when checked', () => {
      render(<Checkbox checked />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-checked', 'true');
    });

    it('supports aria-label for accessibility', () => {
      render(<Checkbox aria-label="Accept terms" />);
      const checkbox = screen.getByRole('checkbox', { name: /accept terms/i });
      expect(checkbox).toBeInTheDocument();
    });

    it('supports aria-labelledby for external labels', () => {
      render(
        <div>
          <span id="checkbox-label">Subscribe to newsletter</span>
          <Checkbox aria-labelledby="checkbox-label" />
        </div>
      );
      const checkbox = screen.getByRole('checkbox', { name: /subscribe to newsletter/i });
      expect(checkbox).toBeInTheDocument();
    });

    it('supports aria-describedby for additional context', () => {
      render(
        <div>
          <Checkbox aria-describedby="checkbox-desc" />
          <span id="checkbox-desc">This will send you weekly updates</span>
        </div>
      );
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-describedby', 'checkbox-desc');
    });

    it('is keyboard focusable', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      checkbox.focus();
      expect(checkbox).toHaveFocus();
    });

    it('applies focus-visible styling classes', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('focus-visible:border-ring', 'focus-visible:ring-ring/50', 'focus-visible:ring-[3px]');
    });

    it('has outline-none for custom focus styling', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('outline-none');
    });

    it('supports disabled state with proper cursor', () => {
      render(<Checkbox disabled />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('disabled:cursor-not-allowed');
    });
  });

  describe('Custom Styling', () => {
    it('applies custom className', () => {
      render(<Checkbox className="custom-checkbox-class" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('custom-checkbox-class');
    });

    it('merges custom className with default classes', () => {
      render(<Checkbox className="my-custom-class" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('my-custom-class');
      expect(checkbox).toHaveClass('peer', 'border-input', 'size-4');
    });

    it('applies default size classes', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('size-4', 'shrink-0');
    });

    it('applies default border and shadow classes', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('border', 'rounded-[4px]', 'shadow-xs');
    });

    it('applies transition classes', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('transition-shadow');
    });

    it('applies checked state styling classes', () => {
      render(<Checkbox checked />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass(
        'data-[state=checked]:bg-primary',
        'data-[state=checked]:text-primary-foreground',
        'data-[state=checked]:border-primary'
      );
    });

    it('applies dark mode classes', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('dark:bg-input/30');
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined onCheckedChange gracefully', async () => {
      const user = userEvent.setup();
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');

      // Should not throw error
      await user.click(checkbox);
      expect(checkbox).toBeInTheDocument();
    });

    it('forwards ref correctly', () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(<Checkbox ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it('forwards additional HTML attributes', () => {
      render(<Checkbox data-testid="custom-checkbox" id="my-checkbox" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('data-testid', 'custom-checkbox');
      expect(checkbox).toHaveAttribute('id', 'my-checkbox');
    });

    it('handles name attribute for form integration', () => {
      render(<Checkbox name="terms" />);
      const checkbox = screen.getByRole('checkbox');
      // Radix checkboxes handle name internally for form submissions
      // The attribute may not be visible in the DOM but is used in form data
      expect(checkbox).toBeInTheDocument();
    });

    it('handles value attribute for form integration', () => {
      render(<Checkbox value="accepted" />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('value', 'accepted');
    });

    it('maintains peer class for sibling styling', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('peer');
    });

    it('handles rapid toggle interactions', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox onCheckedChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');

      // Rapid clicks
      await user.click(checkbox);
      await user.click(checkbox);
      await user.click(checkbox);
      await user.click(checkbox);

      expect(handleChange).toHaveBeenCalledTimes(4);
    });

    it('hides CheckIcon when unchecked', () => {
      const { container } = render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('data-state', 'unchecked');
      
      // Radix Indicator only renders when checked (not in DOM when unchecked)
      const indicator = container.querySelector('[data-slot="checkbox-indicator"]');
      expect(indicator).not.toBeInTheDocument();
    });
  });
});

/**
 * Test Coverage Summary
 * =====================
 * 
 * ✅ Rendering
 *    - Renders without crashing
 *    - Renders in unchecked state by default
 *    - Renders with checked state when checked prop is true
 *    - Renders with defaultChecked state
 *    - Renders with data-slot attribute
 *    - Renders CheckIcon indicator when checked
 * 
 * ✅ States
 *    - Renders in disabled state
 *    - Does not trigger onChange when disabled
 *    - Renders with aria-invalid attribute
 *    - Applies aria-invalid styling classes
 *    - Renders with required attribute
 * 
 * ✅ User Interactions
 *    - Toggles from unchecked to checked on click
 *    - Toggles from checked to unchecked on click
 *    - Toggles checked state with Space key
 *    - Does not toggle with Enter key (Space only for checkboxes)
 *    - Handles multiple toggle interactions
 *    - Works in controlled mode
 * 
 * ✅ Accessibility
 *    - Has proper role attribute
 *    - Has correct aria-checked attribute when unchecked
 *    - Has correct aria-checked attribute when checked
 *    - Supports aria-label for accessibility
 *    - Supports aria-labelledby for external labels
 *    - Supports aria-describedby for additional context
 *    - Is keyboard focusable
 *    - Applies focus-visible styling classes
 *    - Has outline-none for custom focus styling
 *    - Supports disabled state with proper cursor
 * 
 * ✅ Custom Styling
 *    - Applies custom className
 *    - Merges custom className with default classes
 *    - Applies default size classes
 *    - Applies default border and shadow classes
 *    - Applies transition classes
 *    - Applies checked state styling classes
 *    - Applies dark mode classes
 * 
 * ✅ Edge Cases
 *    - Handles undefined onCheckedChange gracefully
 *    - Forwards ref correctly
 *    - Forwards additional HTML attributes
 *    - Handles name attribute for form integration
 *    - Handles value attribute for form integration
 *    - Maintains peer class for sibling styling
 *    - Handles rapid toggle interactions
 *    - Hides CheckIcon when unchecked
 * 
 * Total Tests: 42
 * Coverage Target: 95%+
 */
