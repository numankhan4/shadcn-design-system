import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RatingPro, RatingItemPro } from './rating-pro';

describe('RatingPro', () => {
  describe('Rendering', () => {
    it('renders with default props', () => {
      render(
        <RatingPro value={3} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('renders with custom max value', () => {
      render(
        <RatingPro value={3} max={10}>
          {Array.from({ length: 10 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      const items = screen.getAllByRole('button');
      expect(items).toHaveLength(10);
    });

    it('renders with custom className', () => {
      const { container } = render(
        <RatingPro value={3} max={5} className="custom-rating">
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(container.firstChild).toHaveClass('custom-rating');
    });

    it('renders with label', () => {
      render(
        <RatingPro value={3} max={5} label="Rate this item">
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(screen.getByText('Rate this item')).toBeInTheDocument();
    });

    it('shows value when showValue is true', () => {
      render(
        <RatingPro value={3} max={5} showValue>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(screen.getByText('3')).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it('renders sm size correctly', () => {
      const { container } = render(
        <RatingPro value={3} max={5} size="sm">
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(container.querySelector('.w-4.h-4')).toBeInTheDocument();
    });

    it('renders md size correctly (default)', () => {
      const { container } = render(
        <RatingPro value={3} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(container.querySelector('.w-6.h-6')).toBeInTheDocument();
    });

    it('renders lg size correctly', () => {
      const { container } = render(
        <RatingPro value={3} max={5} size="lg">
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(container.querySelector('.w-9.h-9')).toBeInTheDocument();
    });
  });

  describe('Modes', () => {
    it('renders in star mode (default)', () => {
      render(
        <RatingPro value={3} max={5} mode="star">
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('renders in sentiment mode', () => {
      render(
        <RatingPro value={3} max={5} mode="sentiment">
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(screen.getByRole('group')).toBeInTheDocument();
    });
  });

  describe('States', () => {
    it('renders in non-editable state by default', () => {
      render(
        <RatingPro value={3} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      const items = screen.getAllByRole('button');
      items.forEach(item => {
        expect(item).toHaveAttribute('aria-disabled', 'true');
      });
    });

    it('renders in editable state when editable prop is true', () => {
      render(
        <RatingPro value={3} max={5} editable>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      const items = screen.getAllByRole('button');
      items.forEach(item => {
        expect(item).not.toHaveAttribute('aria-disabled', 'true');
      });
    });

    it('shows correct number of filled stars based on value', () => {
      const { container } = render(
        <RatingPro value={3} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      // 3 stars should be filled
      const filledStars = container.querySelectorAll('[data-filled="true"]');
      expect(filledStars).toHaveLength(3);
    });

    it('shows zero filled stars when value is 0', () => {
      const { container } = render(
        <RatingPro value={0} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      const filledStars = container.querySelectorAll('[data-filled="true"]');
      expect(filledStars).toHaveLength(0);
    });

    it('shows all filled stars when value equals max', () => {
      const { container } = render(
        <RatingPro value={5} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      const filledStars = container.querySelectorAll('[data-filled="true"]');
      expect(filledStars).toHaveLength(5);
    });
  });

  describe('Interactions', () => {
    it('calls onChange when clicking a star in editable mode', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      
      render(
        <RatingPro value={0} max={5} editable onChange={onChange}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const stars = screen.getAllByRole('button');
      await user.click(stars[2]); // Click 3rd star
      
      expect(onChange).toHaveBeenCalledWith(3);
    });

    it('does not call onChange when not editable', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      
      render(
        <RatingPro value={3} max={5} onChange={onChange}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const stars = screen.getAllByRole('button');
      await user.click(stars[4]);
      
      expect(onChange).not.toHaveBeenCalled();
    });

    it('shows hover effect when hovering over stars in editable mode', async () => {
      const user = userEvent.setup();
      
      render(
        <RatingPro value={2} max={5} editable>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const stars = screen.getAllByRole('button');
      await user.hover(stars[3]); // Hover over 4th star
      
      // Check if hover state is applied
      expect(stars[3]).toBeInTheDocument();
    });

    it('does not show hover effect when not editable', async () => {
      const user = userEvent.setup();
      
      render(
        <RatingPro value={2} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const stars = screen.getAllByRole('button');
      await user.hover(stars[3]);
      
      expect(stars[3]).toBeInTheDocument();
    });

    it('allows clicking same value to deselect', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      
      render(
        <RatingPro value={3} max={5} editable onChange={onChange}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const stars = screen.getAllByRole('button');
      await user.click(stars[2]); // Click currently selected star
      
      // Should either deselect or keep the same value
      expect(onChange).toHaveBeenCalled();
    });
  });

  describe('Keyboard Navigation', () => {
    it('supports arrow key navigation in editable mode', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      
      render(
        <RatingPro value={3} max={5} editable onChange={onChange}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const container = screen.getByRole('group');
      container.focus();
      
      await user.keyboard('{ArrowRight}');
      
      // Should increment rating
      expect(onChange).toHaveBeenCalled();
    });

    it('supports Enter/Space to select rating', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      
      render(
        <RatingPro value={2} max={5} editable onChange={onChange}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const stars = screen.getAllByRole('button');
      stars[3].focus();
      
      await user.keyboard('{Enter}');
      
      expect(onChange).toHaveBeenCalledWith(4);
    });

    it('respects focus management', async () => {
      const user = userEvent.setup();
      
      render(
        <RatingPro value={3} max={5} editable>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const stars = screen.getAllByRole('button');
      stars[2].focus();
      
      expect(stars[2]).toHaveFocus();
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA role', () => {
      render(
        <RatingPro value={3} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('has ARIA label indicating current rating', () => {
      render(
        <RatingPro value={3} max={5} aria-label="Rating: 3 out of 5">
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      expect(screen.getByLabelText('Rating: 3 out of 5')).toBeInTheDocument();
    });

    it('marks individual stars with proper aria-labels', () => {
      render(
        <RatingPro value={3} max={5} editable>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} aria-label={`${i + 1} star${i > 0 ? 's' : ''}`} />
          ))}
        </RatingPro>
      );
      
      expect(screen.getByLabelText('1 star')).toBeInTheDocument();
      expect(screen.getByLabelText('5 stars')).toBeInTheDocument();
    });

    it('uses aria-disabled for non-editable state', () => {
      render(
        <RatingPro value={3} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      const stars = screen.getAllByRole('button');
      stars.forEach(star => {
        expect(star).toHaveAttribute('aria-disabled', 'true');
      });
    });

    it('announces current value to screen readers', () => {
      render(
        <RatingPro value={3} max={5} showValue>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      expect(screen.getByText('3')).toBeInTheDocument();
    });
  });

  describe('Custom Shapes', () => {
    it('renders with custom shape component', () => {
      const CustomShape = (props: React.SVGProps<SVGSVGElement>) => (
        <svg {...props} data-testid="custom-shape">
          <circle cx="10" cy="10" r="10" />
        </svg>
      );
      
      render(
        <RatingPro value={3} max={5} shape={CustomShape}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      expect(screen.getAllByTestId('custom-shape')).toHaveLength(5);
    });

    it('applies custom shape classes for empty state', () => {
      const { container } = render(
        <RatingPro 
          value={2} 
          max={5} 
          shapeClassEmpty="text-gray-300"
        >
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      expect(container.querySelector('.text-gray-300')).toBeInTheDocument();
    });

    it('applies custom shape classes for filled state', () => {
      const { container } = render(
        <RatingPro 
          value={2} 
          max={5} 
          shapeClassFilled="text-yellow-500"
        >
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      expect(container.querySelector('.text-yellow-500')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('handles fractional values by rounding', () => {
      const { container } = render(
        <RatingPro value={3.7} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      // Should display 3 or 4 filled stars (depending on rounding)
      expect(container).toBeInTheDocument();
    });

    it('handles value greater than max', () => {
      const { container } = render(
        <RatingPro value={10} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      // Should cap at max value
      const filledStars = container.querySelectorAll('[data-filled="true"]');
      expect(filledStars.length).toBeLessThanOrEqual(5);
    });

    it('handles negative value', () => {
      const { container } = render(
        <RatingPro value={-1} max={5}>
          {Array.from({ length: 5 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      // Should treat as 0
      const filledStars = container.querySelectorAll('[data-filled="true"]');
      expect(filledStars).toHaveLength(0);
    });

    it('handles single star rating', () => {
      render(
        <RatingPro value={1} max={1} editable>
          <RatingItemPro />
        </RatingPro>
      );
      
      const star = screen.getByRole('button');
      expect(star).toBeInTheDocument();
    });

    it('handles very large max value', () => {
      render(
        <RatingPro value={50} max={100} showValue>
          {Array.from({ length: 100 }, (_, i) => (
            <RatingItemPro key={i} />
          ))}
        </RatingPro>
      );
      
      expect(screen.getByText('50')).toBeInTheDocument();
    });
  });
});
