/**
 * Form Fixtures
 * 
 * Test data for form-related components and validation scenarios.
 */

// ============================================================================
// USER DATA FIXTURES
// ============================================================================

export interface MockUser {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'admin' | 'user' | 'guest';
}

export const mockUsers: MockUser[] = [
  { id: '1', email: 'john@example.com', name: 'John Doe', phone: '+1234567890', role: 'admin' },
  { id: '2', email: 'jane@example.com', name: 'Jane Smith', role: 'user' },
  { id: '3', email: 'guest@example.com', name: 'Guest User', role: 'guest' },
];

export function createMockUser(overrides?: Partial<MockUser>): MockUser {
  return {
    id: Math.random().toString(36).substr(2, 9),
    email: 'test@example.com',
    name: 'Test User',
    role: 'user',
    ...overrides,
  };
}

// ============================================================================
// FORM FIELD FIXTURES
// ============================================================================

export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'select' | 'checkbox' | 'radio' | 'textarea';
  placeholder?: string;
  required?: boolean;
  validation?: {
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
    pattern?: string;
  };
}

export const formFieldConfigs: FormFieldConfig[] = [
  { name: 'firstName', label: 'First Name', type: 'text', placeholder: 'Enter first name', required: true },
  { name: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Enter last name', required: true },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'email@example.com', required: true },
  { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••', required: true, validation: { minLength: 8 } },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (555) 123-4567' },
  { name: 'age', label: 'Age', type: 'number', validation: { min: 18, max: 120 } },
  { name: 'bio', label: 'Bio', type: 'textarea', placeholder: 'Tell us about yourself' },
];

// ============================================================================
// FORM VALUES FIXTURES
// ============================================================================

export const validFormValues = {
  login: {
    email: 'test@example.com',
    password: 'Password123!',
  },
  registration: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    password: 'SecurePass123!',
    confirmPassword: 'SecurePass123!',
    acceptTerms: true,
  },
  contact: {
    name: 'Jane Smith',
    email: 'jane@example.com',
    subject: 'General Inquiry',
    message: 'This is a test message.',
  },
  profile: {
    displayName: 'JohnD',
    bio: 'Software developer from NYC',
    website: 'https://example.com',
    notifications: true,
  },
};

export const invalidFormValues = {
  login: {
    email: 'invalid-email',
    password: '123', // Too short
  },
  registration: {
    firstName: '', // Empty required field
    lastName: 'Doe',
    email: 'not-an-email',
    password: 'weak',
    confirmPassword: 'different',
    acceptTerms: false,
  },
};

// ============================================================================
// VALIDATION ERROR MESSAGES
// ============================================================================

export const validationErrors = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  minLength: (min: number) => `Must be at least ${min} characters`,
  maxLength: (max: number) => `Must be no more than ${max} characters`,
  min: (min: number) => `Must be at least ${min}`,
  max: (max: number) => `Must be no more than ${max}`,
  pattern: 'Please match the required format',
  passwordMatch: 'Passwords do not match',
  passwordStrength: 'Password must contain uppercase, lowercase, number, and special character',
  terms: 'You must accept the terms and conditions',
};

// ============================================================================
// FORM SUBMISSION FIXTURES
// ============================================================================

export interface FormSubmissionResult {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
  data?: Record<string, unknown>;
}

export const formSubmissionResults: Record<string, FormSubmissionResult> = {
  success: {
    success: true,
    message: 'Form submitted successfully',
    data: { id: '123' },
  },
  validationError: {
    success: false,
    message: 'Please fix the errors below',
    errors: {
      email: 'Email already exists',
      password: 'Password is too weak',
    },
  },
  serverError: {
    success: false,
    message: 'An error occurred. Please try again later.',
  },
  networkError: {
    success: false,
    message: 'Network error. Please check your connection.',
  },
};

// ============================================================================
// SELECT/DROPDOWN OPTIONS
// ============================================================================

export const countryOptions = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
];

export const roleOptions = [
  { value: 'admin', label: 'Administrator' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
  { value: 'guest', label: 'Guest', disabled: true },
];

export const priorityOptions = [
  { value: 'low', label: 'Low', color: 'green' },
  { value: 'medium', label: 'Medium', color: 'yellow' },
  { value: 'high', label: 'High', color: 'orange' },
  { value: 'critical', label: 'Critical', color: 'red' },
];

// ============================================================================
// MULTI-STEP FORM FIXTURES
// ============================================================================

export const multiStepFormData = {
  steps: [
    { id: 'personal', title: 'Personal Info', description: 'Your basic information' },
    { id: 'contact', title: 'Contact', description: 'How to reach you' },
    { id: 'preferences', title: 'Preferences', description: 'Customize your experience' },
    { id: 'review', title: 'Review', description: 'Confirm your details' },
  ],
  
  stepValues: {
    personal: { firstName: 'John', lastName: 'Doe', dob: '1990-01-15' },
    contact: { email: 'john@example.com', phone: '+1234567890' },
    preferences: { newsletter: true, notifications: 'email' },
  },
};
