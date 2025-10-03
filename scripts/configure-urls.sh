#!/bin/bash

# Pre-build script to configure URLs based on environment
# This should be run before building for different environments

echo "🔧 Configuring URLs for environment: ${NODE_ENV:-development}"

# Check if we have environment-specific overrides
if [ "$VERCEL" = "1" ] || [ "$NETLIFY" = "true" ] || [ "$NODE_ENV" = "production" ]; then
    echo "📦 Production environment detected"
    
    # Set production URLs if not already set
    if [ -z "$STORYBOOK_URL" ]; then
        export STORYBOOK_URL="https://component4-storybook.netlify.app"
        echo "🌐 Using default production Storybook URL: $STORYBOOK_URL"
    fi
    
    if [ -z "$DEMO_URL" ]; then
        export DEMO_URL="https://component4-demo.vercel.app"
        echo "🌐 Using default production Demo URL: $DEMO_URL"
    fi
else
    echo "💻 Development environment"
fi

# Update documentation with configured URLs
echo "📝 Updating documentation URLs..."
node scripts/update-docs-urls.js

echo "✅ URL configuration complete!"