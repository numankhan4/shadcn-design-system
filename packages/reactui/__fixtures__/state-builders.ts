/**
 * State Builders
 * 
 * Factory functions for creating component states.
 * Use these to generate consistent test data for different component states.
 */

import React from 'react';

// ============================================================================
// LOADING STATE BUILDER
// ============================================================================

export interface LoadingState {
  disabled: boolean;
  'aria-busy': boolean;
  'aria-live'?: 'polite' | 'assertive';
}

/**
 * Creates loading state props for components
 * @param live - ARIA live region type
 */
export function createLoadingState(live: 'polite' | 'assertive' = 'polite'): LoadingState {
  return {
    disabled: true,
    'aria-busy': true,
    'aria-live': live,
  };
}

// ============================================================================
// DISABLED STATE BUILDER
// ============================================================================

export interface DisabledState {
  disabled: boolean;
  'aria-disabled': boolean;
  tabIndex?: number;
}

/**
 * Creates disabled state props for components
 * @param removeFocus - Whether to remove from tab order
 */
export function createDisabledState(removeFocus = false): DisabledState {
  return {
    disabled: true,
    'aria-disabled': true,
    ...(removeFocus && { tabIndex: -1 }),
  };
}

// ============================================================================
// ERROR STATE BUILDER
// ============================================================================

export interface ErrorState {
  'aria-invalid': boolean;
  'aria-describedby'?: string;
  'aria-errormessage'?: string;
}

/**
 * Creates error state props for form components
 * @param errorId - ID of error message element
 * @param errorMessage - Error message text (for aria-errormessage)
 */
export function createErrorState(errorId?: string, errorMessage?: string): ErrorState {
  return {
    'aria-invalid': true,
    ...(errorId && { 'aria-describedby': errorId }),
    ...(errorMessage && { 'aria-errormessage': errorMessage }),
  };
}

// ============================================================================
// SUCCESS STATE BUILDER
// ============================================================================

export interface SuccessState {
  'aria-invalid': false;
  'data-state'?: 'valid';
}

/**
 * Creates success/valid state props for form components
 */
export function createSuccessState(): SuccessState {
  return {
    'aria-invalid': false,
    'data-state': 'valid',
  };
}

// ============================================================================
// FOCUSED STATE BUILDER
// ============================================================================

export interface FocusedState {
  autoFocus: boolean;
  'data-focused'?: boolean;
}

/**
 * Creates focused state props for components
 * @param dataAttribute - Include data-focused attribute
 */
export function createFocusedState(dataAttribute = false): FocusedState {
  return {
    autoFocus: true,
    ...(dataAttribute && { 'data-focused': true }),
  };
}

// ============================================================================
// OPEN/CLOSED STATE BUILDER
// ============================================================================

export interface OpenState {
  open: boolean;
  'data-state': 'open' | 'closed';
  'aria-expanded'?: boolean;
}

/**
 * Creates open/closed state props for expandable components
 * @param isOpen - Whether component is open
 * @param includeExpanded - Include aria-expanded attribute
 */
export function createOpenState(isOpen: boolean, includeExpanded = false): OpenState {
  return {
    open: isOpen,
    'data-state': isOpen ? 'open' : 'closed',
    ...(includeExpanded && { 'aria-expanded': isOpen }),
  };
}

// ============================================================================
// SELECTED STATE BUILDER
// ============================================================================

export interface SelectedState {
  selected?: boolean;
  'aria-selected'?: boolean;
  'data-selected'?: boolean;
}

/**
 * Creates selected state props for selectable components
 * @param isSelected - Whether item is selected
 */
export function createSelectedState(isSelected: boolean): SelectedState {
  return {
    selected: isSelected,
    'aria-selected': isSelected,
    'data-selected': isSelected,
  };
}

// ============================================================================
// CHECKED STATE BUILDER
// ============================================================================

export type CheckedValue = boolean | 'indeterminate';

export interface CheckedState {
  checked: CheckedValue;
  'aria-checked': boolean | 'mixed';
  'data-state': 'checked' | 'unchecked' | 'indeterminate';
}

/**
 * Creates checked state props for checkbox/toggle components
 * @param value - Checked state value
 */
export function createCheckedState(value: CheckedValue): CheckedState {
  const ariaChecked = value === 'indeterminate' ? 'mixed' : value;
  const dataState = value === 'indeterminate' 
    ? 'indeterminate' 
    : value ? 'checked' : 'unchecked';
  
  return {
    checked: value,
    'aria-checked': ariaChecked,
    'data-state': dataState,
  };
}

// ============================================================================
// PRESSED STATE BUILDER
// ============================================================================

export interface PressedState {
  pressed: boolean;
  'aria-pressed': boolean;
  'data-state': 'on' | 'off';
}

/**
 * Creates pressed state props for toggle buttons
 * @param isPressed - Whether button is pressed
 */
export function createPressedState(isPressed: boolean): PressedState {
  return {
    pressed: isPressed,
    'aria-pressed': isPressed,
    'data-state': isPressed ? 'on' : 'off',
  };
}

// ============================================================================
// HOVER STATE BUILDER
// ============================================================================

export interface HoverState {
  'data-hovered'?: boolean;
}

/**
 * Creates hover state props for components
 * (Note: Usually simulated via userEvent in tests)
 */
export function createHoverState(): HoverState {
  return {
    'data-hovered': true,
  };
}

// ============================================================================
// COMPOSITE STATE BUILDER
// ============================================================================

export type CompositeState = Partial<
  LoadingState & 
  DisabledState & 
  ErrorState & 
  FocusedState & 
  OpenState & 
  SelectedState
>;

/**
 * Creates composite state by combining multiple state builders
 * @param states - Object with state flags
 */
export function createCompositeState(states: {
  loading?: boolean;
  disabled?: boolean;
  error?: boolean | string;
  focused?: boolean;
  open?: boolean;
  selected?: boolean;
}): CompositeState {
  const result: CompositeState = {};
  
  if (states.loading) {
    Object.assign(result, createLoadingState());
  }
  if (states.disabled) {
    Object.assign(result, createDisabledState());
  }
  if (states.error) {
    const errorId = typeof states.error === 'string' ? states.error : undefined;
    Object.assign(result, createErrorState(errorId));
  }
  if (states.focused) {
    Object.assign(result, createFocusedState());
  }
  if (states.open !== undefined) {
    Object.assign(result, createOpenState(states.open));
  }
  if (states.selected !== undefined) {
    Object.assign(result, createSelectedState(states.selected));
  }
  
  return result;
}
