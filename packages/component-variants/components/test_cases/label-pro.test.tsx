import React from 'react';
import {render, screen} from '@testing-library/react';
import {describe, it, expect} from 'vitest';
import {LabelPro} from '../label/label-pro';

describe('LabelPro', () => {
    /* -------------------------------------------------------
     * Rendering Tests
     * ----------------------------------------------------- */
    describe('Rendering', () => {
        it('should render with default props', () => {
            render(<LabelPro>Username</LabelPro>);
            expect(screen.getByText('Username')).toBeInTheDocument();
        });

        it('should render with custom className', () => {
            const {container} = render(
                <LabelPro className="custom-class">Email</LabelPro>
            );
            const label = container.querySelector('label');
            expect(label).toHaveClass('custom-class');
        });

        it('should forward ref correctly', () => {
            const ref = React.createRef<HTMLLabelElement>();
            render(<LabelPro ref={ref}>Password</LabelPro>);
            expect(ref.current).toBeInstanceOf(HTMLLabelElement);
        });

        it('should render with Label component by default', () => {
            const {container} = render(<LabelPro>Field</LabelPro>);
            const label = container.querySelector('label');
            expect(label).toBeInTheDocument();
        });

        it('should render with FieldLabel when labelAs is FieldLabel', () => {
            const {container} = render(
                <LabelPro labelAs="FieldLabel">Field Label</LabelPro>
            );
            const label = container.querySelector('label');
            expect(label).toBeInTheDocument();
        });
    });

    /* -------------------------------------------------------
     * Size Variants Tests
     * ----------------------------------------------------- */
    describe('Size Variants', () => {
        it('should apply xs size variant', () => {
            const {container} = render(<LabelPro size="xs">Extra Small</LabelPro>);
            const label = container.querySelector('label');
            expect(label).toHaveClass('text-xs');
        });

        it('should apply sm size variant (default)', () => {
            const {container} = render(<LabelPro size="sm">Small</LabelPro>);
            const label = container.querySelector('label');
            expect(label).toHaveClass('text-sm');
        });

        it('should apply md size variant', () => {
            const {container} = render(<LabelPro size="md">Medium</LabelPro>);
            const label = container.querySelector('label');
            expect(label).toHaveClass('text-sm');
        });

        it('should apply lg size variant', () => {
            const {container} = render(<LabelPro size="lg">Large</LabelPro>);
            const label = container.querySelector('label');
            expect(label).toHaveClass('text-sm');
        });

        it('should default to sm size when not specified', () => {
            const {container} = render(<LabelPro>Default Size</LabelPro>);
            const label = container.querySelector('label');
            expect(label).toHaveClass('text-sm');
        });
    });

    /* -------------------------------------------------------
     * Required Indicator Tests
     * ----------------------------------------------------- */
    describe('Required Indicator', () => {
        it('should not show required indicator by default', () => {
            const {container} = render(<LabelPro>Field</LabelPro>);
            const indicator = container.querySelector('span[aria-hidden="true"]');
            expect(indicator).not.toBeInTheDocument();
        });

        it('should show required indicator when required is true', () => {
            const {container} = render(<LabelPro required>Required Field</LabelPro>);
            const indicator = container.querySelector('span[aria-hidden="true"]');
            expect(indicator).toBeInTheDocument();
        });

        it('should render single dot when requiredCount is 1', () => {
            const {container} = render(
                <LabelPro required requiredCount={1}>
                    Field
                </LabelPro>
            );
            const circles = container.querySelectorAll('circle');
            expect(circles).toHaveLength(1);
        });

        it('should render multiple dots based on requiredCount', () => {
            const {container} = render(
                <LabelPro required requiredCount={3}>
                    Field
                </LabelPro>
            );
            const circles = container.querySelectorAll('circle');
            expect(circles).toHaveLength(3);
        });

        it('should position indicator at end by default', () => {
            const {container} = render(<LabelPro required>Field</LabelPro>);
            const label = container.querySelector('label');
            const indicator = label?.querySelector('span[aria-hidden="true"]');
            expect(indicator?.previousSibling?.textContent).toBe('Field');
        });

        it('should position indicator at start when requiredPosition is start', () => {
            const {container} = render(
                <LabelPro required requiredPosition="start">
                    Field
                </LabelPro>
            );
            const label = container.querySelector('label');
            const indicator = label?.querySelector('span[aria-hidden="true"]');
            expect(indicator?.nextSibling?.textContent).toBe('Field');
        });

        it('should apply destructive color by default', () => {
            const {container} = render(<LabelPro required>Field</LabelPro>);
            const indicator = container.querySelector('span[aria-hidden="true"]');
            expect(indicator).toHaveClass('text-destructive-alt');
        });

        it('should apply primary color variant', () => {
            const {container} = render(
                <LabelPro required requiredColor="primary">
                    Field
                </LabelPro>
            );
            const indicator = container.querySelector('span[aria-hidden="true"]');
            expect(indicator).toHaveClass('text-primary');
        });

        it('should apply muted color variant', () => {
            const {container} = render(
                <LabelPro required requiredColor="muted">
                    Field
                </LabelPro>
            );
            const indicator = container.querySelector('span[aria-hidden="true"]');
            expect(indicator).toHaveClass('text-muted-foreground');
        });

        it('should apply accent color variant', () => {
            const {container} = render(
                <LabelPro required requiredColor="accent">
                    Field
                </LabelPro>
            );
            const indicator = container.querySelector('span[aria-hidden="true"]');
            expect(indicator).toHaveClass('text-accent-foreground');
        });
    });

    /* -------------------------------------------------------
     * Error State Tests
     * ----------------------------------------------------- */
    describe('Error State', () => {
        it('should not show error message by default', () => {
            render(<LabelPro>Field</LabelPro>);
            expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        });

        it('should show error message when error prop is provided', () => {
            render(<LabelPro error="This field is required">Field</LabelPro>);
            expect(screen.getByRole('alert')).toHaveTextContent(
                'This field is required'
            );
        });

        it('should apply destructive text color when error is present', () => {
            const {container} = render(
                <LabelPro error="Error message">Field</LabelPro>
            );
            const label = container.querySelector('label');
            expect(label).toHaveClass('text-destructive-alt');
        });

        it('should set aria-invalid to true when error exists', () => {
            const {container} = render(
                <LabelPro error="Error message">Field</LabelPro>
            );
            const label = container.querySelector('label');
            expect(label).toHaveAttribute('aria-invalid', 'true');
        });

        it('should link error message with aria-describedby', () => {
            const {container} = render(
                <LabelPro error="Error message">Field</LabelPro>
            );
            const label = container.querySelector('label');
            const errorMessage = screen.getByRole('alert');
            expect(label).toHaveAttribute('aria-describedby', 'label-pro-error');
            expect(errorMessage).toHaveAttribute('id', 'label-pro-error');
        });

        it('should set aria-live to polite on error message', () => {
            render(<LabelPro error="Error message">Field</LabelPro>);
            const errorMessage = screen.getByRole('alert');
            expect(errorMessage).toHaveAttribute('aria-live', 'polite');
        });

        it('should not set aria-describedby when no error', () => {
            const {container} = render(<LabelPro>Field</LabelPro>);
            const label = container.querySelector('label');
            expect(label).not.toHaveAttribute('aria-describedby');
        });

        it('should handle empty string error as no error', () => {
            render(<LabelPro error="">Field</LabelPro>);
            expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        });

        it('should update error message dynamically', () => {
            const {rerender} = render(<LabelPro error="Error 1">Field</LabelPro>);
            expect(screen.getByRole('alert')).toHaveTextContent('Error 1');

            rerender(<LabelPro error="Error 2">Field</LabelPro>);
            expect(screen.getByRole('alert')).toHaveTextContent('Error 2');
        });
    });

    /* -------------------------------------------------------
     * Accessibility Tests
     * ----------------------------------------------------- */
    describe('Accessibility', () => {
        it('should have proper label semantics', () => {
            const {container} = render(<LabelPro htmlFor="input-id">Field</LabelPro>);
            const label = container.querySelector('label');
            expect(label).toHaveAttribute('for', 'input-id');
        });

        it('should mark required indicator as aria-hidden', () => {
            const {container} = render(<LabelPro required>Field</LabelPro>);
            const indicator = container.querySelector('span[aria-hidden="true"]');
            expect(indicator).toHaveAttribute('aria-hidden', 'true');
        });

        it('should provide accessible error messages with role alert', () => {
            render(<LabelPro error="Invalid input">Field</LabelPro>);
            const errorMessage = screen.getByRole('alert');
            expect(errorMessage).toBeInTheDocument();
        });

        it('should support all native label attributes', () => {
            const {container} = render(
                <LabelPro htmlFor="test-id" data-testid="custom-label">
                    Accessible Field
                </LabelPro>
            );
            const label = container.querySelector('label');
            expect(label).toHaveAttribute('for', 'test-id');
            expect(label).toHaveAttribute('data-testid', 'custom-label');
        });

        it('should maintain proper DOM structure for screen readers', () => {
            const {container} = render(
                <LabelPro required error="Error">
                    Field
                </LabelPro>
            );
            const wrapper = container.firstChild;
            expect(wrapper).toHaveClass('w-full', 'space-y-2');
        });
    });

    /* -------------------------------------------------------
     * Combined Features Tests
     * ----------------------------------------------------- */
    describe('Combined Features', () => {
        it('should handle required with error state', () => {
            const {container} = render(
                <LabelPro required error="This field is required">
                    Field
                </LabelPro>
            );
            const label = container.querySelector('label');
            const indicator = container.querySelector('span[aria-hidden="true"]');
            const errorMessage = screen.getByRole('alert');

            expect(indicator).toBeInTheDocument();
            expect(label).toHaveClass('text-destructive-alt');
            expect(errorMessage).toHaveTextContent('This field is required');
        });

        it('should combine size, required, and error props', () => {
            const {container} = render(
                <LabelPro size="lg" required requiredCount={2} error="Invalid">
                    Complex Field
                </LabelPro>
            );
            const label = container.querySelector('label');
            const circles = container.querySelectorAll('circle');

            expect(label).toHaveClass('text-sm', 'text-destructive-alt');
            expect(circles).toHaveLength(2);
            expect(screen.getByRole('alert')).toHaveTextContent('Invalid');
        });

        it('should support custom className with all features', () => {
            const {container} = render(
                <LabelPro
                    className="custom-label"
                    required
                    error="Error"
                    size="md"
                    requiredColor="primary"
                >
                    Field
                </LabelPro>
            );
            const label = container.querySelector('label');
            expect(label).toHaveClass('custom-label');
        });

        it('should handle labelAs with required and error', () => {
            const {container} = render(
                <LabelPro labelAs="FieldLabel" required error="Error">
                    Field Label
                </LabelPro>
            );
            const label = container.querySelector('label');
            expect(label).toBeInTheDocument();
            expect(screen.getByRole('alert')).toBeInTheDocument();
        });
    });

    /* -------------------------------------------------------
     * Edge Cases Tests
     * ----------------------------------------------------- */
    describe('Edge Cases', () => {
        it('should handle requiredCount of 0', () => {
            const {container} = render(
                <LabelPro required requiredCount={0}>
                    Field
                </LabelPro>
            );
            const circles = container.querySelectorAll('circle');
            expect(circles).toHaveLength(1); // Should render at least 1
        });

        it('should handle negative requiredCount', () => {
            const {container} = render(
                <LabelPro required requiredCount={-5}>
                    Field
                </LabelPro>
            );
            const circles = container.querySelectorAll('circle');
            expect(circles).toHaveLength(1); // Should render at least 1
        });

        it('should handle large requiredCount', () => {
            const {container} = render(
                <LabelPro required requiredCount={10}>
                    Field
                </LabelPro>
            );
            const circles = container.querySelectorAll('circle');
            expect(circles).toHaveLength(10);
        });

        it('should handle empty children', () => {
            const {container} = render(<LabelPro></LabelPro>);
            const label = container.querySelector('label');
            expect(label).toBeInTheDocument();
        });

        it('should handle complex children', () => {
            render(
                <LabelPro>
                    <span>Field</span> <strong>Label</strong>
                </LabelPro>
            );
            expect(screen.getByText('Field')).toBeInTheDocument();
            expect(screen.getByText('Label')).toBeInTheDocument();
        });

        it('should handle undefined error prop', () => {
            render(<LabelPro error={undefined}>Field</LabelPro>);
            expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        });

        it('should handle null error prop', () => {
            // @ts-expect-error Testing null error
            render(<LabelPro error={null}>Field</LabelPro>);
            expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        });

        it('should preserve other HTML attributes', () => {
            const {container} = render(
                <LabelPro data-custom="value" id="custom-id">
                    Field
                </LabelPro>
            );
            const label = container.querySelector('label');
            expect(label).toHaveAttribute('data-custom', 'value');
            expect(label).toHaveAttribute('id', 'custom-id');
        });
    });
});
