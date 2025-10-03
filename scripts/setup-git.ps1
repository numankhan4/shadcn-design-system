# Git Workflow Setup Script for @c4/reactui Design System (PowerShell)

Write-Host "🚀 Setting up Git workflow for @c4/reactui Design System..." -ForegroundColor Blue

# Initialize git if not already initialized
if (-not (Test-Path ".git")) {
    Write-Host "📝 Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
}

# Set up branch protection and workflow
Write-Host "🌿 Setting up branch structure..." -ForegroundColor Yellow

# Create automation team branches if they don't exist
try {
    git checkout -b DEV 2>$null
    Write-Host "  ✅ Created DEV branch (development)" -ForegroundColor Green
}
catch {
    git checkout DEV
}

try {
    git checkout -b QA 2>$null  
    Write-Host "  ✅ Created QA branch (stable testing)" -ForegroundColor Green
}
catch {
    git checkout QA
}

try {
    git checkout -b STG 2>$null
    Write-Host "  ✅ Created STG branch (pre-production)" -ForegroundColor Green
}
catch {
    git checkout STG
}

try {
    git checkout -b master 2>$null
    Write-Host "  ✅ Created master branch (production)" -ForegroundColor Green
}
catch {
    git checkout master
}

# Switch back to DEV for development work
git checkout DEV
Write-Host "✅ Branch structure aligned with automation team: DEV → QA → STG → master" -ForegroundColor Green

# Set up Git hooks for conventional commits (optional)
if (-not (Test-Path ".git/hooks/commit-msg")) {
    Write-Host "📝 Setting up commit message validation..." -ForegroundColor Yellow
    
    $commitHook = @'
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
'@
    
    $commitHook | Out-File -FilePath ".git/hooks/commit-msg" -Encoding UTF8
    Write-Host "✅ Commit message validation hook installed" -ForegroundColor Green
}

# Set up useful Git aliases
Write-Host "🔧 Setting up Git aliases..." -ForegroundColor Yellow
git config alias.feature '!f() { git checkout develop && git pull origin develop && git checkout -b feature/$1; }; f'
git config alias.docs '!f() { git checkout develop && git pull origin develop && git checkout -b docs/$1; }; f'
git config alias.hotfix '!f() { git checkout main && git pull origin main && git checkout -b hotfix/$1; }; f'
git config alias.sync '!git fetch origin && git rebase origin/develop'
git config alias.cleanup '!git branch --merged | grep -v "main\|develop" | xargs -n 1 git branch -d'
git config alias.lg 'log --graph --pretty=format:"%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset" --abbrev-commit'

Write-Host "✅ Git aliases configured:" -ForegroundColor Green
Write-Host "   git feature <name>    - Create feature branch" -ForegroundColor Cyan
Write-Host "   git docs <name>       - Create documentation branch" -ForegroundColor Cyan
Write-Host "   git hotfix <name>     - Create hotfix branch" -ForegroundColor Cyan
Write-Host "   git sync              - Sync with develop branch" -ForegroundColor Cyan
Write-Host "   git cleanup           - Delete merged branches" -ForegroundColor Cyan
Write-Host "   git lg                - Pretty log view" -ForegroundColor Cyan

# Set up gitignore if it doesn't exist
if (-not (Test-Path ".gitignore")) {
    Write-Host "📝 Creating .gitignore..." -ForegroundColor Yellow
    
    $gitignore = @'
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
'@
    
    $gitignore | Out-File -FilePath ".gitignore" -Encoding UTF8
    Write-Host "✅ .gitignore created" -ForegroundColor Green
}

# Initial commit if no commits exist
try {
    $logOutput = git log --oneline 2>$null
    if (-not $logOutput) {
        Write-Host "📝 Creating initial commit..." -ForegroundColor Yellow
        git add .
        git commit -m "feat: initial @c4/reactui design system setup

- Component library (@c4/reactui)
- Design tokens (@c4/design-tokens) 
- Demo application
- Storybook documentation
- I2C deployment configuration"
        Write-Host "✅ Initial commit created" -ForegroundColor Green
    }
}
catch {
    # No commits exist, create initial commit
    Write-Host "📝 Creating initial commit..." -ForegroundColor Yellow
    git add .
    git commit -m "feat: initial @c4/reactui design system setup

- Component library (@c4/reactui)
- Design tokens (@c4/design-tokens) 
- Demo application
- Storybook documentation
- I2C deployment configuration"
    Write-Host "✅ Initial commit created" -ForegroundColor Green
}

# Switch to develop branch for development
git checkout develop

Write-Host ""
Write-Host "🎉 Git workflow setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Quick Start Commands:" -ForegroundColor Blue
Write-Host "   git feature component-tooltip-new    # Start new component" -ForegroundColor Cyan
Write-Host "   git feature demo-theme-playground    # Start demo feature" -ForegroundColor Cyan
Write-Host "   git docs component-guidelines        # Start documentation" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Commit Format:" -ForegroundColor Blue
Write-Host "   feat(button): add loading state" -ForegroundColor Cyan
Write-Host "   fix(modal): resolve focus issue" -ForegroundColor Cyan
Write-Host "   docs(stories): add examples" -ForegroundColor Cyan
Write-Host ""
$currentBranch = git branch --show-current
Write-Host "🌿 Current branch: $currentBranch" -ForegroundColor Yellow
Write-Host "📁 Ready for development!" -ForegroundColor Green