/**
 * Component Props Fixtures
 * 
 * Contains all possible prop combinations for components.
 * Used for testing prop variations systematically.
 */

// ============================================================================
// BUTTON COMPONENT
// ============================================================================

export const buttonPropsFixtures = {
  variants: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'] as const,
  sizes: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'] as const,
  states: ['default', 'disabled', 'loading'] as const,
  
  // All combinations for comprehensive testing
  getAllCombinations() {
    const combinations: Array<{
      variant: typeof this.variants[number];
      size: typeof this.sizes[number];
      disabled?: boolean;
    }> = [];
    
    this.variants.forEach(variant => {
      this.sizes.forEach(size => {
        combinations.push({ variant, size });
        combinations.push({ variant, size, disabled: true });
      });
    });
    
    return combinations;
  },
  
  // Common test cases
  defaultProps: {
    variant: 'default' as const,
    size: 'default' as const,
    children: 'Button',
  },
  
  destructiveProps: {
    variant: 'destructive' as const,
    size: 'default' as const,
    children: 'Delete',
  },
  
  outlineProps: {
    variant: 'outline' as const,
    size: 'default' as const,
    children: 'Outline',
  },
};

// ============================================================================
// INPUT COMPONENT
// ============================================================================

export const inputPropsFixtures = {
  types: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'] as const,
  sizes: ['default', 'sm', 'lg'] as const,
  states: ['default', 'disabled', 'readonly', 'error', 'success'] as const,
  
  defaultProps: {
    type: 'text' as const,
    placeholder: 'Enter text...',
  },
  
  emailProps: {
    type: 'email' as const,
    placeholder: 'email@example.com',
  },
  
  passwordProps: {
    type: 'password' as const,
    placeholder: '••••••••',
  },
  
  errorProps: {
    type: 'text' as const,
    'aria-invalid': true,
    'aria-describedby': 'error-message',
  },
};

// ============================================================================
// BADGE COMPONENT
// ============================================================================

export const badgePropsFixtures = {
  variants: ['default', 'secondary', 'destructive', 'outline'] as const,
  
  defaultProps: {
    variant: 'default' as const,
    children: 'Badge',
  },
  
  getAllVariants() {
    return this.variants.map(variant => ({
      variant,
      children: variant.charAt(0).toUpperCase() + variant.slice(1),
    }));
  },
};

// ============================================================================
// ALERT COMPONENT
// ============================================================================

export const alertPropsFixtures = {
  variants: ['default', 'destructive'] as const,
  
  defaultProps: {
    variant: 'default' as const,
    title: 'Alert Title',
    description: 'This is an alert description.',
  },
  
  destructiveProps: {
    variant: 'destructive' as const,
    title: 'Error',
    description: 'Something went wrong.',
  },
};

// ============================================================================
// SELECT COMPONENT
// ============================================================================

export const selectPropsFixtures = {
  options: [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
    { value: 'option4', label: 'Option 4', disabled: true },
  ],
  
  defaultProps: {
    placeholder: 'Select an option...',
  },
  
  withDefaultValue: {
    placeholder: 'Select an option...',
    defaultValue: 'option1',
  },
};

// ============================================================================
// CHECKBOX / RADIO COMPONENT
// ============================================================================

export const checkboxPropsFixtures = {
  states: ['unchecked', 'checked', 'indeterminate', 'disabled'] as const,
  
  defaultProps: {
    id: 'checkbox-test',
  },
  
  checkedProps: {
    id: 'checkbox-checked',
    checked: true,
  },
  
  disabledProps: {
    id: 'checkbox-disabled',
    disabled: true,
  },
};

export const radioPropsFixtures = {
  options: [
    { value: 'radio1', label: 'Radio 1' },
    { value: 'radio2', label: 'Radio 2' },
    { value: 'radio3', label: 'Radio 3', disabled: true },
  ],
  
  defaultProps: {
    name: 'radio-group-test',
  },
};

// ============================================================================
// DIALOG / MODAL COMPONENT
// ============================================================================

export const dialogPropsFixtures = {
  defaultProps: {
    title: 'Dialog Title',
    description: 'This is a dialog description.',
  },
  
  withActions: {
    title: 'Confirm Action',
    description: 'Are you sure you want to proceed?',
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
  },
};

// ============================================================================
// TABS COMPONENT
// ============================================================================

export const tabsPropsFixtures = {
  items: [
    { value: 'tab1', label: 'Tab 1', content: 'Content for Tab 1' },
    { value: 'tab2', label: 'Tab 2', content: 'Content for Tab 2' },
    { value: 'tab3', label: 'Tab 3', content: 'Content for Tab 3' },
    { value: 'tab4', label: 'Tab 4', content: 'Content for Tab 4', disabled: true },
  ],
  
  defaultProps: {
    defaultValue: 'tab1',
  },
};

// ============================================================================
// AVATAR COMPONENT
// ============================================================================

export const avatarPropsFixtures = {
  sizes: ['sm', 'md', 'lg', 'xl'] as const,
  
  withImage: {
    src: 'https://github.com/shadcn.png',
    alt: 'User Avatar',
    fallback: 'CN',
  },
  
  withFallback: {
    fallback: 'JD',
  },
  
  withInitials: {
    fallback: 'AB',
  },
};

// ============================================================================
// TOOLTIP COMPONENT
// ============================================================================

export const tooltipPropsFixtures = {
  positions: ['top', 'right', 'bottom', 'left'] as const,
  
  defaultProps: {
    content: 'Tooltip content',
    children: 'Hover me',
  },
};
