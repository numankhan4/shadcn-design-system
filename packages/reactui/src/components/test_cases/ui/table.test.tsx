import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from '../../ui/table';

describe('Table Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      const { container } = render(<Table />);
      const tableContainer = container.querySelector('[data-slot="table-container"]');
      expect(tableContainer).toBeInTheDocument();
    });

    it('renders table element inside container', () => {
      const { container } = render(<Table />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toBeInTheDocument();
      expect(table?.tagName).toBe('TABLE');
    });

    it('renders with children', () => {
      render(
        <Table>
          <tbody>
            <tr>
              <td>Content</td>
            </tr>
          </tbody>
        </Table>
      );
      expect(screen.getByText('Content')).toBeInTheDocument();
    });

    it('has correct data-slot attributes', () => {
      const { container } = render(<Table />);
      expect(container.querySelector('[data-slot="table-container"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="table"]')).toBeInTheDocument();
    });

    it('renders complete table structure', () => {
      const { container } = render(
        <Table>
          <TableCaption>Caption</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Footer</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      );
      
      expect(container.querySelector('[data-slot="table-caption"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="table-header"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="table-body"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="table-footer"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="table-row"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="table-head"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="table-cell"]')).toBeInTheDocument();
    });
  });

  describe('Table Container', () => {
    it('applies default container classes', () => {
      const { container } = render(<Table />);
      const tableContainer = container.querySelector('[data-slot="table-container"]');
      expect(tableContainer).toHaveClass('relative', 'w-full', 'overflow-x-auto');
    });

    it('wraps table element', () => {
      const { container } = render(<Table />);
      const tableContainer = container.querySelector('[data-slot="table-container"]');
      const table = container.querySelector('[data-slot="table"]');
      expect(tableContainer).toContainElement(table);
    });
  });

  describe('Table Element Styling', () => {
    it('applies default table classes', () => {
      const { container } = render(<Table />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('w-full', 'caption-bottom', 'text-sm');
    });

    it('accepts custom className', () => {
      const { container } = render(<Table className="custom-table" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('custom-table');
    });

    it('merges custom className with default classes', () => {
      const { container } = render(<Table className="custom-table" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('w-full', 'caption-bottom', 'text-sm', 'custom-table');
    });

    it('accepts border classes', () => {
      const { container } = render(<Table className="border rounded-lg" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('border', 'rounded-lg');
    });
  });

  describe('TableHeader Component', () => {
    it('renders TableHeader', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const header = container.querySelector('[data-slot="table-header"]');
      expect(header).toBeInTheDocument();
      expect(header?.tagName).toBe('THEAD');
    });

    it('applies default header classes', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const header = container.querySelector('[data-slot="table-header"]');
      expect(header).toHaveClass('[&_tr]:border-b');
    });

    it('accepts custom className for header', () => {
      const { container } = render(
        <Table>
          <TableHeader className="custom-header">
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const header = container.querySelector('[data-slot="table-header"]');
      expect(header).toHaveClass('custom-header');
    });
  });

  describe('TableBody Component', () => {
    it('renders TableBody', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const body = container.querySelector('[data-slot="table-body"]');
      expect(body).toBeInTheDocument();
      expect(body?.tagName).toBe('TBODY');
    });

    it('applies default body classes', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const body = container.querySelector('[data-slot="table-body"]');
      expect(body).toHaveClass('[&_tr:last-child]:border-0');
    });

    it('accepts custom className for body', () => {
      const { container } = render(
        <Table>
          <TableBody className="custom-body">
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const body = container.querySelector('[data-slot="table-body"]');
      expect(body).toHaveClass('custom-body');
    });

    it('renders multiple rows', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Row 1</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Row 2</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Row 3</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      expect(screen.getByText('Row 1')).toBeInTheDocument();
      expect(screen.getByText('Row 2')).toBeInTheDocument();
      expect(screen.getByText('Row 3')).toBeInTheDocument();
    });
  });

  describe('TableFooter Component', () => {
    it('renders TableFooter', () => {
      const { container } = render(
        <Table>
          <TableFooter>
            <TableRow>
              <TableCell>Footer</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      );
      const footer = container.querySelector('[data-slot="table-footer"]');
      expect(footer).toBeInTheDocument();
      expect(footer?.tagName).toBe('TFOOT');
    });

    it('applies default footer classes', () => {
      const { container } = render(
        <Table>
          <TableFooter>
            <TableRow>
              <TableCell>Footer</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      );
      const footer = container.querySelector('[data-slot="table-footer"]');
      expect(footer).toHaveClass('bg-muted/50', 'border-t', 'font-medium');
    });

    it('accepts custom className for footer', () => {
      const { container } = render(
        <Table>
          <TableFooter className="custom-footer">
            <TableRow>
              <TableCell>Footer</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      );
      const footer = container.querySelector('[data-slot="table-footer"]');
      expect(footer).toHaveClass('custom-footer');
    });
  });

  describe('TableRow Component', () => {
    it('renders TableRow', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const row = container.querySelector('[data-slot="table-row"]');
      expect(row).toBeInTheDocument();
      expect(row?.tagName).toBe('TR');
    });

    it('applies default row classes', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const row = container.querySelector('[data-slot="table-row"]');
      expect(row).toHaveClass('border-b', 'transition-colors');
    });

    it('applies hover classes', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const row = container.querySelector('[data-slot="table-row"]');
      expect(row).toHaveClass('hover:bg-opacity-accent-60');
    });

    it('accepts custom className for row', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow className="custom-row">
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const row = container.querySelector('[data-slot="table-row"]');
      expect(row).toHaveClass('custom-row');
    });

    it('supports data-state attribute', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow data-state="selected">
              <TableCell>Selected Row</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const row = container.querySelector('[data-slot="table-row"]');
      expect(row).toHaveAttribute('data-state', 'selected');
    });
  });

  describe('TableHead Component', () => {
    it('renders TableHead', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const head = container.querySelector('[data-slot="table-head"]');
      expect(head).toBeInTheDocument();
      expect(head?.tagName).toBe('TH');
    });

    it('applies default head classes', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const head = container.querySelector('[data-slot="table-head"]');
      expect(head).toHaveClass('text-foreground', 'h-10', 'px-2', 'text-left', 'align-middle', 'font-medium', 'whitespace-nowrap');
    });

    it('accepts custom className for head', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="custom-head">Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const head = container.querySelector('[data-slot="table-head"]');
      expect(head).toHaveClass('custom-head');
    });

    it('supports text alignment classes', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">Right Aligned</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const head = container.querySelector('[data-slot="table-head"]');
      expect(head).toHaveClass('text-right');
    });

    it('supports width classes', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Fixed Width</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const head = container.querySelector('[data-slot="table-head"]');
      expect(head).toHaveClass('w-[100px]');
    });
  });

  describe('TableCell Component', () => {
    it('renders TableCell', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell Content</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const cell = container.querySelector('[data-slot="table-cell"]');
      expect(cell).toBeInTheDocument();
      expect(cell?.tagName).toBe('TD');
    });

    it('applies default cell classes', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const cell = container.querySelector('[data-slot="table-cell"]');
      expect(cell).toHaveClass('p-2', 'align-middle', 'whitespace-nowrap');
    });

    it('accepts custom className for cell', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="custom-cell">Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const cell = container.querySelector('[data-slot="table-cell"]');
      expect(cell).toHaveClass('custom-cell');
    });

    it('supports colSpan attribute', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell colSpan={3}>Spanning Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const cell = container.querySelector('[data-slot="table-cell"]');
      expect(cell).toHaveAttribute('colSpan', '3');
    });

    it('supports rowSpan attribute', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell rowSpan={2}>Spanning Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const cell = container.querySelector('[data-slot="table-cell"]');
      expect(cell).toHaveAttribute('rowSpan', '2');
    });

    it('supports text alignment', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="text-right">Right</TableCell>
              <TableCell className="text-center">Center</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const cells = container.querySelectorAll('[data-slot="table-cell"]');
      expect(cells[0]).toHaveClass('text-right');
      expect(cells[1]).toHaveClass('text-center');
    });
  });

  describe('TableCaption Component', () => {
    it('renders TableCaption', () => {
      const { container } = render(
        <Table>
          <TableCaption>Table Caption</TableCaption>
        </Table>
      );
      const caption = container.querySelector('[data-slot="table-caption"]');
      expect(caption).toBeInTheDocument();
      expect(caption?.tagName).toBe('CAPTION');
    });

    it('applies default caption classes', () => {
      const { container } = render(
        <Table>
          <TableCaption>Caption</TableCaption>
        </Table>
      );
      const caption = container.querySelector('[data-slot="table-caption"]');
      expect(caption).toHaveClass('text-muted-foreground', 'mt-4', 'text-sm');
    });

    it('accepts custom className for caption', () => {
      const { container } = render(
        <Table>
          <TableCaption className="custom-caption">Caption</TableCaption>
        </Table>
      );
      const caption = container.querySelector('[data-slot="table-caption"]');
      expect(caption).toHaveClass('custom-caption');
    });

    it('renders caption text', () => {
      render(
        <Table>
          <TableCaption>A list of recent invoices</TableCaption>
        </Table>
      );
      expect(screen.getByText('A list of recent invoices')).toBeInTheDocument();
    });
  });

  describe('HTML Attributes', () => {
    it('forwards data attributes to table', () => {
      const { container } = render(<Table data-testid="custom-table" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveAttribute('data-testid', 'custom-table');
    });

    it('forwards id attribute', () => {
      const { container } = render(<Table id="invoice-table" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveAttribute('id', 'invoice-table');
    });

    it('forwards style prop', () => {
      const { container } = render(<Table style={{ borderColor: 'red' }} />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveStyle({ borderColor: 'red' });
    });

    it('forwards aria attributes', () => {
      const { container } = render(<Table aria-label="Invoice data table" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveAttribute('aria-label', 'Invoice data table');
    });

    it('forwards role attribute', () => {
      const { container } = render(<Table role="grid" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveAttribute('role', 'grid');
    });
  });

  describe('Accessibility', () => {
    it('uses semantic HTML table elements', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      
      expect(container.querySelector('table')).toBeInTheDocument();
      expect(container.querySelector('thead')).toBeInTheDocument();
      expect(container.querySelector('tbody')).toBeInTheDocument();
      expect(container.querySelector('th')).toBeInTheDocument();
      expect(container.querySelector('td')).toBeInTheDocument();
    });

    it('supports aria-label for table description', () => {
      const { container } = render(<Table aria-label="User list" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveAttribute('aria-label', 'User list');
    });

    it('supports caption for screen readers', () => {
      render(
        <Table>
          <TableCaption>User management table</TableCaption>
        </Table>
      );
      expect(screen.getByText('User management table')).toBeInTheDocument();
    });

    it('maintains proper table structure', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>John</TableCell>
              <TableCell>john@example.com</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      
      const table = container.querySelector('table');
      const thead = table?.querySelector('thead');
      const tbody = table?.querySelector('tbody');
      
      expect(thead).toBeInTheDocument();
      expect(tbody).toBeInTheDocument();
    });

    it('supports scope attribute on table heads', () => {
      const { container } = render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Column Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      const head = container.querySelector('[data-slot="table-head"]');
      expect(head).toHaveAttribute('scope', 'col');
    });
  });

  describe('Compound Component Composition', () => {
    it('renders invoice table structure', () => {
      render(
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>INV001</TableCell>
              <TableCell>Paid</TableCell>
              <TableCell>$250.00</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>Total</TableCell>
              <TableCell>$250.00</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      );
      
      expect(screen.getByText('A list of your recent invoices.')).toBeInTheDocument();
      expect(screen.getByText('INV001')).toBeInTheDocument();
      expect(screen.getByText('Paid')).toBeInTheDocument();
      expect(screen.getByText('Total')).toBeInTheDocument();
    });

    it('allows flexible ordering of components', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      expect(container.querySelector('[data-slot="table-body"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="table-header"]')).toBeInTheDocument();
    });

    it('supports partial table structure', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Simple Table</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      expect(screen.getByText('Simple Table')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty table', () => {
      const { container } = render(<Table />);
      expect(container.querySelector('[data-slot="table"]')).toBeInTheDocument();
    });

    it('handles null children', () => {
      const { container } = render(<Table>{null}</Table>);
      expect(container.querySelector('[data-slot="table"]')).toBeInTheDocument();
    });

    it('handles very long cell content', () => {
      const longText = 'Lorem ipsum '.repeat(50);
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>{longText}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      expect(screen.getByText(/Lorem ipsum/)).toBeInTheDocument();
    });

    it('handles special characters in cells', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Test &amp; Data &lt;&gt;</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      expect(screen.getByText(/Test & Data/)).toBeInTheDocument();
    });

    it('handles multiple columns', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Col 1</TableCell>
              <TableCell>Col 2</TableCell>
              <TableCell>Col 3</TableCell>
              <TableCell>Col 4</TableCell>
              <TableCell>Col 5</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      expect(screen.getByText('Col 1')).toBeInTheDocument();
      expect(screen.getByText('Col 5')).toBeInTheDocument();
    });

    it('handles null className', () => {
      const { container } = render(<Table className={null as any} />);
      expect(container.querySelector('[data-slot="table"]')).toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('applies overflow-x-auto for horizontal scrolling', () => {
      const { container } = render(<Table />);
      const tableContainer = container.querySelector('[data-slot="table-container"]');
      expect(tableContainer).toHaveClass('overflow-x-auto');
    });

    it('maintains full width', () => {
      const { container } = render(<Table />);
      const tableContainer = container.querySelector('[data-slot="table-container"]');
      const table = container.querySelector('[data-slot="table"]');
      expect(tableContainer).toHaveClass('w-full');
      expect(table).toHaveClass('w-full');
    });

    it('accepts responsive classes', () => {
      const { container } = render(<Table className="text-xs md:text-sm lg:text-base" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('text-xs', 'md:text-sm', 'lg:text-base');
    });
  });

  describe('States and Variants', () => {
    it('supports selected row state', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow data-state="selected">
              <TableCell>Selected Row</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const row = container.querySelector('[data-slot="table-row"]');
      expect(row).toHaveClass('data-[state=selected]:bg-muted');
    });

    it('supports bordered variant', () => {
      const { container } = render(<Table className="border" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('border');
    });

    it('supports rounded variant', () => {
      const { container } = render(<Table className="rounded-lg" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('rounded-lg');
    });

    it('supports shadow variant', () => {
      const { container } = render(<Table className="shadow" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('shadow');
    });
  });

  describe('Performance', () => {
    it('renders efficiently with minimal props', () => {
      const startTime = performance.now();
      render(<Table />);
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(50);
    });

    it('renders efficiently with full structure', () => {
      const startTime = performance.now();
      render(
        <Table>
          <TableCaption>Caption</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Header</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Footer</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      );
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(50);
    });

    it('does not cause unnecessary re-renders', () => {
      const renderSpy = vi.fn();
      const TestComponent = () => {
        renderSpy();
        return (
          <Table>
            <TableBody>
              <TableRow>
                <TableCell>Cell</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        );
      };

      const { rerender } = render(<TestComponent />);
      rerender(<TestComponent />);
      
      expect(renderSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe('Dark Mode Support', () => {
    it('accepts dark mode classes on table', () => {
      const { container } = render(<Table className="dark:bg-card-dark" />);
      const table = container.querySelector('[data-slot="table"]');
      expect(table).toHaveClass('dark:bg-card-dark');
    });

    it('accepts dark mode classes on rows', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow className="dark:hover:bg-muted-dark">
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const row = container.querySelector('[data-slot="table-row"]');
      expect(row).toHaveClass('dark:hover:bg-muted-dark');
    });

    it('accepts dark mode classes on cells', () => {
      const { container } = render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="dark:text-foreground-dark">Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      const cell = container.querySelector('[data-slot="table-cell"]');
      expect(cell).toHaveClass('dark:text-foreground-dark');
    });
  });

  describe('Integration Patterns', () => {
    it('integrates with Badge components', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>
                <span data-testid="badge">Active</span>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      expect(screen.getByTestId('badge')).toBeInTheDocument();
    });

    it('integrates with form checkboxes', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>
                <input type="checkbox" role="checkbox" />
              </TableCell>
              <TableCell>Row content</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      expect(screen.getByRole('checkbox')).toBeInTheDocument();
    });

    it('renders empty state message', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell colSpan={3} className="text-center">
                No data available
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });

    it('supports sortable headers', () => {
      render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <button>Name ↑</button>
              </TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      expect(screen.getByRole('button', { name: /name/i })).toBeInTheDocument();
    });
  });

  describe('Event Handling', () => {
    it('handles row click events', async () => {
      const handleClick = vi.fn();
      render(
        <Table>
          <TableBody>
            <TableRow onClick={handleClick}>
              <TableCell>Clickable Row</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      
      await userEvent.click(screen.getByText('Clickable Row'));
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('handles cell click events', async () => {
      const handleClick = vi.fn();
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell onClick={handleClick}>Clickable Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      
      await userEvent.click(screen.getByText('Clickable Cell'));
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('handles header click events for sorting', async () => {
      const handleSort = vi.fn();
      render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead onClick={handleSort}>Sortable Header</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      
      await userEvent.click(screen.getByText('Sortable Header'));
      
      expect(handleSort).toHaveBeenCalledTimes(1);
    });

    it('handles keyboard navigation on interactive elements', async () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>
                <button>Action</button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      
      await userEvent.tab();
      
      expect(screen.getByRole('button', { name: /action/i })).toHaveFocus();
    });
  });

  describe('Conditional Rendering', () => {
    it('renders when data is available', () => {
      const hasData = true;
      render(
        <div>
          {hasData && (
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>Data</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          )}
        </div>
      );
      expect(screen.getByText('Data')).toBeInTheDocument();
    });

    it('does not render when data is not available', () => {
      const hasData = false;
      const { container } = render(
        <div>
          {hasData && (
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>Data</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          )}
        </div>
      );
      expect(container.querySelector('[data-slot="table"]')).not.toBeInTheDocument();
    });

    it('toggles between data and empty state', () => {
      const { rerender } = render(
        <Table>
          <TableBody>
            {true ? (
              <TableRow>
                <TableCell>Data Row</TableCell>
              </TableRow>
            ) : (
              <TableRow>
                <TableCell>No Data</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      );
      expect(screen.getByText('Data Row')).toBeInTheDocument();

      rerender(
        <Table>
          <TableBody>
            {false ? (
              <TableRow>
                <TableCell>Data Row</TableCell>
              </TableRow>
            ) : (
              <TableRow>
                <TableCell>No Data</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      );
      expect(screen.getByText('No Data')).toBeInTheDocument();
      expect(screen.queryByText('Data Row')).not.toBeInTheDocument();
    });
  });
});
