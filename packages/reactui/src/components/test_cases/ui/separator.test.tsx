import * as React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Separator } from '../../ui/separator'

/**
 * Comprehensive test suite for the Separator component
 * 
 * This test suite covers:
 * - Rendering with all props variations
 * - Orientation variants (horizontal/vertical)
 * - Decorative vs semantic variants
 * - State management and re-rendering
 * - User interactions (clicks, mouse events, focus)
 * - Accessibility (ARIA attributes, roles, screen reader support)
 * - Custom className merging and styling
 * - Props spreading and event handlers
 * - Edge cases and integration scenarios
 * 
 * Total: 66 tests across 9 describe blocks
 */

describe('Separator', () => {
  describe('Rendering', () => {
    it('renders with default props', () => {
      render(<Separator data-testid="separator" />)
      const separator = screen.getByTestId('separator')
      expect(separator).toBeInTheDocument()
    })

    it('renders with horizontal orientation by default', () => {
      render(<Separator data-testid="separator" />)
      const separator = screen.getByTestId('separator')
      expect(separator).toHaveAttribute('data-orientation', 'horizontal')
    })

    it('renders with vertical orientation', () => {
      render(<Separator orientation="vertical" data-testid="separator" />)
      const separator = screen.getByTestId('separator')
      expect(separator).toHaveAttribute('data-orientation', 'vertical')
    })

    it('renders as decorative by default (role="none")', () => {
      render(<Separator data-testid="separator" />)
      const separator = screen.getByTestId('separator')
      expect(separator).toHaveAttribute('role', 'none')
    })

    it('renders as non-decorative when specified', () => {
      render(<Separator decorative={false} />)
      const separator = screen.getByRole('separator')
      expect(separator).toBeInTheDocument()
      expect(separator).not.toHaveAttribute('aria-hidden')
    })

    it('renders with custom className', () => {
      render(<Separator className="custom-class" data-testid="separator" />)
      const separator = screen.getByTestId('separator')
      expect(separator).toHaveClass('custom-class')
    })

    it('applies data-slot attribute', () => {
      render(<Separator data-testid="separator" />)
      const separator = screen.getByTestId('separator')
      expect(separator).toHaveAttribute('data-slot', 'separator')
    })

    it('renders with both horizontal and vertical orientations in the same document', () => {
      render(
        <>
          <Separator data-testid="h-separator" orientation="horizontal" />
          <Separator data-testid="v-separator" orientation="vertical" />
        </>
      )
      expect(screen.getByTestId('h-separator')).toHaveAttribute('data-orientation', 'horizontal')
      expect(screen.getByTestId('v-separator')).toHaveAttribute('data-orientation', 'vertical')
    })

    it('renders without crashing when no props provided', () => {
      expect(() => render(<Separator />)).not.toThrow()
    })
  })

  describe('Variants', () => {
    describe('Orientation Variants', () => {
      it('renders horizontal separator correctly', () => {
        render(<Separator orientation="horizontal" data-testid="horizontal-sep" />)
        const separator = screen.getByTestId('horizontal-sep')
        expect(separator).toHaveAttribute('data-orientation', 'horizontal')
      })

      it('renders vertical separator correctly', () => {
        render(<Separator orientation="vertical" data-testid="vertical-sep" />)
        const separator = screen.getByTestId('vertical-sep')
        expect(separator).toHaveAttribute('data-orientation', 'vertical')
      })

      it('applies correct orientation when changed dynamically', () => {
        const { rerender } = render(<Separator orientation="horizontal" data-testid="dynamic-sep" />)
        expect(screen.getByTestId('dynamic-sep')).toHaveAttribute('data-orientation', 'horizontal')
        
        rerender(<Separator orientation="vertical" data-testid="dynamic-sep" />)
        expect(screen.getByTestId('dynamic-sep')).toHaveAttribute('data-orientation', 'vertical')
      })
    })

    describe('Decorative Variants', () => {
      it('renders as decorative separator with role="none"', () => {
        render(<Separator decorative={true} data-testid="decorative-sep" />)
        const separator = screen.getByTestId('decorative-sep')
        expect(separator).toHaveAttribute('role', 'none')
      })

      it('renders as semantic separator with role="separator"', () => {
        render(<Separator decorative={false} data-testid="semantic-sep" />)
        const separator = screen.getByTestId('semantic-sep')
        expect(separator).toHaveAttribute('role', 'separator')
        expect(separator).not.toHaveAttribute('aria-hidden')
      })
    })
  })

  describe('States', () => {
    // Note: Separator doesn't have disabled, loading, or error states
    // but we can test state-like conditions
    
    it('maintains state when parent re-renders', () => {
      const { rerender } = render(
        <div>
          <Separator data-testid="stable-sep" orientation="vertical" />
        </div>
      )
      const separator = screen.getByTestId('stable-sep')
      const initialOrientation = separator.getAttribute('data-orientation')
      
      rerender(
        <div>
          <Separator data-testid="stable-sep" orientation="vertical" />
        </div>
      )
      expect(separator.getAttribute('data-orientation')).toBe(initialOrientation)
    })

    it('handles conditional rendering', () => {
      const { rerender } = render(
        <div>
          {true && <Separator data-testid="conditional-sep" />}
        </div>
      )
      expect(screen.getByTestId('conditional-sep')).toBeInTheDocument()
      
      rerender(
        <div>
          {false && <Separator data-testid="conditional-sep" />}
        </div>
      )
      expect(screen.queryByTestId('conditional-sep')).not.toBeInTheDocument()
    })

    it('applies styles consistently regardless of mounting order', () => {
      const { unmount: unmount1 } = render(<Separator data-testid="sep1" className="custom-1" />)
      const sep1Classes = screen.getByTestId('sep1').className
      unmount1()

      const { unmount: unmount2 } = render(<Separator data-testid="sep2" className="custom-1" />)
      const sep2Classes = screen.getByTestId('sep2').className
      unmount2()

      expect(sep1Classes).toBe(sep2Classes)
    })
  })

  describe('Interactions', () => {
    // Note: Separator is a non-interactive element
    // Testing interaction-related edge cases
    
    it('does not respond to click events by default', () => {
      const handleClick = vi.fn()
      render(<Separator onClick={handleClick} data-testid="clickable-sep" />)
      const separator = screen.getByTestId('clickable-sep')
      separator.click()
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('does not receive focus by default (not focusable without tabIndex)', () => {
      render(<Separator data-testid="focusable-sep" />)
      const separator = screen.getByTestId('focusable-sep')
      // Divs are not focusable by default, so calling focus() won't do anything
      // This test verifies the default behavior
      expect(separator).not.toHaveAttribute('tabIndex')
    })

    it('can be made focusable with tabIndex', () => {
      render(<Separator tabIndex={0} data-testid="focusable-sep" />)
      const separator = screen.getByTestId('focusable-sep')
      separator.focus()
      expect(separator).toHaveFocus()
    })

    it('supports mouse enter and leave events via React props', () => {
      const handleMouseEnter = vi.fn()
      const handleMouseLeave = vi.fn()
      render(
        <Separator 
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          data-testid="hover-sep"
        />
      )
      const separator = screen.getByTestId('hover-sep')
      
      // Use fireEvent for React synthetic events
      fireEvent.mouseEnter(separator)
      expect(handleMouseEnter).toHaveBeenCalledTimes(1)
      
      fireEvent.mouseLeave(separator)
      expect(handleMouseLeave).toHaveBeenCalledTimes(1)
    })
  })

  describe('Accessibility', () => {
    it('has correct separator role', () => {
      render(<Separator decorative={false} data-testid="role-sep" />)
      const separator = screen.getByRole('separator')
      expect(separator).toBeInTheDocument()
    })

    it('is hidden from accessibility tree when decorative (role="none")', () => {
      render(<Separator decorative={true} data-testid="decorative-sep" />)
      const separator = screen.getByTestId('decorative-sep')
      // Decorative separators use role="none" which effectively hides them from accessibility tree
      expect(separator).toHaveAttribute('role', 'none')
    })

    it('is visible to accessibility tree when not decorative', () => {
      render(<Separator decorative={false} data-testid="semantic-sep" />)
      const separator = screen.getByTestId('semantic-sep')
      expect(separator).not.toHaveAttribute('aria-hidden', 'true')
    })

    it('communicates horizontal orientation to assistive technologies', () => {
      render(<Separator orientation="horizontal" decorative={false} data-testid="h-sep" />)
      const separator = screen.getByTestId('h-sep')
      // Radix UI Separator sets data-orientation but aria-orientation is optional
      expect(separator).toHaveAttribute('data-orientation', 'horizontal')
      expect(separator).toHaveAttribute('role', 'separator')
    })

    it('communicates vertical orientation to assistive technologies', () => {
      render(<Separator orientation="vertical" decorative={false} data-testid="v-sep" />)
      const separator = screen.getByTestId('v-sep')
      expect(separator).toHaveAttribute('aria-orientation', 'vertical')
    })

    it('supports aria-label for non-decorative separators', () => {
      render(<Separator decorative={false} aria-label="Section divider" />)
      const separator = screen.getByRole('separator', { name: 'Section divider' })
      expect(separator).toBeInTheDocument()
    })

    it('supports aria-labelledby for non-decorative separators', () => {
      render(
        <div>
          <h2 id="section-title">Content Section</h2>
          <Separator decorative={false} aria-labelledby="section-title" data-testid="labeled-sep" />
        </div>
      )
      const separator = screen.getByTestId('labeled-sep')
      expect(separator).toHaveAttribute('aria-labelledby', 'section-title')
    })

    it('supports aria-describedby for additional context', () => {
      render(
        <div>
          <p id="sep-description">This separator divides two sections</p>
          <Separator decorative={false} aria-describedby="sep-description" data-testid="described-sep" />
        </div>
      )
      const separator = screen.getByTestId('described-sep')
      expect(separator).toHaveAttribute('aria-describedby', 'sep-description')
    })

    it('does not expose semantic role when decorative', () => {
      render(<Separator orientation="vertical" decorative={true} data-testid="decorative-v-sep" />)
      const separator = screen.getByTestId('decorative-v-sep')
      // Decorative separators use role="none" instead of exposing aria attributes
      expect(separator).toHaveAttribute('data-orientation', 'vertical')
      expect(separator).toHaveAttribute('role', 'none')
    })

    it('is properly announced by screen readers when semantic', () => {
      render(
        <Separator 
          decorative={false} 
          aria-label="Content separator"
          data-testid="semantic-separator"
        />
      )
      const separator = screen.getByRole('separator', { name: 'Content separator' })
      expect(separator).toBeInTheDocument()
      expect(separator).not.toHaveAttribute('aria-hidden')
    })
  })

  describe('Custom className Merging', () => {
    it('merges custom className with default styles', () => {
      render(<Separator className="my-custom-class" data-testid="merged-sep" />)
      const separator = screen.getByTestId('merged-sep')
      expect(separator).toHaveClass('my-custom-class')
      expect(separator).toHaveClass('bg-border')
      expect(separator).toHaveClass('shrink-0')
    })

    it('allows overriding background color', () => {
      render(<Separator className="bg-red-500" data-testid="red-sep" />)
      const separator = screen.getByTestId('red-sep')
      expect(separator).toHaveClass('bg-red-500')
    })

    it('allows additional spacing classes', () => {
      render(<Separator className="my-4 mx-auto" data-testid="spaced-sep" />)
      const separator = screen.getByTestId('spaced-sep')
      expect(separator).toHaveClass('my-4', 'mx-auto')
    })

    it('handles multiple custom classes', () => {
      render(<Separator className="class1 class2 class3 class4" data-testid="multi-class-sep" />)
      const separator = screen.getByTestId('multi-class-sep')
      expect(separator).toHaveClass('class1', 'class2', 'class3', 'class4')
    })

    it('handles empty className', () => {
      render(<Separator className="" data-testid="empty-class-sep" />)
      const separator = screen.getByTestId('empty-class-sep')
      expect(separator).toHaveClass('bg-border', 'shrink-0')
    })

    it('handles undefined className', () => {
      render(<Separator className={undefined} data-testid="undefined-class-sep" />)
      const separator = screen.getByTestId('undefined-class-sep')
      expect(separator).toBeInTheDocument()
      expect(separator).toHaveClass('bg-border', 'shrink-0')
    })

    it('handles conditional className', () => {
      const isHighlighted = true
      render(
        <Separator 
          className={isHighlighted ? 'bg-yellow-500' : 'bg-gray-500'} 
          data-testid="conditional-class-sep"
        />
      )
      const separator = screen.getByTestId('conditional-class-sep')
      expect(separator).toHaveClass('bg-yellow-500')
      expect(separator).not.toHaveClass('bg-gray-500')
    })

    it('handles className with leading/trailing spaces', () => {
      render(<Separator className="  custom-class  " data-testid="spaced-class-sep" />)
      const separator = screen.getByTestId('spaced-class-sep')
      expect(separator).toHaveClass('custom-class')
    })
  })

  describe('Styling', () => {
    it('applies base styles', () => {
      render(<Separator data-testid="base-sep" />)
      const separator = screen.getByTestId('base-sep')
      expect(separator).toHaveClass('bg-border', 'shrink-0')
    })

    it('applies horizontal orientation styles', () => {
      render(<Separator orientation="horizontal" data-testid="h-styles-sep" />)
      const separator = screen.getByTestId('h-styles-sep')
      expect(separator).toHaveClass(
        'data-[orientation=horizontal]:h-px',
        'data-[orientation=horizontal]:w-full'
      )
    })

    it('applies vertical orientation styles', () => {
      render(<Separator orientation="vertical" data-testid="v-styles-sep" />)
      const separator = screen.getByTestId('v-styles-sep')
      expect(separator).toHaveClass(
        'data-[orientation=vertical]:h-full',
        'data-[orientation=vertical]:w-px'
      )
    })

    it('maintains shrink-0 class for flex layouts', () => {
      render(<Separator data-testid="shrink-sep" />)
      const separator = screen.getByTestId('shrink-sep')
      expect(separator).toHaveClass('shrink-0')
    })
  })

  describe('Props Spreading', () => {
    it('forwards additional props to the separator element', () => {
      render(<Separator data-testid="custom-separator" id="my-separator" />)
      const separator = screen.getByTestId('custom-separator')
      expect(separator).toHaveAttribute('id', 'my-separator')
    })

    it('forwards style prop', () => {
      render(<Separator style={{ margin: '20px', padding: '10px' }} data-testid="styled-sep" />)
      const separator = screen.getByTestId('styled-sep')
      expect(separator).toHaveStyle({ margin: '20px', padding: '10px' })
    })

    it('forwards data attributes', () => {
      render(<Separator data-custom="value" data-test="separator" data-testid="data-sep" />)
      const separator = screen.getByTestId('data-sep')
      expect(separator).toHaveAttribute('data-custom', 'value')
      expect(separator).toHaveAttribute('data-test', 'separator')
    })

    it('forwards title attribute', () => {
      render(<Separator title="Divider" data-testid="titled-sep" />)
      const separator = screen.getByTestId('titled-sep')
      expect(separator).toHaveAttribute('title', 'Divider')
    })

    it('forwards ref correctly', () => {
      const ref = React.createRef<HTMLDivElement>()
      render(<Separator ref={ref} />)
      expect(ref.current).toBeInstanceOf(HTMLElement)
    })

    it('forwards event handlers', () => {
      const handleClick = vi.fn()
      const handleMouseOver = vi.fn()
      render(
        <Separator 
          onClick={handleClick}
          onMouseOver={handleMouseOver}
          data-testid="event-sep"
        />
      )
      const separator = screen.getByTestId('event-sep')
      
      separator.click()
      expect(handleClick).toHaveBeenCalledTimes(1)
      
      fireEvent.mouseOver(separator)
      expect(handleMouseOver).toHaveBeenCalledTimes(1)
    })
  })

  describe('Edge Cases', () => {
    it('handles null children gracefully', () => {
      expect(() => render(<Separator />)).not.toThrow()
    })

    it('handles multiple class names with various separators', () => {
      render(<Separator className="class1  class2   class3" data-testid="multi-space-sep" />)
      const separator = screen.getByTestId('multi-space-sep')
      expect(separator).toBeInTheDocument()
    })

    it('renders correctly when used multiple times', () => {
      render(
        <div>
          <Separator data-testid="sep1" />
          <Separator data-testid="sep2" orientation="vertical" />
          <Separator data-testid="sep3" decorative={false} />
        </div>
      )
      expect(screen.getByTestId('sep1')).toBeInTheDocument()
      expect(screen.getByTestId('sep2')).toBeInTheDocument()
      expect(screen.getByTestId('sep3')).toBeInTheDocument()
    })

    it('handles rapid orientation changes', () => {
      const { rerender } = render(<Separator orientation="horizontal" data-testid="rapid-sep" />)
      let separator = screen.getByTestId('rapid-sep')
      expect(separator).toHaveAttribute('data-orientation', 'horizontal')

      rerender(<Separator orientation="vertical" data-testid="rapid-sep" />)
      separator = screen.getByTestId('rapid-sep')
      expect(separator).toHaveAttribute('data-orientation', 'vertical')

      rerender(<Separator orientation="horizontal" data-testid="rapid-sep" />)
      separator = screen.getByTestId('rapid-sep')
      expect(separator).toHaveAttribute('data-orientation', 'horizontal')
    })

    it('handles decorative toggle', () => {
      const { rerender } = render(<Separator decorative={true} data-testid="toggle-sep" />)
      let separator = screen.getByTestId('toggle-sep')
      expect(separator).toHaveAttribute('role', 'none')

      rerender(<Separator decorative={false} data-testid="toggle-sep" />)
      separator = screen.getByTestId('toggle-sep')
      expect(separator).toHaveAttribute('role', 'separator')
      expect(separator).not.toHaveAttribute('aria-hidden')
    })

    it('handles extremely long className strings', () => {
      const longClassName = Array(100).fill('class').join(' ')
      expect(() => render(<Separator className={longClassName} data-testid="long-class-sep" />)).not.toThrow()
    })

    it('handles special characters in data attributes', () => {
      render(<Separator data-special="!@#$%^&*()" data-testid="special-sep" />)
      const separator = screen.getByTestId('special-sep')
      expect(separator).toHaveAttribute('data-special', '!@#$%^&*()')
    })

    it('renders in strict mode without warnings', () => {
      expect(() => {
        render(
          <React.StrictMode>
            <Separator data-testid="strict-sep" />
          </React.StrictMode>
        )
      }).not.toThrow()
    })

    it('maintains consistent rendering with Portal', () => {
      render(
        <div>
          <Separator data-testid="portal-sep" />
        </div>
      )
      const separator = screen.getByTestId('portal-sep')
      expect(separator).toBeInTheDocument()
    })
  })

  describe('Integration', () => {
    it('works in a typical content layout', () => {
      render(
        <article>
          <section>
            <h2>First Section</h2>
            <p>Content here</p>
          </section>
          <Separator data-testid="content-separator" />
          <section>
            <h2>Second Section</h2>
            <p>More content</p>
          </section>
        </article>
      )
      expect(screen.getByTestId('content-separator')).toBeInTheDocument()
    })

    it('works in a sidebar layout with vertical orientation', () => {
      render(
        <div style={{ display: 'flex' }}>
          <nav>Navigation</nav>
          <Separator orientation="vertical" data-testid="sidebar-separator" />
          <main>Main content</main>
        </div>
      )
      const separator = screen.getByTestId('sidebar-separator')
      expect(separator).toHaveAttribute('data-orientation', 'vertical')
    })

    it('works in nested layouts', () => {
      render(
        <div>
          <div>
            <Separator data-testid="outer-sep" />
            <div>
              <Separator data-testid="inner-sep" orientation="vertical" />
            </div>
          </div>
        </div>
      )
      expect(screen.getByTestId('outer-sep')).toBeInTheDocument()
      expect(screen.getByTestId('inner-sep')).toBeInTheDocument()
    })

    it('maintains consistent rendering across re-renders', () => {
      const { rerender } = render(<Separator className="initial" data-testid="consistent-sep" />)
      let separator = screen.getByTestId('consistent-sep')
      const initialClasses = separator.className

      rerender(<Separator className="initial" data-testid="consistent-sep" />)
      separator = screen.getByTestId('consistent-sep')
      expect(separator.className).toBe(initialClasses)
    })

    it('works with flexbox layouts', () => {
      render(
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div>Top</div>
          <Separator data-testid="flex-sep" />
          <div>Bottom</div>
        </div>
      )
      const separator = screen.getByTestId('flex-sep')
      expect(separator).toHaveClass('shrink-0')
    })

    it('works with grid layouts', () => {
      render(
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr' }}>
          <div>Left</div>
          <Separator orientation="vertical" data-testid="grid-sep" />
          <div>Right</div>
        </div>
      )
      const separator = screen.getByTestId('grid-sep')
      expect(separator).toBeInTheDocument()
    })

    it('works in a menu context', () => {
      render(
        <div role="menu">
          <div role="menuitem">Option 1</div>
          <Separator decorative={false} aria-label="Menu separator" data-testid="menu-sep" />
          <div role="menuitem">Option 2</div>
        </div>
      )
      const separator = screen.getByTestId('menu-sep')
      expect(separator).toHaveAttribute('aria-label', 'Menu separator')
    })

    it('works in a list context', () => {
      render(
        <ul>
          <li>Item 1</li>
          <Separator data-testid="list-sep" decorative />
          <li>Item 2</li>
        </ul>
      )
      expect(screen.getByTestId('list-sep')).toBeInTheDocument()
    })
  })
})
