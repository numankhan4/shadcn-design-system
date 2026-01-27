import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import * as React from 'react';
import { Slider } from '../../ui/slider';

describe('Slider Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<Slider defaultValue={[50]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toBeInTheDocument();
    });

    it('renders with data-slot attribute on root', () => {
      render(<Slider defaultValue={[50]} />);
      
      const slider = screen.getByRole('slider').closest('[data-slot="slider"]');
      expect(slider).toBeInTheDocument();
    });

    it('renders track with data-slot attribute', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const track = container.querySelector('[data-slot="slider-track"]');
      expect(track).toBeInTheDocument();
    });

    it('renders range with data-slot attribute', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const range = container.querySelector('[data-slot="slider-range"]');
      expect(range).toBeInTheDocument();
    });

    it('renders thumb with data-slot attribute', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const thumb = container.querySelector('[data-slot="slider-thumb"]');
      expect(thumb).toBeInTheDocument();
    });

    it('renders single thumb by default', () => {
      render(<Slider defaultValue={[50]} />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders).toHaveLength(1);
    });

    it('renders multiple thumbs for range slider', () => {
      render(<Slider defaultValue={[25, 75]} />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders).toHaveLength(2);
    });
  });

  describe('Default Values', () => {
    it('applies default min value of 0', () => {
      render(<Slider defaultValue={[50]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemin', '0');
    });

    it('applies default max value of 100', () => {
      render(<Slider defaultValue={[50]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemax', '100');
    });

    it('applies custom min value', () => {
      render(<Slider defaultValue={[50]} min={10} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemin', '10');
    });

    it('applies custom max value', () => {
      render(<Slider defaultValue={[50]} max={200} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemax', '200');
    });

    it('sets initial value with defaultValue', () => {
      render(<Slider defaultValue={[30]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuenow', '30');
    });
  });

  describe('Controlled Component', () => {
    it('renders with controlled value prop', () => {
      render(<Slider value={[60]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuenow', '60');
    });

    it('updates when controlled value changes', () => {
      const { rerender } = render(<Slider value={[30]} />);
      
      let slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuenow', '30');

      rerender(<Slider value={[70]} />);
      
      slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuenow', '70');
    });

    it('accepts onValueChange callback', () => {
      const handleChange = vi.fn();
      
      render(<Slider defaultValue={[50]} onValueChange={handleChange} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toBeInTheDocument();
    });
  });

  describe('Range Slider', () => {
    it('renders two thumbs for range', () => {
      render(<Slider defaultValue={[20, 80]} />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders).toHaveLength(2);
    });

    it('sets correct values for both thumbs', () => {
      render(<Slider defaultValue={[25, 75]} />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders[0]).toHaveAttribute('aria-valuenow', '25');
      expect(sliders[1]).toHaveAttribute('aria-valuenow', '75');
    });

    it('applies minimum label to first thumb', () => {
      render(<Slider defaultValue={[25, 75]} aria-label="Volume" />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders[0]).toHaveAttribute('aria-label', 'Volume minimum');
    });

    it('applies maximum label to second thumb', () => {
      render(<Slider defaultValue={[25, 75]} aria-label="Volume" />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders[1]).toHaveAttribute('aria-label', 'Volume maximum');
    });

    it('handles triple thumb slider', () => {
      render(<Slider defaultValue={[20, 50, 80]} />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders).toHaveLength(3);
    });
  });

  describe('States', () => {
    it('applies disabled state', () => {
      render(<Slider defaultValue={[50]} disabled />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('data-disabled');
    });

    it('applies disabled opacity class to container', () => {
      const { container } = render(<Slider defaultValue={[50]} disabled />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toHaveClass('data-[disabled]:opacity-50');
    });

    it('does not trigger onChange when disabled', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      
      render(<Slider defaultValue={[50]} disabled onValueChange={handleChange} />);
      
      const slider = screen.getByRole('slider');
      await user.click(slider);
      
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe('Orientation', () => {
    it('defaults to horizontal orientation', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toHaveAttribute('data-orientation', 'horizontal');
    });

    it('applies vertical orientation', () => {
      const { container } = render(<Slider defaultValue={[50]} orientation="vertical" />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toHaveAttribute('data-orientation', 'vertical');
    });

    it('applies horizontal track classes', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const track = container.querySelector('[data-slot="slider-track"]');
      expect(track).toHaveClass('data-[orientation=horizontal]:h-1.5');
      expect(track).toHaveClass('data-[orientation=horizontal]:w-full');
    });

    it('applies vertical track classes', () => {
      const { container } = render(<Slider defaultValue={[50]} orientation="vertical" />);
      
      const track = container.querySelector('[data-slot="slider-track"]');
      expect(track).toHaveClass('data-[orientation=vertical]:h-full');
      expect(track).toHaveClass('data-[orientation=vertical]:w-1.5');
    });
  });

  describe('Step Behavior', () => {
    it('accepts step prop', () => {
      render(<Slider defaultValue={[50]} step={10} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toBeInTheDocument();
    });

    it('renders with custom step value', () => {
      render(<Slider defaultValue={[50]} step={5} />);
      
      const slider = screen.getByRole('slider');
      // Radix UI handles step internally, verifying component renders correctly
      expect(slider).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper role attribute', () => {
      render(<Slider defaultValue={[50]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toBeInTheDocument();
    });

    it('supports aria-label', () => {
      render(<Slider defaultValue={[50]} aria-label="Volume control" />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-label', 'Volume control');
    });

    it('accepts aria-labelledby prop', () => {
      render(
        <div>
          <label id="volume-label">Volume</label>
          <Slider defaultValue={[50]} aria-labelledby="volume-label" />
        </div>
      );
      
      const slider = screen.getByRole('slider');
      // Component accepts the prop without errors
      expect(slider).toBeInTheDocument();
    });

    it('has aria-valuemin attribute', () => {
      render(<Slider defaultValue={[50]} min={0} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemin', '0');
    });

    it('has aria-valuemax attribute', () => {
      render(<Slider defaultValue={[50]} max={100} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemax', '100');
    });

    it('has aria-valuenow attribute', () => {
      render(<Slider defaultValue={[75]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuenow', '75');
    });

    it('is keyboard accessible', () => {
      render(<Slider defaultValue={[50]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('tabindex', '0');
    });
  });

  describe('Custom Styling', () => {
    it('applies custom className to root', () => {
      const { container } = render(<Slider defaultValue={[50]} className="custom-slider" />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toHaveClass('custom-slider');
    });

    it('merges custom className with default classes', () => {
      const { container } = render(<Slider defaultValue={[50]} className="custom-class" />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toHaveClass('custom-class');
      expect(sliderRoot).toHaveClass('relative');
      expect(sliderRoot).toHaveClass('flex');
    });

    it('applies default layout classes', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toHaveClass('relative');
      expect(sliderRoot).toHaveClass('flex');
      expect(sliderRoot).toHaveClass('w-full');
    });

    it('applies touch-none class for touch handling', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toHaveClass('touch-none');
    });

    it('applies select-none class', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toHaveClass('select-none');
    });

    it('applies track styling classes', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const track = container.querySelector('[data-slot="slider-track"]');
      expect(track).toHaveClass('bg-muted');
      expect(track).toHaveClass('relative');
      expect(track).toHaveClass('grow');
      expect(track).toHaveClass('overflow-hidden');
      expect(track).toHaveClass('rounded-full');
    });

    it('applies range styling classes', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const range = container.querySelector('[data-slot="slider-range"]');
      expect(range).toHaveClass('bg-primary');
      expect(range).toHaveClass('absolute');
    });

    it('applies thumb styling classes', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const thumb = container.querySelector('[data-slot="slider-thumb"]');
      expect(thumb).toHaveClass('border-primary');
      expect(thumb).toHaveClass('ring-ring/50');
      expect(thumb).toHaveClass('block');
      expect(thumb).toHaveClass('size-4');
      expect(thumb).toHaveClass('rounded-full');
      expect(thumb).toHaveClass('border');
      expect(thumb).toHaveClass('bg-white');
      expect(thumb).toHaveClass('shadow-sm');
    });

    it('applies hover ring classes to thumb', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const thumb = container.querySelector('[data-slot="slider-thumb"]');
      expect(thumb).toHaveClass('hover:ring-4');
    });

    it('applies focus-visible ring classes to thumb', () => {
      const { container } = render(<Slider defaultValue={[50]} />);
      
      const thumb = container.querySelector('[data-slot="slider-thumb"]');
      expect(thumb).toHaveClass('focus-visible:ring-4');
      expect(thumb).toHaveClass('focus-visible:outline-hidden');
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined defaultValue gracefully', () => {
      render(<Slider />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toBeInTheDocument();
    });

    it('handles single value in array', () => {
      render(<Slider defaultValue={[50]} />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders).toHaveLength(1);
    });

    it('handles empty array defaultValue', () => {
      const { container } = render(<Slider defaultValue={[]} />);
      
      const sliderRoot = container.querySelector('[data-slot="slider"]');
      expect(sliderRoot).toBeInTheDocument();
      // Empty array creates no thumbs
      const thumbs = screen.queryAllByRole('slider');
      expect(thumbs).toHaveLength(0);
    });

    it('handles min equal to max', () => {
      render(<Slider defaultValue={[50]} min={50} max={50} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemin', '50');
      expect(slider).toHaveAttribute('aria-valuemax', '50');
    });

    it('handles negative min value', () => {
      render(<Slider defaultValue={[0]} min={-100} max={100} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemin', '-100');
    });

    it('handles negative max value', () => {
      render(<Slider defaultValue={[-50]} min={-100} max={-10} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemax', '-10');
    });

    it('forwards additional props', () => {
      render(<Slider defaultValue={[50]} data-testid="custom-slider" />);
      
      const slider = screen.getByTestId('custom-slider');
      expect(slider).toBeInTheDocument();
    });

    it('handles very small step values', () => {
      render(<Slider defaultValue={[0.5]} min={0} max={1} step={0.1} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuenow', '0.5');
    });
  });

  describe('Keyboard Navigation', () => {
    it('allows keyboard interaction on thumb', async () => {
      const user = userEvent.setup();
      render(<Slider defaultValue={[50]} />);
      
      const slider = screen.getByRole('slider');
      slider.focus();
      
      expect(slider).toHaveFocus();
    });

    it('has correct tabindex for keyboard navigation', () => {
      render(<Slider defaultValue={[50]} />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('tabindex', '0');
    });
  });

  describe('Form Integration', () => {
    it('works with name prop for form submission', () => {
      render(<Slider defaultValue={[50]} name="volume" />);
      
      const slider = screen.getByRole('slider');
      expect(slider).toBeInTheDocument();
    });

    it('accepts id prop', () => {
      const { container } = render(<Slider defaultValue={[50]} id="volume-slider" />);
      
      // ID is applied to the root container
      const sliderRoot = container.querySelector('#volume-slider');
      expect(sliderRoot).toBeInTheDocument();
    });
  });

  describe('Value Computation', () => {
    it('computes values from defaultValue array', () => {
      render(<Slider defaultValue={[30, 70]} />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders[0]).toHaveAttribute('aria-valuenow', '30');
      expect(sliders[1]).toHaveAttribute('aria-valuenow', '70');
    });

    it('computes values from value array', () => {
      render(<Slider value={[40, 80]} />);
      
      const sliders = screen.getAllByRole('slider');
      expect(sliders[0]).toHaveAttribute('aria-valuenow', '40');
      expect(sliders[1]).toHaveAttribute('aria-valuenow', '80');
    });

    it('falls back to creating default thumb range when no value provided', () => {
      render(<Slider min={20} max={80} />);
      
      // Component creates two thumbs with min/max values based on internal logic
      const sliders = screen.getAllByRole('slider');
      expect(sliders.length).toBeGreaterThanOrEqual(1);
      expect(sliders[0]).toHaveAttribute('aria-valuemin', '20');
      expect(sliders[0]).toHaveAttribute('aria-valuemax', '80');
    });
  });
});


// Test Coverage:

// Rendering (7 tests) - All data-slot attributes, single/multiple thumbs
// Default Values (5 tests) - Min/max handling, default values
// Controlled Component (3 tests) - Value prop, updates, callbacks
// Range Slider (5 tests) - Multiple thumbs, proper labeling (minimum/maximum)
// States (3 tests) - Disabled state, opacity, interaction blocking
// Orientation (4 tests) - Horizontal/vertical with proper classes
// Step Behavior (2 tests) - Step prop acceptance
// Accessibility (7 tests) - ARIA attributes, keyboard navigation, labels
// Custom Styling (10 tests) - Classes, hover, focus states
// Edge Cases (8 tests) - Empty arrays, negative values, min=max
// Keyboard Navigation (2 tests) - Focus, tabindex
// Form Integration (2 tests) - Name, ID props
// Value Computation (3 tests) - Value arrays, fallback behavior