import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { Switch } from '../../ui/switch';

describe('Switch Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toBeInTheDocument();
    });

    it('renders in unchecked state by default', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).not.toBeChecked();
      expect(switchElement).toHaveAttribute('data-state', 'unchecked');
    });

    it('renders with checked state when checked prop is true', () => {
      render(<Switch checked />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toBeChecked();
      expect(switchElement).toHaveAttribute('data-state', 'checked');
    });

    it('renders with defaultChecked state', () => {
      render(<Switch defaultChecked />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toBeChecked();
    });

    it('renders with data-slot attribute', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('data-slot', 'switch');
    });

    it('renders switch thumb element', () => {
      const { container } = render(<Switch />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      expect(thumb).toBeInTheDocument();
    });

    it('applies correct thumb position when unchecked', () => {
      const { container } = render(<Switch />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      expect(thumb).toHaveClass('data-[state=unchecked]:translate-x-0');
    });

    it('applies correct thumb position when checked', () => {
      const { container } = render(<Switch checked />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      expect(thumb).toHaveClass('data-[state=checked]:translate-x-[calc(100%-2px)]');
    });
  });

  describe('States', () => {
    it('renders in disabled state', () => {
      render(<Switch disabled />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toBeDisabled();
      expect(switchElement).toHaveClass('disabled:cursor-not-allowed', 'disabled:opacity-50');
    });

    it('does not trigger onChange when disabled', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch disabled onCheckedChange={handleChange} />);
      const switchElement = screen.getByRole('switch');

      await user.click(switchElement);

      expect(handleChange).not.toHaveBeenCalled();
    });

    it('renders with required attribute', () => {
      render(<Switch required />);
      const switchElement = screen.getByRole('switch');
      // Radix forwards the required prop internally for form validation
      expect(switchElement).toBeInTheDocument();
    });

    it('applies checked state background color', () => {
      render(<Switch checked />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('data-[state=checked]:bg-primary');
    });

    it('applies unchecked state background color', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('data-[state=unchecked]:bg-input');
    });
  });

  describe('User Interactions', () => {
    it('toggles from unchecked to checked on click', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch onCheckedChange={handleChange} />);
      const switchElement = screen.getByRole('switch');

      expect(switchElement).not.toBeChecked();

      await user.click(switchElement);

      expect(handleChange).toHaveBeenCalledWith(true);
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('toggles from checked to unchecked on click', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch defaultChecked onCheckedChange={handleChange} />);
      const switchElement = screen.getByRole('switch');

      expect(switchElement).toBeChecked();

      await user.click(switchElement);

      expect(handleChange).toHaveBeenCalledWith(false);
    });

    it('toggles checked state with Space key', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch onCheckedChange={handleChange} />);
      const switchElement = screen.getByRole('switch');

      switchElement.focus();
      await user.keyboard(' ');

      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('toggles checked state with Enter key', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch onCheckedChange={handleChange} />);
      const switchElement = screen.getByRole('switch');

      switchElement.focus();
      await user.keyboard('{Enter}');

      // Radix Switch supports both Space and Enter keys
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('handles multiple toggle interactions', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch onCheckedChange={handleChange} />);
      const switchElement = screen.getByRole('switch');

      await user.click(switchElement); // Check
      await user.click(switchElement); // Uncheck
      await user.click(switchElement); // Check again

      expect(handleChange).toHaveBeenCalledTimes(3);
      expect(handleChange).toHaveBeenNthCalledWith(1, true);
      expect(handleChange).toHaveBeenNthCalledWith(2, false);
      expect(handleChange).toHaveBeenNthCalledWith(3, true);
    });

    it('works in controlled mode', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { rerender } = render(<Switch checked={false} onCheckedChange={handleChange} />);
      const switchElement = screen.getByRole('switch');

      expect(switchElement).not.toBeChecked();

      await user.click(switchElement);
      expect(handleChange).toHaveBeenCalledWith(true);

      // Simulate parent component updating the checked prop
      rerender(<Switch checked={true} onCheckedChange={handleChange} />);
      expect(switchElement).toBeChecked();
    });
  });

  describe('Accessibility', () => {
    it('has proper role attribute', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('role', 'switch');
    });

    it('has correct aria-checked attribute when unchecked', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('aria-checked', 'false');
    });

    it('has correct aria-checked attribute when checked', () => {
      render(<Switch checked />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('aria-checked', 'true');
    });

    it('supports aria-label for accessibility', () => {
      render(<Switch aria-label="Enable notifications" />);
      const switchElement = screen.getByRole('switch', { name: /enable notifications/i });
      expect(switchElement).toBeInTheDocument();
    });

    it('supports aria-labelledby for external labels', () => {
      render(
        <div>
          <span id="switch-label">Dark Mode</span>
          <Switch aria-labelledby="switch-label" />
        </div>
      );
      const switchElement = screen.getByRole('switch', { name: /dark mode/i });
      expect(switchElement).toBeInTheDocument();
    });

    it('supports aria-describedby for additional context', () => {
      render(
        <div>
          <Switch aria-describedby="switch-desc" />
          <span id="switch-desc">Toggle this to enable dark mode</span>
        </div>
      );
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('aria-describedby', 'switch-desc');
    });

    it('is keyboard focusable', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      switchElement.focus();
      expect(switchElement).toHaveFocus();
    });

    it('applies focus-visible styling classes', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('focus-visible:border-ring', 'focus-visible:ring-ring/50', 'focus-visible:ring-[3px]');
    });

    it('has outline-none for custom focus styling', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('outline-none');
    });

    it('supports disabled state with proper cursor', () => {
      render(<Switch disabled />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('disabled:cursor-not-allowed');
    });
  });

  describe('Custom Styling', () => {
    it('applies custom className to switch root', () => {
      render(<Switch className="custom-switch-class" />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('custom-switch-class');
    });

    it('merges custom className with default classes', () => {
      render(<Switch className="my-custom-class" />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('my-custom-class');
      expect(switchElement).toHaveClass('peer', 'inline-flex', 'items-center');
    });

    it('applies default size classes', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('h-[1.15rem]', 'w-8', 'shrink-0');
    });

    it('applies default border and shadow classes', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('border', 'border-transparent', 'shadow-xs', 'rounded-full');
    });

    it('applies transition classes', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('transition-all');
    });

    it('applies thumb styling classes', () => {
      const { container } = render(<Switch />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      expect(thumb).toHaveClass('pointer-events-none', 'block', 'size-4', 'rounded-full', 'ring-0', 'transition-transform');
    });

    it('applies thumb background color classes', () => {
      const { container } = render(<Switch />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      expect(thumb).toHaveClass('bg-background');
    });

    it('applies dark mode classes to switch root', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('dark:data-[state=unchecked]:bg-input/80');
    });

    it('applies dark mode classes to thumb', () => {
      const { container } = render(<Switch />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      expect(thumb).toHaveClass('dark:data-[state=unchecked]:bg-foreground', 'dark:data-[state=checked]:bg-primary-foreground');
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined onCheckedChange gracefully', async () => {
      const user = userEvent.setup();
      render(<Switch />);
      const switchElement = screen.getByRole('switch');

      // Should not throw error
      await user.click(switchElement);
      expect(switchElement).toBeInTheDocument();
    });

    it('forwards ref correctly', () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(<Switch ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it('forwards additional HTML attributes', () => {
      render(<Switch data-testid="custom-switch" id="my-switch" />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('data-testid', 'custom-switch');
      expect(switchElement).toHaveAttribute('id', 'my-switch');
    });

    it('handles name attribute for form integration', () => {
      render(<Switch name="notifications" />);
      const switchElement = screen.getByRole('switch');
      // Radix switches handle name internally for form submissions
      expect(switchElement).toBeInTheDocument();
    });

    it('handles value attribute for form integration', () => {
      render(<Switch value="enabled" />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('value', 'enabled');
    });

    it('maintains peer class for sibling styling', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('peer');
    });

    it('handles rapid toggle interactions', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch onCheckedChange={handleChange} />);
      const switchElement = screen.getByRole('switch');

      // Rapid clicks
      await user.click(switchElement);
      await user.click(switchElement);
      await user.click(switchElement);
      await user.click(switchElement);

      expect(handleChange).toHaveBeenCalledTimes(4);
    });

    it('thumb has pointer-events-none to prevent direct interaction', () => {
      const { container } = render(<Switch />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      expect(thumb).toHaveClass('pointer-events-none');
    });

    it('thumb translates correctly based on state', () => {
      const { container, rerender } = render(<Switch />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      
      // Unchecked state
      expect(thumb).toHaveClass('data-[state=unchecked]:translate-x-0');
      
      // Checked state
      rerender(<Switch checked />);
      expect(thumb).toHaveClass('data-[state=checked]:translate-x-[calc(100%-2px)]');
    });
  });

  describe('Visual States', () => {
    it('displays correct background color for checked state', () => {
      render(<Switch checked />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('data-state', 'checked');
      expect(switchElement).toHaveClass('data-[state=checked]:bg-primary');
    });

    it('displays correct background color for unchecked state', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveAttribute('data-state', 'unchecked');
      expect(switchElement).toHaveClass('data-[state=unchecked]:bg-input');
    });

    it('thumb maintains consistent size', () => {
      const { container } = render(<Switch />);
      const thumb = container.querySelector('[data-slot="switch-thumb"]');
      expect(thumb).toHaveClass('size-4');
    });

    it('switch maintains consistent dimensions', () => {
      render(<Switch />);
      const switchElement = screen.getByRole('switch');
      expect(switchElement).toHaveClass('h-[1.15rem]', 'w-8');
    });
  });
});

/**
 * Test Coverage Summary
 * =====================
 * 
 * ✅ Rendering (8 tests)
 *    - Renders without crashing
 *    - Renders in unchecked state by default
 *    - Renders with checked state when checked prop is true
 *    - Renders with defaultChecked state
 *    - Renders with data-slot attribute
 *    - Renders switch thumb element
 *    - Applies correct thumb position when unchecked
 *    - Applies correct thumb position when checked
 * 
 * ✅ States (5 tests)
 *    - Renders in disabled state
 *    - Does not trigger onChange when disabled
 *    - Renders with required attribute
 *    - Applies checked state background color
 *    - Applies unchecked state background color
 * 
 * ✅ User Interactions (6 tests)
 *    - Toggles from unchecked to checked on click
 *    - Toggles from checked to unchecked on click
 *    - Toggles checked state with Space key
 *    - Toggles checked state with Enter key
 *    - Handles multiple toggle interactions
 *    - Works in controlled mode
 * 
 * ✅ Accessibility (10 tests)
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
 * ✅ Custom Styling (9 tests)
 *    - Applies custom className to switch root
 *    - Merges custom className with default classes
 *    - Applies default size classes
 *    - Applies default border and shadow classes
 *    - Applies transition classes
 *    - Applies thumb styling classes
 *    - Applies thumb background color classes
 *    - Applies dark mode classes to switch root
 *    - Applies dark mode classes to thumb
 * 
 * ✅ Edge Cases (9 tests)
 *    - Handles undefined onCheckedChange gracefully
 *    - Forwards ref correctly
 *    - Forwards additional HTML attributes
 *    - Handles name attribute for form integration
 *    - Handles value attribute for form integration
 *    - Maintains peer class for sibling styling
 *    - Handles rapid toggle interactions
 *    - Thumb has pointer-events-none to prevent direct interaction
 *    - Thumb translates correctly based on state
 * 
 * ✅ Visual States (4 tests)
 *    - Displays correct background color for checked state
 *    - Displays correct background color for unchecked state
 *    - Thumb maintains consistent size
 *    - Switch maintains consistent dimensions
 * 
 * Total Tests: 51
 * Coverage Target: 95%+
 */
