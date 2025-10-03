# Git Workflow Strategy for @c4/reactui Design System

## 🌳 Branch Structure Overview

```
main
├── develop
├── release/v1.2.0
├── feature/component-button-variants
├── feature/demo-theme-showcase
├── feature/tokens-dark-mode
├── hotfix/critical-button-styles
└── docs/component-guidelines
```

## 📋 Branch Types & Naming Conventions

### 1. **Main Branches** (Automation Team Standard)
- `master` - Production-ready code, deployed to production
- `STG` - Staging environment, pre-production testing
- `QA` - Quality assurance testing, stable releases
- `DEV` - Development integration branch, ongoing development

### 2. **Feature Branches**
```bash
# Component Development
feature/component-{name}-{description}
# Examples:
feature/component-button-variants
feature/component-modal-accessibility
feature/component-datepicker-new

# Design Tokens
feature/tokens-{description}
# Examples:
feature/tokens-dark-mode
feature/tokens-spacing-system
feature/tokens-color-palette

# Demo App Features
feature/demo-{description}
# Examples:
feature/demo-theme-showcase
feature/demo-usage-examples
feature/demo-interactive-playground

# Storybook Stories
feature/stories-{component}-{description}
# Examples:
feature/stories-button-interactions
feature/stories-form-validation
feature/stories-accessibility-examples

# Documentation
docs/{type}-{description}
# Examples:
docs/component-guidelines
docs/theming-guide
docs/contribution-setup
```

### 3. **Release & Maintenance**
```bash
release/v{major}.{minor}.{patch}    # Release preparation
hotfix/critical-{description}       # Critical production fixes
chore/{description}                 # Build, CI/CD, dependencies
```

## 🚀 Workflow Process

### **Daily Development Flow**

```bash
# 1. Start new feature from DEV
git checkout DEV
git pull origin DEV
git checkout -b feature/component-card-redesign

# 2. Work on your feature
# - Create components in packages/reactui/src/components/
# - Add stories in packages/reactui/src/stories/
# - Update demo in apps/demo/
# - Write tests

# 3. Regular commits with conventional format
git add .
git commit -m "feat(card): add hover animations and accessibility"

# 4. Keep feature branch updated
git fetch origin
git rebase origin/DEV

# 5. Push and create PR to DEV
git push origin feature/component-card-redesign
```

## 📝 Commit Message Convention

### Format: `type(scope): description`

```bash
# Component Changes
feat(button): add loading state with spinner animation
fix(modal): resolve focus trap issue on mobile
style(card): update border radius to match design tokens
refactor(input): simplify validation logic

# Design Tokens
feat(tokens): add dark mode color palette
fix(tokens): correct spacing values for mobile

# Storybook Stories
docs(stories): add accessibility examples for button
feat(stories): create interactive form validation demo

# Demo App
feat(demo): add theme customization playground
fix(demo): resolve responsive layout issues

# Infrastructure
chore(build): update storybook to v8.6
ci(deploy): add automated i2c deployment
test(card): add unit tests for all variants
```

## 👥 Multi-Developer Scenarios

### **Scenario 1: Component Library Team**
```bash
# Developer A: Working on Button component
feature/component-button-size-variants
├── packages/reactui/src/components/Button/
├── packages/reactui/src/stories/ui/Button.stories.tsx
└── apps/demo/components/showcase/ButtonShowcase.tsx

# Developer B: Working on Card component  
feature/component-card-accessibility
├── packages/reactui/src/components/Card/
├── packages/reactui/src/stories/ui/Card.stories.tsx
└── apps/demo/components/showcase/CardShowcase.tsx

# Developer C: Design tokens update
feature/tokens-typography-scale
├── packages/design-tokens/tokens/
└── packages/design-tokens/scripts/
```

### **Scenario 2: Demo & Documentation Team**
```bash
# Developer D: Demo app features
feature/demo-component-playground
└── apps/demo/components/playground/

# Developer E: Storybook documentation
feature/stories-usage-guidelines
└── packages/reactui/src/stories/01-Introduction/

# Developer F: API documentation
docs/component-api-reference
└── packages/reactui/README.md
```

## 🔄 PR & Review Process

### **1. Pull Request Template**
```markdown
## 🎯 What does this PR do?
Brief description of changes

## 📦 Type of Change
- [ ] New component
- [ ] Component enhancement
- [ ] Design token update
- [ ] Storybook story
- [ ] Demo app feature
- [ ] Bug fix
- [ ] Documentation

## 🧪 Testing Checklist
- [ ] Components build successfully
- [ ] Storybook loads without errors
- [ ] Demo app works as expected
- [ ] All existing tests pass
- [ ] New tests added (if applicable)

## 📱 Cross-browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## 🎨 Design Review
- [ ] Matches design specifications
- [ ] Responsive behavior verified
- [ ] Accessibility standards met

## 📖 Documentation
- [ ] Component props documented
- [ ] Storybook stories updated
- [ ] Usage examples provided
```

