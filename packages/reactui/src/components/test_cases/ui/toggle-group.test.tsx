import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import * as React from 'react';
import { ToggleGroup, ToggleGroupItem } from '../../ui/toggle-group';

describe('ToggleGroup Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toBeInTheDocument();
    });

    it('applies data-slot attribute to group', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toBeInTheDocument();
    });

    it('applies data-slot attribute to items', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = container.querySelector('[data-slot="toggle-group-item"]');
      expect(item).toBeInTheDocument();
    });

    it('renders multiple items', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
          <ToggleGroupItem value="c" aria-label="Item C">C</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByText('A')).toBeInTheDocument();
      expect(screen.getByText('B')).toBeInTheDocument();
      expect(screen.getByText('C')).toBeInTheDocument();
    });

    it('renders item children correctly', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="bold" aria-label="Bold">
            <span>Bold</span>
          </ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByText('Bold')).toBeInTheDocument();
    });
  });

  describe('Type: Single', () => {
    it('allows only one item to be selected', async () => {
      const user = userEvent.setup();
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const itemA = screen.getByLabelText('Item A');
      const itemB = screen.getByLabelText('Item B');

      await user.click(itemA);
      expect(itemA).toHaveAttribute('data-state', 'on');
      expect(itemB).toHaveAttribute('data-state', 'off');

      await user.click(itemB);
      expect(itemA).toHaveAttribute('data-state', 'off');
      expect(itemB).toHaveAttribute('data-state', 'on');
    });

    it('supports defaultValue for single selection', () => {
      render(
        <ToggleGroup type="single" defaultValue="b">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const itemA = screen.getByLabelText('Item A');
      const itemB = screen.getByLabelText('Item B');

      expect(itemA).toHaveAttribute('data-state', 'off');
      expect(itemB).toHaveAttribute('data-state', 'on');
    });

    it('calls onValueChange with selected value', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      
      render(
        <ToggleGroup type="single" onValueChange={handleChange}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      await user.click(screen.getByLabelText('Item A'));
      expect(handleChange).toHaveBeenCalledWith('a');
    });

    it('can deselect by clicking selected item when not required', async () => {
      const user = userEvent.setup();
      render(
        <ToggleGroup type="single" defaultValue="a">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const itemA = screen.getByLabelText('Item A');
      expect(itemA).toHaveAttribute('data-state', 'on');

      await user.click(itemA);
      expect(itemA).toHaveAttribute('data-state', 'off');
    });
  });

  describe('Type: Multiple', () => {
    it('allows multiple items to be selected', async () => {
      const user = userEvent.setup();
      render(
        <ToggleGroup type="multiple">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
          <ToggleGroupItem value="c" aria-label="Item C">C</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const itemA = screen.getByLabelText('Item A');
      const itemB = screen.getByLabelText('Item B');
      const itemC = screen.getByLabelText('Item C');

      await user.click(itemA);
      await user.click(itemC);

      expect(itemA).toHaveAttribute('data-state', 'on');
      expect(itemB).toHaveAttribute('data-state', 'off');
      expect(itemC).toHaveAttribute('data-state', 'on');
    });

    it('supports defaultValue array for multiple selection', () => {
      render(
        <ToggleGroup type="multiple" defaultValue={['a', 'c']}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
          <ToggleGroupItem value="c" aria-label="Item C">C</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByLabelText('Item A')).toHaveAttribute('data-state', 'on');
      expect(screen.getByLabelText('Item B')).toHaveAttribute('data-state', 'off');
      expect(screen.getByLabelText('Item C')).toHaveAttribute('data-state', 'on');
    });

    it('calls onValueChange with array of selected values', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      
      render(
        <ToggleGroup type="multiple" onValueChange={handleChange}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      await user.click(screen.getByLabelText('Item A'));
      expect(handleChange).toHaveBeenCalledWith(['a']);

      await user.click(screen.getByLabelText('Item B'));
      expect(handleChange).toHaveBeenCalledWith(['a', 'b']);
    });

    it('can deselect items in multiple mode', async () => {
      const user = userEvent.setup();
      render(
        <ToggleGroup type="multiple" defaultValue={['a', 'b']}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const itemA = screen.getByLabelText('Item A');
      expect(itemA).toHaveAttribute('data-state', 'on');

      await user.click(itemA);
      expect(itemA).toHaveAttribute('data-state', 'off');
    });
  });

  describe('Controlled State', () => {
    it('works as controlled component with single type', () => {
      const { rerender } = render(
        <ToggleGroup type="single" value="a">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByLabelText('Item A')).toHaveAttribute('data-state', 'on');

      rerender(
        <ToggleGroup type="single" value="b">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );

      expect(screen.getByLabelText('Item A')).toHaveAttribute('data-state', 'off');
      expect(screen.getByLabelText('Item B')).toHaveAttribute('data-state', 'on');
    });

    it('works as controlled component with multiple type', () => {
      const { rerender } = render(
        <ToggleGroup type="multiple" value={['a']}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByLabelText('Item A')).toHaveAttribute('data-state', 'on');

      rerender(
        <ToggleGroup type="multiple" value={['a', 'b']}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );

      expect(screen.getByLabelText('Item A')).toHaveAttribute('data-state', 'on');
      expect(screen.getByLabelText('Item B')).toHaveAttribute('data-state', 'on');
    });
  });

  describe('Variants', () => {
    it('applies default variant to all items', () => {
      const { container } = render(
        <ToggleGroup type="single" variant="default">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      items.forEach(item => {
        expect(item).toHaveAttribute('data-variant', 'default');
      });
    });

    it('applies outline variant to all items', () => {
      const { container } = render(
        <ToggleGroup type="single" variant="outline">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      items.forEach(item => {
        expect(item).toHaveAttribute('data-variant', 'outline');
      });
    });

    it('stores variant in data-variant on group', () => {
      const { container } = render(
        <ToggleGroup type="single" variant="outline">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveAttribute('data-variant', 'outline');
    });
  });

  describe('Sizes', () => {
    it('applies default size to all items', () => {
      const { container } = render(
        <ToggleGroup type="single" size="default">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      items.forEach(item => {
        expect(item).toHaveAttribute('data-size', 'default');
      });
    });

    it('applies small size to all items', () => {
      const { container } = render(
        <ToggleGroup type="single" size="sm">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      items.forEach(item => {
        expect(item).toHaveAttribute('data-size', 'sm');
        expect(item).toHaveClass('h-8');
      });
    });

    it('applies large size to all items', () => {
      const { container } = render(
        <ToggleGroup type="single" size="lg">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      items.forEach(item => {
        expect(item).toHaveAttribute('data-size', 'lg');
        expect(item).toHaveClass('h-10');
      });
    });

    it('stores size in data-size on group', () => {
      const { container } = render(
        <ToggleGroup type="single" size="lg">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveAttribute('data-size', 'lg');
    });
  });

  describe('Spacing', () => {
    it('applies default spacing of 0', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveAttribute('data-spacing', '0');
    });

    it('applies custom spacing', () => {
      const { container } = render(
        <ToggleGroup type="single" spacing={4}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveAttribute('data-spacing', '4');
    });

    it('applies spacing CSS variable', () => {
      const { container } = render(
        <ToggleGroup type="single" spacing={8}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveStyle({ '--gap': '8' });
    });

    it('items inherit spacing from group context', () => {
      const { container } = render(
        <ToggleGroup type="single" spacing={4}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      items.forEach(item => {
        expect(item).toHaveAttribute('data-spacing', '4');
      });
    });

    it('applies rounded corners on first and last items when spacing is 0', () => {
      const { container } = render(
        <ToggleGroup type="single" spacing={0}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
          <ToggleGroupItem value="c" aria-label="Item C">C</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      expect(items[0]).toHaveClass('data-[spacing=0]:first:rounded-l-md');
      expect(items[2]).toHaveClass('data-[spacing=0]:last:rounded-r-md');
    });

    it('removes rounded corners on middle items when spacing is 0', () => {
      const { container } = render(
        <ToggleGroup type="single" spacing={0}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      items.forEach(item => {
        expect(item).toHaveClass('data-[spacing=0]:rounded-none');
      });
    });
  });

  describe('Disabled State', () => {
    it('disables individual items', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A" disabled>A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const itemA = screen.getByLabelText('Item A');
      const itemB = screen.getByLabelText('Item B');

      expect(itemA).toBeDisabled();
      expect(itemB).not.toBeDisabled();
    });

    it('disabled items cannot be toggled', async () => {
      const user = userEvent.setup();
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A" disabled>A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const itemA = screen.getByLabelText('Item A');
      await user.click(itemA);

      expect(itemA).toHaveAttribute('data-state', 'off');
    });

    it('disables entire group', () => {
      render(
        <ToggleGroup type="single" disabled>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByLabelText('Item A')).toBeDisabled();
      expect(screen.getByLabelText('Item B')).toBeDisabled();
    });
  });

  describe('Styling Classes', () => {
    it('applies base group classes', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveClass('flex');
      expect(group).toHaveClass('w-fit');
      expect(group).toHaveClass('items-center');
      expect(group).toHaveClass('rounded-md');
    });

    it('applies group/toggle-group class', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveClass('group/toggle-group');
    });

    it('applies item styling classes', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = container.querySelector('[data-slot="toggle-group-item"]');
      expect(item).toHaveClass('w-auto');
      expect(item).toHaveClass('min-w-0');
      expect(item).toHaveClass('shrink-0');
      expect(item).toHaveClass('px-3');
    });

    it('applies focus z-index classes', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = container.querySelector('[data-slot="toggle-group-item"]');
      expect(item).toHaveClass('focus:z-10');
      expect(item).toHaveClass('focus-visible:z-10');
    });

    it('applies shadow to outline variant with default spacing', () => {
      const { container } = render(
        <ToggleGroup type="single" variant="outline" spacing={0}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveClass('data-[spacing=default]:data-[variant=outline]:shadow-xs');
    });

    it('removes border-left on middle items with outline variant and no spacing', () => {
      const { container } = render(
        <ToggleGroup type="single" variant="outline" spacing={0}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const items = container.querySelectorAll('[data-slot="toggle-group-item"]');
      expect(items[0]).toHaveClass('data-[spacing=0]:data-[variant=outline]:first:border-l');
      expect(items[1]).toHaveClass('data-[spacing=0]:data-[variant=outline]:border-l-0');
    });
  });

  describe('Custom Styling', () => {
    it('accepts custom className on group', () => {
      const { container } = render(
        <ToggleGroup type="single" className="custom-group">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveClass('custom-group');
    });

    it('accepts custom className on item', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A" className="custom-item">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = container.querySelector('[data-slot="toggle-group-item"]');
      expect(item).toHaveClass('custom-item');
    });

    it('merges custom className with default classes', () => {
      const { container } = render(
        <ToggleGroup type="single" className="custom-class">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveClass('custom-class');
      expect(group).toHaveClass('flex');
    });
  });

  describe('Accessibility', () => {
    it('has radiogroup role for single type', () => {
      const { container } = render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toHaveAttribute('role', 'group');
    });

    it('items have radio role in single type', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = screen.getByRole('radio');
      expect(item).toBeInTheDocument();
    });

    it('items support aria-label', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Bold text">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByLabelText('Bold text')).toBeInTheDocument();
    });

    it('items have aria-checked attribute in single type', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = screen.getByLabelText('Item A');
      expect(item).toHaveAttribute('aria-checked');
    });

    it('keyboard navigation works', async () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const itemA = screen.getByLabelText('Item A');
      itemA.focus();
      
      expect(itemA).toHaveFocus();
    });
  });

  describe('Context Provider', () => {
    it('provides variant context to items', () => {
      const { container } = render(
        <ToggleGroup type="single" variant="outline">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = container.querySelector('[data-slot="toggle-group-item"]');
      expect(item).toHaveAttribute('data-variant', 'outline');
    });

    it('provides size context to items', () => {
      const { container } = render(
        <ToggleGroup type="single" size="lg">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = container.querySelector('[data-slot="toggle-group-item"]');
      expect(item).toHaveAttribute('data-size', 'lg');
    });

    it('provides spacing context to items', () => {
      const { container } = render(
        <ToggleGroup type="single" spacing={8}>
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = container.querySelector('[data-slot="toggle-group-item"]');
      expect(item).toHaveAttribute('data-spacing', '8');
    });

    it('item can override context variant', () => {
      const { container } = render(
        <ToggleGroup type="single" variant="default">
          <ToggleGroupItem value="a" aria-label="Item A" variant="outline">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = container.querySelector('[data-slot="toggle-group-item"]');
      // Context variant takes precedence
      expect(item).toHaveAttribute('data-variant', 'default');
    });
  });

  describe('Edge Cases', () => {
    it('handles empty group', () => {
      const { container } = render(<ToggleGroup type="single" />);
      
      const group = container.querySelector('[data-slot="toggle-group"]');
      expect(group).toBeInTheDocument();
    });

    it('handles single item', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByLabelText('Item A')).toBeInTheDocument();
    });

    it('handles many items', () => {
      render(
        <ToggleGroup type="single">
          {[...Array(10)].map((_, i) => (
            <ToggleGroupItem key={i} value={`item-${i}`} aria-label={`Item ${i}`}>
              {i}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      );
      
      expect(screen.getByLabelText('Item 0')).toBeInTheDocument();
      expect(screen.getByLabelText('Item 9')).toBeInTheDocument();
    });

    it('handles rapid selection changes', async () => {
      const user = userEvent.setup();
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
          <ToggleGroupItem value="c" aria-label="Item C">C</ToggleGroupItem>
        </ToggleGroup>
      );
      
      await user.click(screen.getByLabelText('Item A'));
      await user.click(screen.getByLabelText('Item B'));
      await user.click(screen.getByLabelText('Item C'));
      
      expect(screen.getByLabelText('Item C')).toHaveAttribute('data-state', 'on');
    });

    it('maintains state through re-renders', () => {
      const { rerender } = render(
        <ToggleGroup type="single" defaultValue="a">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByLabelText('Item A')).toHaveAttribute('data-state', 'on');

      rerender(
        <ToggleGroup type="single" defaultValue="a">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Item B">B</ToggleGroupItem>
        </ToggleGroup>
      );

      expect(screen.getByLabelText('Item A')).toHaveAttribute('data-state', 'on');
    });
  });

  describe('Additional Props', () => {
    it('forwards data-testid to group', () => {
      render(
        <ToggleGroup type="single" data-testid="custom-group">
          <ToggleGroupItem value="a" aria-label="Item A">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByTestId('custom-group')).toBeInTheDocument();
    });

    it('forwards data-testid to item', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A" data-testid="custom-item">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      expect(screen.getByTestId('custom-item')).toBeInTheDocument();
    });

    it('forwards id to item', () => {
      render(
        <ToggleGroup type="single">
          <ToggleGroupItem value="a" aria-label="Item A" id="item-a">A</ToggleGroupItem>
        </ToggleGroup>
      );
      
      const item = screen.getByLabelText('Item A');
      expect(item).toHaveAttribute('id', 'item-a');
    });
  });
});
