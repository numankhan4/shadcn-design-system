#!/bin/bash
# Git Workflow Setup Script for @c4/reactui Design System

echo "🚀 Setting up Git workflow for @c4/reactui Design System..."

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing Git repository..."
    git init
    echo "✅ Git repository initialized"
fi

# Set up branch protection and workflow
echo "🌿 Setting up branch structure..."

# Create automation team branches if they don't exist
git checkout -b DEV 2>/dev/null || git checkout DEV
echo "  ✅ Created DEV branch (development)"

git checkout -b QA 2>/dev/null || git checkout QA
echo "  ✅ Created QA branch (stable testing)"

git checkout -b STG 2>/dev/null || git checkout STG  
echo "  ✅ Created STG branch (pre-production)"

git checkout -b master 2>/dev/null || git checkout master
echo "  ✅ Created master branch (production)"

# Switch back to DEV for development work
git checkout DEV
echo "✅ Branch structure aligned with automation team: DEV → QA → STG → master"

# Set up Git hooks for conventional commits (optional)
if [ ! -f ".git/hooks/commit-msg" ]; then
    echo "📝 Setting up commit message validation..."
    cat > .git/hooks/commit-msg << 'EOF'
#!/bin/bash
# Conventional Commit Message Validation

commit_regex='^(feat|fix|docs|style|refactor|test|chore|ci)(\(.+\))?: .{1,50}'

if ! grep -qE "$commit_regex" "$1"; then
    echo "❌ Invalid commit message format!"
    echo "📋 Use: type(scope): description"
    echo "🎯 Examples:"
    echo "   feat(button): add loading state animation"
    echo "   fix(modal): resolve focus trap on mobile"
    echo "   docs(stories): add accessibility examples"
    echo "   chore(build): update dependencies"
    exit 1
fi
EOF
    chmod +x .git/hooks/commit-msg
    echo "✅ Commit message validation hook installed"
fi

# Set up useful Git aliases
echo "🔧 Setting up Git aliases..."
git config alias.feature '!f() { git checkout develop && git pull origin develop && git checkout -b feature/$1; }; f'
git config alias.docs '!f() { git checkout develop && git pull origin develop && git checkout -b docs/$1; }; f'
git config alias.hotfix '!f() { git checkout main && git pull origin main && git checkout -b hotfix/$1; }; f'
git config alias.sync '!git fetch origin && git rebase origin/develop'
git config alias.cleanup '!git branch --merged | grep -v "main\|develop" | xargs -n 1 git branch -d'
git config alias.lg 'log --graph --pretty=format:"%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset" --abbrev-commit'

echo "✅ Git aliases configured:"
echo "   git feature <name>    - Create feature branch"
echo "   git docs <name>       - Create documentation branch"  
echo "   git hotfix <name>     - Create hotfix branch"
echo "   git sync              - Sync with develop branch"
echo "   git cleanup           - Delete merged branches"
echo "   git lg                - Pretty log view"

# Set up gitignore if it doesn't exist
if [ ! -f ".gitignore" ]; then
    echo "📝 Creating .gitignore..."
    cat > .gitignore << 'EOF'
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Build outputs
dist/
build/
storybook-static/
.next/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE files
.vscode/settings.json
.idea/
*.swp
*.swo

# OS files
.DS_Store
Thumbs.db

# Temporary files
*.log
*.tmp

# Package manager
.pnpm-store/
.yarn/

# Testing
coverage/
.nyc_output/

# Cache
.cache/
.parcel-cache/
EOF
    echo "✅ .gitignore created"
fi

# Initial commit if no commits exist
if [ -z "$(git log --oneline 2>/dev/null)" ]; then
    echo "📝 Creating initial commit..."
    git add .
    git commit -m "feat: initial @c4/reactui design system setup

- Component library (@c4/reactui)
- Design tokens (@c4/design-tokens) 
- Demo application
- Storybook documentation
- I2C deployment configuration"
    echo "✅ Initial commit created"
fi

# Switch to develop branch for development
git checkout develop

echo ""
echo "🎉 Git workflow setup complete!"
echo ""
echo "🚀 Quick Start Commands:"
echo "   git feature component-tooltip-new    # Start new component"
echo "   git feature demo-theme-playground    # Start demo feature"
echo "   git docs component-guidelines        # Start documentation"
echo ""
echo "📋 Commit Format:"
echo "   feat(button): add loading state"
echo "   fix(modal): resolve focus issue"
echo "   docs(stories): add examples"
echo ""
echo "🌿 Current branch: $(git branch --show-current)"
echo "📁 Ready for development!"