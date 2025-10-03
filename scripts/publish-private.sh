#!/bin/bash

# Deploy @c4 packages to private Nexus repository
# This script handles authentication and publishing to your private registry

set -e

VERSION=""
DRY_RUN=false
SKIP_BUILD=false
NPM_TOKEN="${NPM_TOKEN:-}"

# Parse command line arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --version)
      VERSION="$2"
      shift 2
      ;;
    --dry-run)
      DRY_RUN=true
      shift
      ;;
    --skip-build)
      SKIP_BUILD=true
      shift
      ;;
    --npm-token)
      NPM_TOKEN="$2"
      shift 2
      ;;
    *)
      echo "Unknown option $1"
      exit 1
      ;;
  esac
done

echo "🚀 Publishing @c4 packages to private Nexus repository..."
echo "🏢 Target: artifacts-local.i2cinc.com"

# Validate NPM token
if [ -z "$NPM_TOKEN" ]; then
    echo "❌ Error: NPM_TOKEN environment variable not set!"
    echo "📝 Set your token: export NPM_TOKEN='NpmToken.945d27da-49a1-34da-99f2-ab9274372824'"
    exit 1
fi

# Validate we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Must be run from monorepo root directory"
    exit 1
fi

# Version bump logic
if [ -n "$VERSION" ]; then
    echo "📦 Updating version to $VERSION..."
    
    # Update version in both packages
    pnpm --filter @c4/design-tokens version $VERSION --no-git-tag-version
    pnpm --filter @c4/reactui version $VERSION --no-git-tag-version
    
    echo "✅ Version updated to $VERSION"
fi

# Build packages if not skipping
if [ "$SKIP_BUILD" = false ]; then
    echo "🔨 Building packages..."
    
    # Install dependencies
    pnpm install --frozen-lockfile
    
    # Build design tokens first (dependency)
    echo "🎨 Building @c4/design-tokens..."
    pnpm --filter @c4/design-tokens run build:enhanced
    
    # Build ReactUI components
    echo "🧩 Building @c4/reactui..."
    pnpm --filter @c4/reactui run build
    
    echo "✅ All packages built successfully"
fi

# Publish packages
echo "📤 Publishing to private registry..."

if [ "$DRY_RUN" = true ]; then
    echo "🔍 DRY RUN MODE - No actual publishing"
    
    # Show what would be published
    echo "📋 Would publish:"
    pnpm --filter @c4/design-tokens publish --dry-run --no-git-checks
    pnpm --filter @c4/reactui publish --dry-run --no-git-checks
else
    echo "🚀 Publishing @c4/design-tokens..."
    pnpm --filter @c4/design-tokens publish --no-git-checks
    
    echo "🚀 Publishing @c4/reactui..."
    pnpm --filter @c4/reactui publish --no-git-checks
    
    echo "🎉 All packages published to private registry!"
fi

echo "📋 Published packages can be installed with:"
echo "   npm install @c4/design-tokens @c4/reactui"
echo "🏢 Registry: artifacts-local.i2cinc.com"