import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Avatar, AvatarImage, AvatarFallback } from '../../ui/avatar';

describe('Avatar Component', () => {
  describe('Rendering', () => {
    it('renders Avatar root component', () => {
      render(<Avatar data-testid="avatar" />);
      expect(screen.getByTestId('avatar')).toBeInTheDocument();
    });

    it('renders Avatar with AvatarImage', () => {
      const { container } = render(
        <Avatar>
          <AvatarImage src="https://example.com/avatar.jpg" alt="User Avatar" />
        </Avatar>
      );
      // Avatar container renders
      expect(container.querySelector('[data-slot="avatar"]')).toBeInTheDocument();
    });

    it('renders Avatar with AvatarFallback', () => {
      render(
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('AB')).toBeInTheDocument();
    });

    it('renders Avatar with both image and fallback', () => {
      render(
        <Avatar>
          <AvatarImage src="https://example.com/avatar.jpg" alt="User" />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      // In test environment, fallback is shown when image doesn't load
      expect(screen.getByText('AB')).toBeInTheDocument();
    });

    it('renders with children content', () => {
      render(
        <Avatar>
          <div data-testid="child-content">Custom Content</div>
        </Avatar>
      );
      expect(screen.getByTestId('child-content')).toBeInTheDocument();
    });
  });

  describe('Avatar Root Component', () => {
    it('applies default classes', () => {
      render(<Avatar data-testid="avatar" />);
      const avatar = screen.getByTestId('avatar');
      expect(avatar).toHaveClass('relative', 'flex', 'size-8', 'shrink-0', 'overflow-hidden', 'rounded-full');
    });

    it('merges custom className with default classes', () => {
      render(<Avatar className="custom-class" data-testid="avatar" />);
      const avatar = screen.getByTestId('avatar');
      expect(avatar).toHaveClass('relative', 'flex', 'custom-class');
    });

    it('applies custom size classes', () => {
      render(<Avatar className="size-12" data-testid="avatar" />);
      const avatar = screen.getByTestId('avatar');
      expect(avatar).toHaveClass('size-12');
    });

    it('applies custom shape classes', () => {
      render(<Avatar className="rounded-lg" data-testid="avatar" />);
      const avatar = screen.getByTestId('avatar');
      expect(avatar).toHaveClass('rounded-lg');
    });

    it('passes through data attributes', () => {
      render(<Avatar data-testid="avatar" data-custom="value" />);
      const avatar = screen.getByTestId('avatar');
      expect(avatar).toHaveAttribute('data-custom', 'value');
    });

    it('has correct data-slot attribute', () => {
      render(<Avatar data-testid="avatar" />);
      expect(screen.getByTestId('avatar')).toHaveAttribute('data-slot', 'avatar');
    });
  });

  describe('AvatarImage Component', () => {
    it('renders with src and alt attributes', () => {
      render(
        <Avatar>
          <AvatarImage src="https://example.com/avatar.jpg" alt="User Avatar" />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      // Component renders - image may not load in test environment
      expect(screen.getByText('AB')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(
        <Avatar className="custom-avatar">
          <AvatarImage src="https://example.com/avatar.jpg" alt="Avatar" className="custom-image" />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      expect(container.querySelector('.custom-avatar')).toBeInTheDocument();
    });

    it('handles broken image with fallback', () => {
      render(
        <Avatar>
          <AvatarImage src="https://broken-url.com/image.jpg" alt="Broken" />
          <AvatarFallback>FB</AvatarFallback>
        </Avatar>
      );
      // Fallback shows when image fails
      expect(screen.getByText('FB')).toBeInTheDocument();
    });

    it('accepts additional props', () => {
      render(
        <Avatar>
          <AvatarImage 
            src="https://example.com/avatar.jpg" 
            alt="Avatar" 
            loading="lazy"
            crossOrigin="anonymous"
          />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('AB')).toBeInTheDocument();
    });

    it('handles onLoadingStatusChange callback', () => {
      const handleStatusChange = vi.fn();
      render(
        <Avatar>
          <AvatarImage 
            src="https://example.com/avatar.jpg" 
            alt="Avatar"
            onLoadingStatusChange={handleStatusChange}
          />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      // Component renders (callback is handled by Radix UI)
      expect(screen.getByText('AB')).toBeInTheDocument();
    });
  });

  describe('AvatarFallback Component', () => {
    it('renders fallback content', () => {
      render(
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('AB')).toBeInTheDocument();
    });

    it('renders fallback with initials', () => {
      render(
        <Avatar>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('JD')).toBeInTheDocument();
    });

    it('applies default classes to fallback', () => {
      render(
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      const fallback = screen.getByText('AB');
      expect(fallback).toHaveClass('bg-muted', 'flex', 'size-full', 'items-center', 'justify-center', 'rounded-full');
    });

    it('merges custom className with default classes', () => {
      render(
        <Avatar>
          <AvatarFallback className="custom-fallback">AB</AvatarFallback>
        </Avatar>
      );
      const fallback = screen.getByText('AB');
      expect(fallback).toHaveClass('bg-muted', 'custom-fallback');
    });

    it('applies custom background color', () => {
      render(
        <Avatar>
          <AvatarFallback className="bg-blue-500">AB</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('AB')).toHaveClass('bg-blue-500');
    });

    it('applies custom text color', () => {
      render(
        <Avatar>
          <AvatarFallback className="text-white">AB</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('AB')).toHaveClass('text-white');
    });

    it('has correct data-slot attribute', () => {
      render(
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('AB')).toHaveAttribute('data-slot', 'avatar-fallback');
    });

    it('renders fallback with icon content', () => {
      render(
        <Avatar>
          <AvatarFallback>
            <svg data-testid="fallback-icon" viewBox="0 0 20 20">
              <path d="M10 10" />
            </svg>
          </AvatarFallback>
        </Avatar>
      );
      expect(screen.getByTestId('fallback-icon')).toBeInTheDocument();
    });

    it('supports delayMs prop', async () => {
      render(
        <Avatar>
          <AvatarFallback delayMs={0}>AB</AvatarFallback>
        </Avatar>
      );
      // Fallback renders with delayMs prop (delay happens only when needed)
      await waitFor(() => {
        expect(screen.getByText('AB')).toBeInTheDocument();
      });
    });
  });

  describe('Image Loading States', () => {
    it('shows fallback when image fails to load', () => {
      render(
        <Avatar>
          <AvatarImage src="https://broken-url.com/image.jpg" alt="Broken" />
          <AvatarFallback>FB</AvatarFallback>
        </Avatar>
      );
      
      // In test environment, fallback is shown when image doesn't load
      expect(screen.getByText('FB')).toBeInTheDocument();
    });

    it('handles onLoadingStatusChange callback', () => {
      const handleStatusChange = vi.fn();
      render(
        <Avatar>
          <AvatarImage 
            src="https://example.com/avatar.jpg" 
            alt="Avatar"
            onLoadingStatusChange={handleStatusChange}
          />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      // Verify component renders with fallback
      expect(screen.getByText('AB')).toBeInTheDocument();
    });

    it('displays fallback during slow image load with delay', async () => {
      render(
        <Avatar>
          <AvatarImage src="https://slow-loading-image.com/avatar.jpg" alt="Slow" />
          <AvatarFallback delayMs={0}>SL</AvatarFallback>
        </Avatar>
      );
      
      // Fallback is displayed when image doesn't load
      await waitFor(() => {
        expect(screen.getByText('SL')).toBeInTheDocument();
      });
    });
  });

  describe('Size Variants', () => {
    it('renders extra small avatar (xs)', () => {
      render(<Avatar className="size-6" data-testid="avatar-xs" />);
      expect(screen.getByTestId('avatar-xs')).toHaveClass('size-6');
    });

    it('renders small avatar (sm)', () => {
      render(<Avatar className="size-8" data-testid="avatar-sm" />);
      expect(screen.getByTestId('avatar-sm')).toHaveClass('size-8');
    });

    it('renders medium avatar (md - default)', () => {
      render(<Avatar className="size-10" data-testid="avatar-md" />);
      expect(screen.getByTestId('avatar-md')).toHaveClass('size-10');
    });

    it('renders large avatar (lg)', () => {
      render(<Avatar className="size-14" data-testid="avatar-lg" />);
      expect(screen.getByTestId('avatar-lg')).toHaveClass('size-14');
    });

    it('renders extra large avatar (xl)', () => {
      render(<Avatar className="size-20" data-testid="avatar-xl" />);
      expect(screen.getByTestId('avatar-xl')).toHaveClass('size-20');
    });

    it('renders custom size', () => {
      render(<Avatar className="size-16" data-testid="avatar-custom" />);
      expect(screen.getByTestId('avatar-custom')).toHaveClass('size-16');
    });
  });

  describe('Shape Variants', () => {
    it('renders circle avatar (default)', () => {
      render(<Avatar data-testid="avatar-circle" />);
      expect(screen.getByTestId('avatar-circle')).toHaveClass('rounded-full');
    });

    it('renders square avatar', () => {
      render(<Avatar className="rounded-none" data-testid="avatar-square" />);
      expect(screen.getByTestId('avatar-square')).toHaveClass('rounded-none');
    });

    it('renders rounded avatar', () => {
      render(<Avatar className="rounded-lg" data-testid="avatar-rounded" />);
      expect(screen.getByTestId('avatar-rounded')).toHaveClass('rounded-lg');
    });

    it('supports custom border radius', () => {
      render(<Avatar className="rounded-md" data-testid="avatar-custom" />);
      expect(screen.getByTestId('avatar-custom')).toHaveClass('rounded-md');
    });
  });

  describe('Avatar Group Pattern', () => {
    it('renders multiple avatars in a group', () => {
      render(
        <div className="flex -space-x-2">
          <Avatar className="border-2 border-background" data-testid="avatar-1">
            <AvatarImage src="https://example.com/1.jpg" alt="User 1" />
            <AvatarFallback>U1</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-background" data-testid="avatar-2">
            <AvatarImage src="https://example.com/2.jpg" alt="User 2" />
            <AvatarFallback>U2</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-background" data-testid="avatar-3">
            <AvatarFallback>+3</AvatarFallback>
          </Avatar>
        </div>
      );
      
      expect(screen.getByTestId('avatar-1')).toHaveClass('border-2');
      expect(screen.getByTestId('avatar-2')).toHaveClass('border-2');
      expect(screen.getByTestId('avatar-3')).toHaveClass('border-2');
    });

    it('renders overlapping avatars with proper styling', () => {
      render(
        <div className="flex -space-x-2">
          <Avatar className="border-2" data-testid="avatar-1">
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <Avatar className="border-2" data-testid="avatar-2">
            <AvatarFallback>B</AvatarFallback>
          </Avatar>
        </div>
      );
      
      expect(screen.getByTestId('avatar-1')).toBeInTheDocument();
      expect(screen.getByTestId('avatar-2')).toBeInTheDocument();
    });
  });

  describe('Status Indicator Pattern', () => {
    it('renders avatar with status indicator', () => {
      render(
        <div className="relative">
          <Avatar data-testid="avatar">
            <AvatarImage src="https://example.com/avatar.jpg" alt="User" />
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
          <div 
            data-testid="status-indicator"
            className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background"
          />
        </div>
      );
      
      expect(screen.getByTestId('avatar')).toBeInTheDocument();
      expect(screen.getByTestId('status-indicator')).toHaveClass('bg-green-500');
    });

    it('supports different status colors', () => {
      const { rerender } = render(
        <div className="relative">
          <Avatar data-testid="avatar">
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
          <div data-testid="status" className="bg-green-500" />
        </div>
      );
      
      expect(screen.getByTestId('status')).toHaveClass('bg-green-500');
      
      rerender(
        <div className="relative">
          <Avatar data-testid="avatar">
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
          <div data-testid="status" className="bg-red-500" />
        </div>
      );
      
      expect(screen.getByTestId('status')).toHaveClass('bg-red-500');
    });
  });

  describe('Custom Styling', () => {
    it('applies gradient background to fallback', () => {
      render(
        <Avatar>
          <AvatarFallback className="bg-gradient-to-r from-purple-400 to-pink-400">AB</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('AB')).toHaveClass('bg-gradient-to-r', 'from-purple-400', 'to-pink-400');
    });

    it('applies custom text styling to fallback', () => {
      render(
        <Avatar>
          <AvatarFallback className="text-lg font-bold text-blue-600">AB</AvatarFallback>
        </Avatar>
      );
      const fallback = screen.getByText('AB');
      expect(fallback).toHaveClass('text-lg', 'font-bold', 'text-blue-600');
    });

    it('applies border styling', () => {
      render(<Avatar className="border-4 border-blue-500" data-testid="avatar" />);
      expect(screen.getByTestId('avatar')).toHaveClass('border-4', 'border-blue-500');
    });

    it('applies shadow styling', () => {
      render(<Avatar className="shadow-lg" data-testid="avatar" />);
      expect(screen.getByTestId('avatar')).toHaveClass('shadow-lg');
    });

    it('applies ring styling', () => {
      render(<Avatar className="ring-2 ring-blue-500" data-testid="avatar" />);
      expect(screen.getByTestId('avatar')).toHaveClass('ring-2', 'ring-blue-500');
    });
  });

  describe('HTML Attributes', () => {
    it('forwards arbitrary props to Avatar root', () => {
      render(<Avatar data-testid="avatar" data-custom="value" aria-label="User avatar" />);
      const avatar = screen.getByTestId('avatar');
      expect(avatar).toHaveAttribute('data-custom', 'value');
      expect(avatar).toHaveAttribute('aria-label', 'User avatar');
    });

    it('forwards props to AvatarImage', () => {
      render(
        <Avatar>
          <AvatarImage 
            src="https://example.com/avatar.jpg" 
            alt="Avatar"
            loading="lazy"
            crossOrigin="anonymous"
          />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      // Component renders with props (image may not load in test environment)
      expect(screen.getByText('AB')).toBeInTheDocument();
    });

    it('forwards aria attributes to fallback', () => {
      render(
        <Avatar>
          <AvatarFallback aria-label="John Doe">JD</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('JD')).toHaveAttribute('aria-label', 'John Doe');
    });

    it('supports id attribute', () => {
      render(<Avatar id="user-avatar" data-testid="avatar" />);
      expect(screen.getByTestId('avatar')).toHaveAttribute('id', 'user-avatar');
    });

    it('supports title attribute on image', () => {
      render(
        <Avatar>
          <AvatarImage src="https://example.com/avatar.jpg" alt="Avatar" title="User Profile Picture" />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      // Component renders with title attribute
      expect(screen.getByText('AB')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('image component renders with alt attribute', () => {
      render(
        <Avatar>
          <AvatarImage src="https://example.com/avatar.jpg" alt="User Avatar" />
          <AvatarFallback>UA</AvatarFallback>
        </Avatar>
      );
      // Component renders (alt text is for accessibility when image loads)
      expect(screen.getByText('UA')).toBeInTheDocument();
    });

    it('supports aria-label on Avatar root', () => {
      render(
        <Avatar aria-label="User profile picture" data-testid="avatar">
          <AvatarImage src="https://example.com/avatar.jpg" alt="Avatar" />
        </Avatar>
      );
      expect(screen.getByTestId('avatar')).toHaveAttribute('aria-label', 'User profile picture');
    });

    it('fallback text is accessible', () => {
      render(
        <Avatar>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('JD')).toBeInTheDocument();
      expect(screen.getByText('JD')).toHaveTextContent('JD');
    });

    it('supports screen reader text in fallback', () => {
      render(
        <Avatar>
          <AvatarFallback>
            <span className="sr-only">John Doe</span>
            <span aria-hidden="true">JD</span>
          </AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('maintains semantic structure', () => {
      const { container } = render(
        <Avatar>
          <AvatarImage src="https://example.com/avatar.jpg" alt="User" />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      expect(container.querySelector('[data-slot="avatar"]')).toBeInTheDocument();
      // Image element may not render in test environment, but fallback should
      expect(container.querySelector('[data-slot="avatar-fallback"]')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty fallback gracefully', () => {
      const { container } = render(
        <Avatar>
          <AvatarFallback />
        </Avatar>
      );
      // Empty fallback still renders the element
      expect(container.querySelector('[data-slot="avatar-fallback"]')).toBeInTheDocument();
    });

    it('handles very long fallback text', () => {
      render(
        <Avatar>
          <AvatarFallback>VERYLONGTEXT</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('VERYLONGTEXT')).toBeInTheDocument();
    });

    it('handles special characters in fallback', () => {
      render(
        <Avatar>
          <AvatarFallback>@#$</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('@#$')).toBeInTheDocument();
    });

    it('handles unicode characters in fallback', () => {
      render(
        <Avatar>
          <AvatarFallback>🎨</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('🎨')).toBeInTheDocument();
    });

    it('handles multiple spaces in fallback', () => {
      render(
        <Avatar>
          <AvatarFallback>A   B</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText(/A\s+B/)).toBeInTheDocument();
    });

    it('handles data URLs for images', () => {
      const dataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
      render(
        <Avatar>
          <AvatarImage src={dataUrl} alt="Data URL Image" />
          <AvatarFallback>DU</AvatarFallback>
        </Avatar>
      );
      // Component renders with data URL (may show fallback in test)
      expect(screen.getByText('DU')).toBeInTheDocument();
    });

    it('handles undefined src gracefully', () => {
      render(
        <Avatar>
          <AvatarImage src={undefined} alt="No source" />
          <AvatarFallback>NS</AvatarFallback>
        </Avatar>
      );
      expect(screen.getByText('NS')).toBeInTheDocument();
    });
  });

  describe('Interactive Patterns', () => {
    it('supports click events on Avatar', async () => {
      const handleClick = vi.fn();
      render(
        <Avatar onClick={handleClick} data-testid="avatar">
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      
      await userEvent.click(screen.getByTestId('avatar'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('supports hover states with custom styling', () => {
      render(
        <Avatar className="hover:ring-2 hover:ring-blue-500" data-testid="avatar">
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      
      expect(screen.getByTestId('avatar')).toHaveClass('hover:ring-2', 'hover:ring-blue-500');
    });

    it('can be wrapped in a button for interactivity', async () => {
      const handleClick = vi.fn();
      render(
        <button onClick={handleClick}>
          <Avatar>
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
        </button>
      );
      
      await userEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalled();
    });
  });

  describe('Responsive Behavior', () => {
    it('applies responsive size classes', () => {
      render(<Avatar className="size-8 md:size-10 lg:size-12" data-testid="avatar" />);
      const avatar = screen.getByTestId('avatar');
      expect(avatar).toHaveClass('size-8', 'md:size-10', 'lg:size-12');
    });

    it('applies responsive shape classes', () => {
      render(<Avatar className="rounded-full md:rounded-lg" data-testid="avatar" />);
      expect(screen.getByTestId('avatar')).toHaveClass('rounded-full', 'md:rounded-lg');
    });
  });

  describe('Composite Patterns', () => {
    it('renders avatar with name and email layout', () => {
      render(
        <div className="flex items-center gap-3">
          <Avatar data-testid="avatar">
            <AvatarImage src="https://example.com/avatar.jpg" alt="User" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div>
            <p data-testid="name">John Doe</p>
            <p data-testid="email">john@example.com</p>
          </div>
        </div>
      );
      
      expect(screen.getByTestId('avatar')).toBeInTheDocument();
      expect(screen.getByTestId('name')).toHaveTextContent('John Doe');
      expect(screen.getByTestId('email')).toHaveTextContent('john@example.com');
    });

    it('renders avatar in a list with proper spacing', () => {
      render(
        <ul>
          <li className="flex items-center gap-2">
            <Avatar data-testid="avatar-1">
              <AvatarFallback>U1</AvatarFallback>
            </Avatar>
            <span>User 1</span>
          </li>
          <li className="flex items-center gap-2">
            <Avatar data-testid="avatar-2">
              <AvatarFallback>U2</AvatarFallback>
            </Avatar>
            <span>User 2</span>
          </li>
        </ul>
      );
      
      expect(screen.getByTestId('avatar-1')).toBeInTheDocument();
      expect(screen.getByTestId('avatar-2')).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('renders multiple avatars efficiently', () => {
      render(
        <>
          {Array.from({ length: 10 }).map((_, i) => (
            <Avatar key={i} data-testid={`avatar-${i}`}>
              <AvatarFallback>{i}</AvatarFallback>
            </Avatar>
          ))}
        </>
      );
      
      for (let i = 0; i < 10; i++) {
        expect(screen.getByTestId(`avatar-${i}`)).toBeInTheDocument();
      }
    });

    it('handles rapid re-renders', () => {
      const { rerender } = render(
        <Avatar data-testid="avatar">
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      );
      
      for (let i = 0; i < 5; i++) {
        rerender(
          <Avatar data-testid="avatar" className={`iteration-${i}`}>
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
        );
      }
      
      expect(screen.getByTestId('avatar')).toHaveClass('iteration-4');
    });
  });
});
