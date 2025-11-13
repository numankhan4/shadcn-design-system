# Robust Story Creation Guidelines

## Syntax Safety Rules

1. **Avoid Apostrophes in Strings**
   - ❌ "don't", "can't", "won't", "We'll"
   - ✅ "do not", "cannot", "will not", "We will"

2. **Use Template Literals for Complex Strings**
   - ❌ "It's a complex string with 'quotes'"
   - ✅ `It is a complex string with 'quotes'`

3. **Escape Quotes When Necessary**
   - ❌ "He said "hello""
   - ✅ "He said \"hello\""
   - ✅ `He said "hello"`

4. **Safe String Examples**
   - "Enter your email address"
   - "This field is required"
   - "Please select an option"
   - "Choose from the available options"

## Story Structure

### Required Sections
1. **Meta Configuration** - Component metadata and controls
2. **Basic Example** - Shows main functionality
3. **Interactive Example** - Demonstrates state management
4. **Variants/Sizes** - Shows different configurations

### Documentation
- Always include component description
- Explain what shadcn component it extends
- Describe the additional features provided
- Include story descriptions for each example

## Best Practices

1. **Use TypeScript properly**
   - Import proper types from Storybook
   - Define Story type correctly
   - Use proper component props typing

2. **Handle State Safely**
   - Use useState for interactive examples
   - Show controlled vs uncontrolled usage
   - Demonstrate callback functions

3. **Visual Layout**
   - Use appropriate layout parameter
   - Add spacing with Tailwind classes
   - Group related examples

4. **Error Prevention**
   - Test strings in isolation first
   - Use linting tools
   - Validate syntax before committing

## Manual Creation Process

1. Copy the robust template
2. Replace ComponentName with actual component
3. Update import path
4. Customize args and examples
5. Test in Storybook before finalizing