### **2. Review Assignment Strategy**
```yaml
# .github/CODEOWNERS
# Global reviewers
* @design-system-leads

# Component-specific reviewers
packages/reactui/src/components/ @component-developers @design-leads
packages/design-tokens/ @token-maintainers @design-leads
apps/demo/ @demo-maintainers
packages/reactui/src/stories/ @storybook-maintainers

# Infrastructure
.github/ @devops-team
scripts/ @build-maintainers
```

## 🚢 Release Strategy

### **Version Strategy: Semantic Versioning**
- `MAJOR.MINOR.PATCH` (e.g., 2.1.3)
- **MAJOR**: Breaking changes to component APIs
- **MINOR**: New components, features, non-breaking enhancements
- **PATCH**: Bug fixes, documentation, internal improvements

### **Release Process** (Automation Team Flow)
```bash
# 1. Feature development (Developer)
git checkout DEV
git checkout -b feature/component-new-feature
# ... development work ...
# Create PR: feature/component-new-feature → DEV

# 2. DEV to QA (Automation Team)
# Automation: DEV branch auto-deploys to development server
# When stable, create PR: DEV → QA
# Automation: QA branch auto-deploys to QA server

# 3. QA to STG (Automation Team) 
# After QA approval, create PR: QA → STG
# Automation: STG branch auto-deploys to staging server

# 4. STG to master (Automation Team)
# After staging validation, create PR: STG → master
# Automation: master branch auto-deploys to production

# 5. Version tagging (on master)
git checkout master
git tag v2.1.0
git push origin v2.1.0
```

## 🚨 Conflict Resolution

### **Common Conflict Scenarios & Solutions**

**1. Component API Conflicts**
```bash
# When two developers modify same component
# Use feature flags for breaking changes
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
  // Feature flag for new size prop
  size?: 'sm' | 'md' | 'lg' // @deprecated - use 'scale' instead
  scale?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' // New unified sizing
}
```

**2. Design Token Conflicts**
```bash
# Merge conflicts in token files
# Use semantic naming and avoid overlapping token names
colors:
  brand:
    primary: '#007bff'    # Developer A
    secondary: '#6c757d'  # Developer B  
  semantic:
    success: '#28a745'    # Developer C
```

**3. Storybook Story Conflicts**
```bash
# Separate story files by feature/developer
Button.stories.tsx           # Core stories
ButtonVariants.stories.tsx   # Developer A - variants
ButtonStates.stories.tsx     # Developer B - states  
ButtonExamples.stories.tsx   # Developer C - examples
```

## 🛠 Git Commands Cheatsheet

### **Setup & Daily Commands**
```bash
# Initial setup
git clone <repo-url>
cd i2c-dsm-monorepo
pnpm install

# Start new feature
git checkout develop
git pull origin develop
git checkout -b feature/component-tooltip-new

# Regular workflow
git add .
git commit -m "feat(tooltip): add positioning options"
git push origin feature/component-tooltip-new

# Update with latest develop
git fetch origin
git rebase origin/develop
# Resolve conflicts if any
git rebase --continue

# Clean up completed branches
git branch -d feature/component-tooltip-new
git push origin --delete feature/component-tooltip-new
```

### **Advanced Scenarios**
```bash
# Cherry-pick specific commit to hotfix
git checkout hotfix/critical-button-fix
git cherry-pick <commit-hash>

# Interactive rebase to clean history
git rebase -i HEAD~3

# Stash work temporarily
git stash push -m "WIP: tooltip positioning"
git checkout develop
git stash pop

# Find who changed specific line
git blame packages/reactui/src/components/Button/Button.tsx

# Create patch file for review
git format-patch develop..feature/component-card-new
```

## 📊 Monitoring & Automation

### **1. GitHub Actions Workflows**
```yaml
# .github/workflows/pr-checks.yml
name: PR Checks
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install dependencies
        run: pnpm install
      - name: Build components
        run: pnpm --filter @c4/reactui run build
      - name: Run tests
        run: pnpm test
      - name: Build storybook
        run: pnpm --filter @c4/reactui run build-storybook
      - name: Visual regression tests
        run: pnpm run chromatic
```

### **2. Branch Protection Rules**
- `main`: Require PR reviews, status checks, no direct pushes
- `develop`: Require PR reviews, allow merge commits
- `feature/*`: No restrictions, allow experimentation

### **3. Automated Deployments** (Automation Team Managed)
```bash
# Development Server: Auto-deploy from DEV
DEV → dev.c4-reactui.i2cinc.com (Feature Testing Server)

# QA Server: Auto-deploy from QA  
QA → qa.c4-reactui.i2cinc.com (Stable Release Testing)

# Staging Server: Auto-deploy from STG
STG → stg.c4-reactui.i2cinc.com (Pre-Production)

# Production Server: Auto-deploy from master
master → https://c4-reactui.i2cinc.com (Production)
```

This Git workflow provides structure while maintaining flexibility for your multi-developer team working on components, design tokens, stories, and demo features simultaneously.