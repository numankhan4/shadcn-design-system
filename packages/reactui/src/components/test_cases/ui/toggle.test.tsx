import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import * as React from 'react';
import { Toggle } from '../../ui/toggle';

describe('Toggle Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<Toggle aria-label="Toggle bold" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toBeInTheDocument();
    });

    it('applies data-slot attribute', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toBeInTheDocument();
    });

    it('renders with children', () => {
      render(<Toggle aria-label="Toggle">Toggle Text</Toggle>);
      
      expect(screen.getByText('Toggle Text')).toBeInTheDocument();
    });

    it('renders with icon as children', () => {
      const Icon = () => <svg data-testid="icon">Icon</svg>;
      
      render(
        <Toggle aria-label="Toggle">
          <Icon />
        </Toggle>
      );
      
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('has button role', () => {
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('type', 'button');
    });
  });

  describe('States', () => {
    it('defaults to unpressed state', () => {
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('data-state', 'off');
      expect(toggle).toHaveAttribute('aria-pressed', 'false');
    });

    it('applies pressed state when defaultPressed is true', () => {
      render(<Toggle aria-label="Toggle" defaultPressed />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('data-state', 'on');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });

    it('toggles state on click', async () => {
      const user = userEvent.setup();
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed', 'false');

      await user.click(toggle);
      expect(toggle).toHaveAttribute('aria-pressed', 'true');

      await user.click(toggle);
      expect(toggle).toHaveAttribute('aria-pressed', 'false');
    });

    it('applies disabled state', () => {
      render(<Toggle aria-label="Toggle" disabled />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toBeDisabled();
    });

    it('does not toggle when disabled', async () => {
      const user = userEvent.setup();
      render(<Toggle aria-label="Toggle" disabled />);
      
      const toggle = screen.getByRole('button');
      await user.click(toggle);
      
      expect(toggle).toHaveAttribute('aria-pressed', 'false');
    });
  });

  describe('Controlled State', () => {
    it('accepts pressed prop for controlled state', () => {
      render(<Toggle aria-label="Toggle" pressed={true} />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
      expect(toggle).toHaveAttribute('data-state', 'on');
    });

    it('updates when controlled pressed prop changes', () => {
      const { rerender } = render(<Toggle aria-label="Toggle" pressed={false} />);
      
      let toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed', 'false');

      rerender(<Toggle aria-label="Toggle" pressed={true} />);
      
      toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });

    it('calls onPressedChange when clicked', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      
      render(<Toggle aria-label="Toggle" onPressedChange={handleChange} />);
      
      const toggle = screen.getByRole('button');
      await user.click(toggle);
      
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('calls onPressedChange with correct value', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      
      render(<Toggle aria-label="Toggle" defaultPressed onPressedChange={handleChange} />);
      
      const toggle = screen.getByRole('button');
      await user.click(toggle);
      
      expect(handleChange).toHaveBeenCalledWith(false);
    });
  });

  describe('Variants', () => {
    it('applies default variant by default', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('bg-transparent');
    });

    it('applies outline variant', () => {
      const { container } = render(<Toggle aria-label="Toggle" variant="outline" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('border');
      expect(toggle).toHaveClass('border-input');
      expect(toggle).toHaveClass('shadow-xs');
    });

    it('applies default variant explicitly', () => {
      const { container } = render(<Toggle aria-label="Toggle" variant="default" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('bg-transparent');
    });
  });

  describe('Sizes', () => {
    it('applies default size by default', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('h-9');
      expect(toggle).toHaveClass('px-2');
      expect(toggle).toHaveClass('min-w-9');
    });

    it('applies small size', () => {
      const { container } = render(<Toggle aria-label="Toggle" size="sm" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('h-8');
      expect(toggle).toHaveClass('px-1.5');
      expect(toggle).toHaveClass('min-w-8');
    });

    it('applies large size', () => {
      const { container } = render(<Toggle aria-label="Toggle" size="lg" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('h-10');
      expect(toggle).toHaveClass('px-2.5');
      expect(toggle).toHaveClass('min-w-10');
    });

    it('applies default size explicitly', () => {
      const { container } = render(<Toggle aria-label="Toggle" size="default" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('h-9');
      expect(toggle).toHaveClass('px-2');
    });
  });

  describe('Variant and Size Combinations', () => {
    it('applies outline variant with small size', () => {
      const { container } = render(<Toggle aria-label="Toggle" variant="outline" size="sm" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('border');
      expect(toggle).toHaveClass('h-8');
    });

    it('applies outline variant with large size', () => {
      const { container } = render(<Toggle aria-label="Toggle" variant="outline" size="lg" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('border');
      expect(toggle).toHaveClass('h-10');
    });

    it('applies default variant with small size', () => {
      const { container } = render(<Toggle aria-label="Toggle" variant="default" size="sm" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('bg-transparent');
      expect(toggle).toHaveClass('h-8');
    });

    it('applies default variant with large size', () => {
      const { container } = render(<Toggle aria-label="Toggle" variant="default" size="lg" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('bg-transparent');
      expect(toggle).toHaveClass('h-10');
    });
  });

  describe('Styling Classes', () => {
    it('applies base layout classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('inline-flex');
      expect(toggle).toHaveClass('items-center');
      expect(toggle).toHaveClass('justify-center');
      expect(toggle).toHaveClass('gap-2');
      expect(toggle).toHaveClass('rounded-md');
    });

    it('applies text styling classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('text-sm');
      expect(toggle).toHaveClass('font-medium');
      expect(toggle).toHaveClass('whitespace-nowrap');
    });

    it('applies hover state classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('hover:bg-muted');
      expect(toggle).toHaveClass('hover:text-muted-foreground');
    });

    it('applies disabled state classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('disabled:pointer-events-none');
      expect(toggle).toHaveClass('disabled:opacity-50');
    });

    it('applies pressed state classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('data-[state=on]:bg-accent');
      expect(toggle).toHaveClass('data-[state=on]:text-accent-foreground');
    });

    it('applies focus-visible classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('focus-visible:border-ring');
      expect(toggle).toHaveClass('focus-visible:ring-ring/50');
      expect(toggle).toHaveClass('focus-visible:ring-[3px]');
      expect(toggle).toHaveClass('outline-none');
    });

    it('applies icon classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('[&_svg]:pointer-events-none');
      expect(toggle).toHaveClass('[&_svg:not([class*=\'size-\'])]:size-4');
      expect(toggle).toHaveClass('[&_svg]:shrink-0');
    });

    it('applies transition classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('transition-[color,box-shadow]');
    });

    it('applies aria-invalid classes', () => {
      const { container } = render(<Toggle aria-label="Toggle" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('aria-invalid:ring-destructive/20');
      expect(toggle).toHaveClass('dark:aria-invalid:ring-destructive/40');
      expect(toggle).toHaveClass('aria-invalid:border-destructive');
    });
  });

  describe('Custom Styling', () => {
    it('accepts custom className', () => {
      const { container } = render(<Toggle aria-label="Toggle" className="custom-class" />);
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('custom-class');
    });

    it('merges custom className with variant classes', () => {
      const { container } = render(
        <Toggle aria-label="Toggle" variant="outline" className="custom-class" />
      );
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('custom-class');
      expect(toggle).toHaveClass('border');
    });

    it('merges custom className with size classes', () => {
      const { container } = render(
        <Toggle aria-label="Toggle" size="lg" className="custom-class" />
      );
      
      const toggle = container.querySelector('[data-slot="toggle"]');
      expect(toggle).toHaveClass('custom-class');
      expect(toggle).toHaveClass('h-10');
    });
  });

  describe('Accessibility', () => {
    it('has button role', () => {
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toBeInTheDocument();
    });

    it('supports aria-label', () => {
      render(<Toggle aria-label="Toggle formatting" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-label', 'Toggle formatting');
    });

    it('has aria-pressed attribute', () => {
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed');
    });

    it('aria-pressed reflects pressed state', () => {
      render(<Toggle aria-label="Toggle" pressed={true} />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });

    it('aria-pressed reflects unpressed state', () => {
      render(<Toggle aria-label="Toggle" pressed={false} />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed', 'false');
    });

    it('is keyboard accessible', async () => {
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      toggle.focus();
      
      expect(toggle).toHaveFocus();
    });

    it('toggles with Enter key', async () => {
      const user = userEvent.setup();
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      toggle.focus();

      await user.keyboard('{Enter}');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });

    it('supports aria-labelledby', () => {
      render(
        <div>
          <span id="toggle-label">Toggle Label</span>
          <Toggle aria-labelledby="toggle-label" />
        </div>
      );
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-labelledby', 'toggle-label');
    });
  });

  describe('Event Handlers', () => {
    it('accepts onClick handler', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      
      render(<Toggle aria-label="Toggle" onClick={handleClick} />);
      
      const toggle = screen.getByRole('button');
      await user.click(toggle);
      
      expect(handleClick).toHaveBeenCalled();
    });

    it('accepts onFocus handler', async () => {
      const handleFocus = vi.fn();
      
      render(<Toggle aria-label="Toggle" onFocus={handleFocus} />);
      
      const toggle = screen.getByRole('button');
      toggle.focus();
      
      expect(handleFocus).toHaveBeenCalled();
    });

    it('accepts onBlur handler', async () => {
      const handleBlur = vi.fn();
      
      render(<Toggle aria-label="Toggle" onBlur={handleBlur} />);
      
      const toggle = screen.getByRole('button');
      toggle.focus();
      toggle.blur();
      
      expect(handleBlur).toHaveBeenCalled();
    });

    it('does not call onClick when disabled', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      
      render(<Toggle aria-label="Toggle" disabled onClick={handleClick} />);
      
      const toggle = screen.getByRole('button');
      await user.click(toggle);
      
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Additional Props', () => {
    it('forwards data-testid', () => {
      render(<Toggle aria-label="Toggle" data-testid="custom-toggle" />);
      
      expect(screen.getByTestId('custom-toggle')).toBeInTheDocument();
    });

    it('forwards id attribute', () => {
      render(<Toggle aria-label="Toggle" id="toggle-id" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('id', 'toggle-id');
    });

    it('forwards name attribute', () => {
      render(<Toggle aria-label="Toggle" name="toggle-name" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('name', 'toggle-name');
    });

    it('forwards value attribute', () => {
      render(<Toggle aria-label="Toggle" value="toggle-value" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('value', 'toggle-value');
    });
  });

  describe('Edge Cases', () => {
    it('handles rapid clicks', async () => {
      const user = userEvent.setup();
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      
      await user.click(toggle);
      await user.click(toggle);
      await user.click(toggle);
      
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });

    it('handles empty children', () => {
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toBeInTheDocument();
    });

    it('handles multiple children', () => {
      render(
        <Toggle aria-label="Toggle">
          <span>Icon</span>
          <span>Text</span>
        </Toggle>
      );
      
      expect(screen.getByText('Icon')).toBeInTheDocument();
      expect(screen.getByText('Text')).toBeInTheDocument();
    });

    it('renders with complex content', () => {
      render(
        <Toggle aria-label="Toggle">
          <svg data-testid="icon">Icon</svg>
          <span>Bold</span>
          <kbd>Ctrl+B</kbd>
        </Toggle>
      );
      
      expect(screen.getByTestId('icon')).toBeInTheDocument();
      expect(screen.getByText('Bold')).toBeInTheDocument();
      expect(screen.getByText('Ctrl+B')).toBeInTheDocument();
    });

    it('maintains state across re-renders', () => {
      const { rerender } = render(<Toggle aria-label="Toggle" defaultPressed />);
      
      let toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');

      rerender(<Toggle aria-label="Toggle Updated" defaultPressed />);
      
      toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });
  });

  describe('Type Attribute', () => {
    it('has type button by default', () => {
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('type', 'button');
    });

    it('prevents form submission by default', async () => {
      const handleSubmit = vi.fn((e) => e.preventDefault());
      const user = userEvent.setup();
      
      render(
        <form onSubmit={handleSubmit}>
          <Toggle aria-label="Toggle" />
          <button type="submit">Submit</button>
        </form>
      );
      
      const toggle = screen.getByLabelText('Toggle');
      await user.click(toggle);
      
      // Form should not submit when toggle is clicked
      expect(handleSubmit).not.toHaveBeenCalled();
    });
  });

  describe('Data State Attribute', () => {
    it('has data-state="off" when unpressed', () => {
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('data-state', 'off');
    });

    it('has data-state="on" when pressed', () => {
      render(<Toggle aria-label="Toggle" pressed={true} />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('data-state', 'on');
    });

    it('updates data-state on toggle', async () => {
      const user = userEvent.setup();
      render(<Toggle aria-label="Toggle" />);
      
      const toggle = screen.getByRole('button');
      expect(toggle).toHaveAttribute('data-state', 'off');

      await user.click(toggle);
      expect(toggle).toHaveAttribute('data-state', 'on');

      await user.click(toggle);
      expect(toggle).toHaveAttribute('data-state', 'off');
    });
  });
});
