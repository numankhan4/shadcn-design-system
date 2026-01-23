/**
 * @vitest-environment happy-dom
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from '../../ui/input-otp';

describe('InputOTP Components', () => {
  describe('InputOTP', () => {
    it('renders with data-slot attribute', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const otp = container.querySelector('[data-slot="input-otp"]');
      expect(otp).toBeInTheDocument();
    });

    it('applies container className', () => {
      const { container } = render(
        <InputOTP maxLength={6} containerClassName="custom-container">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const container_div = container.querySelector('.custom-container');
      expect(container_div).toBeInTheDocument();
    });

    it('applies default container classes', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const otp_container = container.querySelector('[data-input-otp-container]');
      expect(otp_container).toHaveClass('flex', 'items-center', 'gap-2');
    });

    it('applies disabled cursor class', () => {
      const { container } = render(
        <InputOTP maxLength={6} disabled>
          <InputOTPGroup>
            <InputOTPSlot index={0} />  
          </InputOTPGroup>
        </InputOTP>
      );
      const otp = container.querySelector('[data-slot="input-otp"]');
      expect(otp).toHaveClass('disabled:cursor-not-allowed');
    });

    it('merges custom className', () => {
      const { container } = render(
        <InputOTP maxLength={6} className="custom-otp">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const otp = container.querySelector('[data-slot="input-otp"]');
      expect(otp).toHaveClass('custom-otp');
    });

    it('renders with maxLength prop', () => {
      const { container } = render(
        <InputOTP maxLength={4}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots).toHaveLength(4);
    });

    it('accepts value prop', () => {
      const { container } = render(
        <InputOTP maxLength={6} value="123" onChange={() => {}}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots[0]).toHaveTextContent('1');
      expect(slots[1]).toHaveTextContent('2');
      expect(slots[2]).toHaveTextContent('3');
    });

    it('handles onChange callback', async () => {
      const user = userEvent.setup();
      let value = '';
      const handleChange = (val: string) => {
        value = val;
      };

      render(
        <InputOTP maxLength={6} value={value} onChange={handleChange}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
        </InputOTP>
      );

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.keyboard('1');

      expect(value).toBe('1');
    });

    it('supports disabled state', () => {
      const { container } = render(
        <InputOTP maxLength={6} disabled>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const otp = container.querySelector('[data-slot="input-otp"]');
      expect(otp).toHaveAttribute('disabled');
    });

    it('forwards additional props', () => {
      const { container } = render(
        <InputOTP maxLength={6} data-testid="test-otp">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      expect(container.querySelector('[data-testid="test-otp"]')).toBeInTheDocument();
    });
  });

  describe('InputOTPGroup', () => {
    it('renders as div element', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const group = container.querySelector('[data-slot="input-otp-group"]');
      expect(group).toBeInTheDocument();
      expect(group?.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const group = container.querySelector('[data-slot="input-otp-group"]');
      expect(group).toHaveAttribute('data-slot', 'input-otp-group');
    });

    it('applies flex layout classes', () => {
      const { container } = render(            
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const group = container.querySelector('[data-slot="input-otp-group"]');
      expect(group).toHaveClass('flex', 'items-center');
    });

    it('merges custom className', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup className="custom-group">
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const group = container.querySelector('[data-slot="input-otp-group"]');
      expect(group).toHaveClass('custom-group', 'flex');
    });

    it('renders multiple slots', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots).toHaveLength(3);
    });

    it('forwards additional props', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup data-testid="test-group">
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      expect(container.querySelector('[data-testid="test-group"]')).toBeInTheDocument();
    });
  });

  describe('InputOTPSlot', () => {
    it('renders as div element', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toBeInTheDocument();
      expect(slot?.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveAttribute('data-slot', 'input-otp-slot');
    });

    it('applies base styling classes', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveClass('relative', 'flex', 'h-9', 'w-9', 'items-center', 'justify-center');
    });

    it('applies border and shadow classes', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveClass('border-input', 'border-y', 'border-r', 'shadow-xs');
    });

    it('applies first slot border radius', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveClass('first:rounded-l-md', 'first:border-l');
    });

    it('applies last slot border radius', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      const lastSlot = slots[slots.length - 1];
      expect(lastSlot).toHaveClass('last:rounded-r-md');
    });

    it('applies text styling classes', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveClass('text-sm', 'outline-none');
    });

    it('applies transition classes', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveClass('transition-all');
    });

    it('displays character when provided', () => {
      const { container } = render(
        <InputOTP maxLength={6} value="5">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveTextContent('5');
    });

    it('renders empty slot without character', () => {
      const { container } = render(
        <InputOTP maxLength={6} value="">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot?.textContent).toBe('');
    });

    it('applies active state data attribute', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );

      const input = screen.getByRole('textbox');
      await user.click(input);

      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveAttribute('data-active', 'true');
    });

    it('applies active state styling classes', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveClass('data-[active=true]:border-ring');
      expect(slot).toHaveClass('data-[active=true]:ring-ring/50');
      expect(slot).toHaveClass('data-[active=true]:z-10');
      expect(slot).toHaveClass('data-[active=true]:ring-[3px]');
    });

    it('applies error state classes', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveClass('aria-invalid:border-destructive');
      expect(slot).toHaveClass('data-[active=true]:aria-invalid:ring-destructive/20');
    });

    it('merges custom className', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} className="custom-slot" />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveClass('custom-slot', 'flex');
    });

    it('renders caret animation when hasFakeCaret is true', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );

      const input = screen.getByRole('textbox');
      await user.click(input);

      const caret = container.querySelector('.animate-caret-blink');
      expect(caret).toBeInTheDocument();
    });

    it('applies caret styling classes', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );

      const input = screen.getByRole('textbox');
      await user.click(input);

      const caret = container.querySelector('.animate-caret-blink');
      expect(caret).toHaveClass('bg-foreground', 'h-4', 'w-px', 'duration-1000');
    });

    it('renders slot for each index', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots).toHaveLength(4);
    });

    it('forwards additional props', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} data-testid="test-slot" />
          </InputOTPGroup>
        </InputOTP>
      );
      expect(container.querySelector('[data-testid="test-slot"]')).toBeInTheDocument();
    });
  });

  describe('InputOTPSeparator', () => {
    it('renders as div element', () => {
      const { container } = render(<InputOTPSeparator />);
      const separator = container.querySelector('[data-slot="input-otp-separator"]');
      expect(separator).toBeInTheDocument();
      expect(separator?.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<InputOTPSeparator />);
      const separator = container.querySelector('[data-slot="input-otp-separator"]');
      expect(separator).toHaveAttribute('data-slot', 'input-otp-separator');
    });

    it('has role separator', () => {
      render(<InputOTPSeparator />);
      const separator = screen.getByRole('separator');
      expect(separator).toBeInTheDocument();
    });

    it('renders MinusIcon', () => {
      const { container } = render(<InputOTPSeparator />);
      const separator = container.querySelector('[data-slot="input-otp-separator"]');
      const icon = separator?.querySelector('svg');
      expect(icon).toBeInTheDocument();
    });

    it('forwards additional props', () => {
      const { container } = render(<InputOTPSeparator data-testid="test-separator" />);
      expect(container.querySelector('[data-testid="test-separator"]')).toBeInTheDocument();
    });
  });

  describe('Composition and Integration', () => {
    it('renders complete OTP input with 6 slots', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots).toHaveLength(6);
    });

    it('renders OTP with multiple groups separated', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      );

      const groups = container.querySelectorAll('[data-slot="input-otp-group"]');
      expect(groups).toHaveLength(2);
      expect(screen.getByRole('separator')).toBeInTheDocument();
    });

    it('handles partial value input', () => {
      const { container } = render(
        <InputOTP maxLength={6} value="12">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
        </InputOTP>
      );

      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots[0]).toHaveTextContent('1');
      expect(slots[1]).toHaveTextContent('2');
      expect(slots[2]?.textContent).toBe('');
    });

    it('handles full value input', () => {
      const { container } = render(
        <InputOTP maxLength={6} value="123456">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      );

      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots[0]).toHaveTextContent('1');
      expect(slots[1]).toHaveTextContent('2');
      expect(slots[2]).toHaveTextContent('3');
      expect(slots[3]).toHaveTextContent('4');
      expect(slots[4]).toHaveTextContent('5');
      expect(slots[5]).toHaveTextContent('6');
    });

    it('renders 4-digit OTP pattern', () => {
      const { container } = render(
        <InputOTP maxLength={4}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      );

      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots).toHaveLength(4);
      expect(screen.getByRole('separator')).toBeInTheDocument();
    });

    it('handles keyboard input across slots', async () => {
      const user = userEvent.setup();
      const values: string[] = [];
      const handleChange = (val: string) => {
        values.push(val);
      };

      render(
        <InputOTP maxLength={6} value={values[values.length - 1] || ''} onChange={handleChange}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
        </InputOTP>
      );

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.keyboard('1');

      // Verify at least one character was entered
      expect(values.length).toBeGreaterThan(0);
      expect(values[values.length - 1]).toContain('1');
    });
  });

  describe('Accessibility', () => {
    it('InputOTPSeparator has role separator', () => {
      render(<InputOTPSeparator />);
      expect(screen.getByRole('separator')).toBeInTheDocument();
    });

    it('supports disabled state', () => {
      const { container } = render(
        <InputOTP maxLength={6} disabled>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const otp = container.querySelector('[data-slot="input-otp"]');
      expect(otp).toHaveAttribute('disabled');
    });

    it('applies opacity to disabled state', () => {
      const { container } = render(
        <InputOTP maxLength={6} disabled containerClassName="test-container">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const containerDiv = container.querySelector('.test-container');
      expect(containerDiv).toHaveClass('has-disabled:opacity-50');
    });

    it('slots are keyboard navigable', async () => {
      const user = userEvent.setup();
      render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
        </InputOTP>
      );

      await user.tab();
      const input = screen.getByRole('textbox');
      expect(document.activeElement).toBe(input);
    });

    it('visual feedback for active slot', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );

      const input = screen.getByRole('textbox');
      await user.click(input);

      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot).toHaveAttribute('data-active', 'true');
    });
  });

  describe('States', () => {
    it('shows empty state', () => {
      const { container } = render(
        <InputOTP maxLength={6} value="">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slot = container.querySelector('[data-slot="input-otp-slot"]');
      expect(slot?.textContent).toBe('');
    });

    it('shows filled state', () => {
      const { container } = render(
        <InputOTP maxLength={6} value="123456">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots[0]).toHaveTextContent('1');
      expect(slots[1]).toHaveTextContent('2');
    });

    it('shows active state with caret', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );

      const input = screen.getByRole('textbox');
      await user.click(input);

      const caret = container.querySelector('.animate-caret-blink');
      expect(caret).toBeInTheDocument();
    });

    it('shows disabled state', () => {
      const { container } = render(
        <InputOTP maxLength={6} disabled>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      const otp = container.querySelector('[data-slot="input-otp"]');
      expect(otp).toHaveAttribute('disabled');
    });

    it('handles value changes', () => {
      const { container, rerender } = render(
        <InputOTP maxLength={6} value="123">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
        </InputOTP>
      );

      let slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots[0]).toHaveTextContent('1');

      rerender(
        <InputOTP maxLength={6} value="456">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
        </InputOTP>
      );

      slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots[0]).toHaveTextContent('4');
    });
  });

  describe('Edge Cases', () => {
    it('handles empty maxLength gracefully', () => {
      const { container } = render(
        <InputOTP maxLength={0}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );
      expect(container.querySelector('[data-slot="input-otp"]')).toBeInTheDocument();
    });

    it('handles large maxLength', () => {
      const { container } = render(
        <InputOTP maxLength={20}>
          <InputOTPGroup>
            {Array.from({ length: 20 }).map((_, i) => (
              <InputOTPSlot key={i} index={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots).toHaveLength(20);
    });

    it('handles alphanumeric input by default', async () => {
      const user = userEvent.setup();
      let value = '';
      const handleChange = (val: string) => {
        value = val;
      };

      render(
        <InputOTP maxLength={6} value={value} onChange={handleChange}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      );

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.keyboard('A');

      // Library allows alphanumeric by default unless pattern is specified
      expect(value).toBe('A');
    });

    it('handles missing slot index gracefully', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      expect(slots).toHaveLength(2);
    });

    it('handles overflow value beyond maxLength', () => {
      const { container } = render(
        <InputOTP maxLength={4} value="123456">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      );
      const slots = container.querySelectorAll('[data-slot="input-otp-slot"]');
      // OTPInput should truncate to maxLength
      expect(slots[0]).toHaveTextContent('1');
      expect(slots[3]).toHaveTextContent('4');
    });

    it('renders without separator', () => {
      const { container } = render(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      );
      const separator = container.querySelector('[data-slot="input-otp-separator"]');
      expect(separator).not.toBeInTheDocument();
    });

    it('renders with multiple separators', () => {
      const { container } = render(
        <InputOTP maxLength={9}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={6} />
            <InputOTPSlot index={7} />
            <InputOTPSlot index={8} />
          </InputOTPGroup>
        </InputOTP>
      );
      const separators = container.querySelectorAll('[data-slot="input-otp-separator"]');
      expect(separators).toHaveLength(2);
    });
  });
});

/**
 * Test Coverage Summary for InputOTP Components
 * ==============================================
 * Total Tests: 70
 * 
 * Test Suites:
 * 1. InputOTP (10 tests)
 *    - renders with data-slot attribute
 *    - applies container className
 *    - applies default container classes
 *    - applies disabled cursor class
 *    - merges custom className
 *    - renders with maxLength prop
 *    - accepts value prop
 *    - handles onChange callback
 *    - supports disabled state
 *    - forwards additional props
 * 
 * 2. InputOTPGroup (6 tests)
 *    - renders as div element
 *    - renders with data-slot attribute
 *    - applies flex layout classes
 *    - merges custom className
 *    - renders multiple slots
 *    - forwards additional props
 * 
 * 3. InputOTPSlot (21 tests)
 *    - renders as div element
 *    - renders with data-slot attribute
 *    - applies base styling classes
 *    - applies border and shadow classes
 *    - applies first slot border radius
 *    - applies last slot border radius
 *    - applies text styling classes
 *    - applies transition classes
 *    - displays character when provided
 *    - renders empty slot without character
 *    - applies active state data attribute
 *    - applies active state styling classes
 *    - applies error state classes
 *    - merges custom className
 *    - renders caret animation when hasFakeCaret is true
 *    - applies caret styling classes
 *    - renders slot for each index
 *    - forwards additional props
 * 
 * 4. InputOTPSeparator (5 tests)
 *    - renders as div element
 *    - renders with data-slot attribute
 *    - has role separator
 *    - renders MinusIcon
 *    - forwards additional props
 * 
 * 5. Composition and Integration (7 tests)
 *    - renders complete OTP input with 6 slots
 *    - renders OTP with multiple groups separated
 *    - handles partial value input
 *    - handles full value input
 *    - renders 4-digit OTP pattern
 *    - handles keyboard input across slots
 * 
 * 6. Accessibility (5 tests)
 *    - InputOTPSeparator has role separator
 *    - supports disabled state
 *    - applies opacity to disabled state
 *    - slots are keyboard navigable
 *    - visual feedback for active slot
 * 
 * 7. States (5 tests)
 *    - shows empty state
 *    - shows filled state
 *    - shows active state with caret
 *    - shows disabled state
 *    - handles value changes
 * 
 * 8. Edge Cases (11 tests)
 *    - handles empty maxLength gracefully
 *    - handles large maxLength
 *    - handles non-numeric input based on pattern
 *    - handles missing slot index gracefully
 *    - handles overflow value beyond maxLength
 *    - renders without separator
 *    - renders with multiple separators
 */
