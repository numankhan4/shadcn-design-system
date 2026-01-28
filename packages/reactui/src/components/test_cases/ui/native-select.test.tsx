import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { NativeSelect, NativeSelectOption, NativeSelectOptGroup } from '../../ui/native-select';

describe('NativeSelect Component', () => {
  describe('Rendering', () => {
    it('renders with wrapper and select element', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const wrapper = container.querySelector('[data-slot="native-select-wrapper"]');
      const select = container.querySelector('[data-slot="native-select"]');
      
      expect(wrapper).not.toBeNull();
      expect(select).not.toBeNull();
    });

    it('renders chevron icon', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const icon = container.querySelector('[data-slot="native-select-icon"]');
      expect(icon).not.toBeNull();
      expect(icon?.getAttribute('aria-hidden')).toBe('true');
    });

    it('renders with children options', () => {
      render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
          <NativeSelectOption value="2">Option 2</NativeSelectOption>
        </NativeSelect>
      );

      expect(screen.getByRole('option', { name: 'Option 1' })).toBeTruthy();
      expect(screen.getByRole('option', { name: 'Option 2' })).toBeTruthy();
    });

    it('renders with default value', () => {
      const { container } = render(
        <NativeSelect defaultValue="2">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
          <NativeSelectOption value="2">Option 2</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select') as HTMLSelectElement;
      expect(select.value).toBe('2');
    });
  });

  describe('Size Variants', () => {
    it('renders with default size', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('data-size')).toBe('default');
      expect(select?.className).toContain('h-9');
    });

    it('renders with sm size', () => {
      const { container } = render(
        <NativeSelect size="sm">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('data-size')).toBe('sm');
    });
  });

  describe('States', () => {
    it('renders disabled state', () => {
      const { container } = render(
        <NativeSelect disabled>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      const wrapper = container.querySelector('[data-slot="native-select-wrapper"]');
      
      expect(select?.hasAttribute('disabled')).toBe(true);
      expect(wrapper?.className).toContain('has-[select:disabled]:opacity-50');
    });

    it('renders with aria-invalid', () => {
      const { container } = render(
        <NativeSelect aria-invalid="true">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('aria-invalid')).toBe('true');
    });

    it('renders required state', () => {
      const { container } = render(
        <NativeSelect required>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.hasAttribute('required')).toBe(true);
    });
  });

  describe('User Interactions', () => {
    it('allows selecting an option', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
          <NativeSelectOption value="2">Option 2</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select') as HTMLSelectElement;
      await user.selectOptions(select, '2');
      
      expect(select.value).toBe('2');
    });

    it('calls onChange handler', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { container } = render(
        <NativeSelect onChange={handleChange}>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
          <NativeSelectOption value="2">Option 2</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select') as HTMLSelectElement;
      await user.selectOptions(select, '2');
      
      expect(handleChange).toHaveBeenCalled();
    });

    it('does not allow interaction when disabled', () => {
      const { container } = render(
        <NativeSelect disabled>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.className).toContain('disabled:pointer-events-none');
    });
  });

  describe('Styling Classes', () => {
    it('applies custom className', () => {
      const { container } = render(
        <NativeSelect className="custom-class">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.className).toContain('custom-class');
    });

    it('applies base styling classes', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.className).toContain('appearance-none');
      expect(select?.className).toContain('rounded-md');
      expect(select?.className).toContain('border');
    });

    it('has wrapper with relative positioning', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const wrapper = container.querySelector('[data-slot="native-select-wrapper"]');
      expect(wrapper?.className).toContain('relative');
    });
  });

  describe('Chevron Icon', () => {
    it('positions icon absolutely', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const icon = container.querySelector('[data-slot="native-select-icon"]');
      expect(icon?.className).toContain('absolute');
      expect(icon?.className).toContain('pointer-events-none');
    });

    it('has proper icon sizing', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const icon = container.querySelector('[data-slot="native-select-icon"]');
      expect(icon?.className).toContain('size-4');
    });
  });

  describe('Accessibility', () => {
    it('supports aria-label', () => {
      const { container } = render(
        <NativeSelect aria-label="Choose option">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('aria-label')).toBe('Choose option');
    });

    it('supports aria-labelledby', () => {
      const { container } = render(
        <NativeSelect aria-labelledby="select-label">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('aria-labelledby')).toBe('select-label');
    });

    it('supports aria-describedby', () => {
      const { container } = render(
        <NativeSelect aria-describedby="select-hint">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('aria-describedby')).toBe('select-hint');
    });

    it('icon has aria-hidden', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const icon = container.querySelector('[data-slot="native-select-icon"]');
      expect(icon?.getAttribute('aria-hidden')).toBe('true');
    });
  });

  describe('NativeSelectOption Component', () => {
    it('renders option with value', () => {
      render(
        <NativeSelect>
          <NativeSelectOption value="test">Test Option</NativeSelectOption>
        </NativeSelect>
      );

      const option = screen.getByRole('option', { name: 'Test Option' }) as HTMLOptionElement;
      expect(option.value).toBe('test');
    });

    it('renders disabled option', () => {
      render(
        <NativeSelect>
          <NativeSelectOption value="1" disabled>Disabled Option</NativeSelectOption>
        </NativeSelect>
      );

      const option = screen.getByRole('option', { name: 'Disabled Option' }) as HTMLOptionElement;
      expect(option.disabled).toBe(true);
    });

    it('renders selected option', () => {
      render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
          <NativeSelectOption value="2" selected>Option 2</NativeSelectOption>
        </NativeSelect>
      );

      const option = screen.getByRole('option', { name: 'Option 2' }) as HTMLOptionElement;
      expect(option.selected).toBe(true);
    });

    it('has data-slot attribute', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const option = container.querySelector('[data-slot="native-select-option"]');
      expect(option).not.toBeNull();
    });
  });

  describe('NativeSelectOptGroup Component', () => {
    it('renders optgroup with label', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOptGroup label="Group 1">
            <NativeSelectOption value="1">Option 1</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      );

      const optgroup = container.querySelector('optgroup');
      expect(optgroup?.getAttribute('label')).toBe('Group 1');
    });

    it('renders multiple optgroups', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOptGroup label="Fruits">
            <NativeSelectOption value="apple">Apple</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Vegetables">
            <NativeSelectOption value="carrot">Carrot</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      );

      const optgroups = container.querySelectorAll('optgroup');
      expect(optgroups.length).toBe(2);
    });

    it('renders disabled optgroup', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOptGroup label="Disabled Group" disabled>
            <NativeSelectOption value="1">Option 1</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      );

      const optgroup = container.querySelector('optgroup');
      expect(optgroup?.hasAttribute('disabled')).toBe(true);
    });

    it('applies custom className to optgroup', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOptGroup label="Group 1" className="custom-group">
            <NativeSelectOption value="1">Option 1</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      );

      const optgroup = container.querySelector('optgroup');
      expect(optgroup?.className).toContain('custom-group');
    });

    it('has data-slot attribute', () => {
      const { container } = render(
        <NativeSelect>
          <NativeSelectOptGroup label="Group 1">
            <NativeSelectOption value="1">Option 1</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      );

      const optgroup = container.querySelector('[data-slot="native-select-optgroup"]');
      expect(optgroup).not.toBeNull();
    });
  });

  describe('Form Integration', () => {
    it('works with form name attribute', () => {
      const { container } = render(
        <form>
          <NativeSelect name="choice">
            <NativeSelectOption value="1">Option 1</NativeSelectOption>
          </NativeSelect>
        </form>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('name')).toBe('choice');
    });

    it('supports form validation with required', () => {
      const { container } = render(
        <form>
          <NativeSelect name="choice" required>
            <NativeSelectOption value="">Select...</NativeSelectOption>
            <NativeSelectOption value="1">Option 1</NativeSelectOption>
          </NativeSelect>
        </form>
      );

      const select = container.querySelector('select');
      expect(select?.hasAttribute('required')).toBe(true);
    });

    it('maintains selected value in form', () => {
      const { container } = render(
        <form>
          <NativeSelect name="choice" defaultValue="1">
            <NativeSelectOption value="1">Option 1</NativeSelectOption>
            <NativeSelectOption value="2">Option 2</NativeSelectOption>
          </NativeSelect>
        </form>
      );

      const select = container.querySelector('select') as HTMLSelectElement;
      expect(select.value).toBe('1');
    });
  });

  describe('Edge Cases', () => {
    it('renders without options', () => {
      const { container } = render(<NativeSelect />);
      const select = container.querySelector('select');
      expect(select).not.toBeNull();
    });

    it('renders with single option', () => {
      render(
        <NativeSelect>
          <NativeSelectOption value="only">Only Option</NativeSelectOption>
        </NativeSelect>
      );

      const option = screen.getByRole('option', { name: 'Only Option' });
      expect(option).toBeTruthy();
    });

    it('handles many options', () => {
      const { container } = render(
        <NativeSelect>
          {Array.from({ length: 50 }, (_, i) => (
            <NativeSelectOption key={i} value={`option-${i}`}>
              Option {i}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      );

      const options = container.querySelectorAll('[data-slot="native-select-option"]');
      expect(options.length).toBe(50);
    });
  });

  describe('Additional Props', () => {
    it('forwards id attribute', () => {
      const { container } = render(
        <NativeSelect id="my-select">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('id')).toBe('my-select');
    });

    it('forwards name attribute', () => {
      const { container } = render(
        <NativeSelect name="my-select-name">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = container.querySelector('select');
      expect(select?.getAttribute('name')).toBe('my-select-name');
    });

    it('forwards data-testid', () => {
      render(
        <NativeSelect data-testid="custom-select">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
        </NativeSelect>
      );

      const select = screen.getByTestId('custom-select');
      expect(select).toBeTruthy();
    });
  });
});
