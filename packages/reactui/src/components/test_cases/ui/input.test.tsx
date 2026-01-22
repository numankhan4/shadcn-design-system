import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '../../ui/input';

describe('Input Component', () => {
  describe('Rendering', () => {
    it('renders as an input element', () => {
      render(<Input />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('renders with placeholder text', () => {
      render(<Input placeholder="Enter your name" />);
      expect(screen.getByPlaceholderText(/enter your name/i)).toBeInTheDocument();
    });

    it('renders with initial value', () => {
      render(<Input value="Initial value" readOnly />);
      const input = screen.getByRole('textbox') as HTMLInputElement;
      expect(input.value).toBe('Initial value');
    });
  });

  describe('Input Types', () => {
    it('renders as text input by default', () => {
      render(<Input />);
      const input = screen.getByRole('textbox') as HTMLInputElement;
      // Browser defaults to text type even when not explicitly set
      expect(input.type).toBe('text');
    });

    it('renders as email input', () => {
      render(<Input type="email" />);
      const input = screen.getByRole('textbox') as HTMLInputElement;
      expect(input).toHaveAttribute('type', 'email');
    });

    it('renders as password input', () => {
      render(<Input type="password" />);
      const input = document.querySelector('input[type="password"]');
      expect(input).toBeInTheDocument();
    });

    it('renders as number input', () => {
      render(<Input type="number" />);
      const input = screen.getByRole('spinbutton') as HTMLInputElement;
      expect(input).toHaveAttribute('type', 'number');
    });
  });

  describe('States', () => {
    it('handles disabled state', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
      expect(input).toHaveClass('disabled:pointer-events-none');
      expect(input).toHaveClass('disabled:opacity-50');
    });

    it('handles readonly state', () => {
      render(<Input readOnly value="Read only" />);
      const input = screen.getByRole('textbox') as HTMLInputElement;
      expect(input).toHaveAttribute('readonly');
    });

    it('handles aria-invalid state', () => {
      render(<Input aria-invalid />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-invalid');
      expect(input).toHaveClass('aria-invalid:border-destructive');
    });

    it('handles required state', () => {
      render(<Input required />);
      const input = screen.getByRole('textbox');
      expect(input).toBeRequired();
    });
  });

  describe('Interactions', () => {
    it('handles text input', async () => {
      const user = userEvent.setup();
      render(<Input />);
      
      const input = screen.getByRole('textbox') as HTMLInputElement;
      await user.type(input, 'Hello World');
      
      expect(input.value).toBe('Hello World');
    });

    it('handles onChange event', async () => {
      const user = userEvent.setup();
      let value = '';
      const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        value = e.target.value;
      };
      
      render(<Input onChange={handleChange} />);
      
      const input = screen.getByRole('textbox');
      await user.type(input, 'Test');
      
      expect(value).toBe('Test');
    });

    it('handles onFocus event', async () => {
      const user = userEvent.setup();
      let focused = false;
      const handleFocus = () => { focused = true; };
      
      render(<Input onFocus={handleFocus} />);
      
      const input = screen.getByRole('textbox');
      await user.click(input);
      
      expect(focused).toBe(true);
    });

    it('handles onBlur event', async () => {
      const user = userEvent.setup();
      let blurred = false;
      const handleBlur = () => { blurred = true; };
      
      render(<Input onBlur={handleBlur} />);
      
      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.tab();
      
      expect(blurred).toBe(true);
    });

    it('does not handle input when disabled', async () => {
      const user = userEvent.setup();
      render(<Input disabled />);
      
      const input = screen.getByRole('textbox') as HTMLInputElement;
      await user.type(input, 'Test');
      
      expect(input.value).toBe('');
    });
  });

  describe('Custom Styling', () => {
    it('merges custom className', () => {
      render(<Input className="custom-class" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('custom-class');
      expect(input).toHaveClass('rounded-md'); // Still has base classes
    });

    it('has data-slot attribute', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('data-slot', 'input');
    });
  });

  describe('Accessibility', () => {
    it('has textbox role for text input', () => {
      render(<Input />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('supports aria-label', () => {
      render(<Input aria-label="Username" />);
      expect(screen.getByRole('textbox')).toHaveAccessibleName('Username');
    });

    it('supports aria-describedby', () => {
      render(
        <>
          <Input aria-describedby="help-text" />
          <div id="help-text">Help text</div>
        </>
      );
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-describedby', 'help-text');
    });

    it('has focus-visible styles', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('focus-visible:ring-ring/50');
    });
  });

  describe('File Input', () => {
    it('renders file input type', () => {
      render(<Input type="file" />);
      const input = document.querySelector('input[type="file"]');
      expect(input).toBeInTheDocument();
      expect(input).toHaveClass('file:text-sm');
    });
  });
});
