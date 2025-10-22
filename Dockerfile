# Multi-stage Dockerfile for C4 Design System Monorepo
# This Dockerfile supports building and running the entire monorepo with optimal caching

# ============================================
# Base Stage - Setup pnpm and dependencies
# ============================================
FROM node:20-alpine AS base

# Install pnpm globally and required tools
RUN corepack enable && corepack prepare pnpm@latest --activate && \
    apk add --no-cache git python3 make g++

# Set working directory
WORKDIR /app

# Copy monorepo configuration files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# ============================================
# Dependencies Stage - Install all dependencies
# ============================================
FROM base AS dependencies

# Copy all package.json files to install dependencies
COPY packages/design-tokens/package.json ./packages/design-tokens/
COPY packages/icons/package.json ./packages/icons/
COPY packages/reactui/package.json ./packages/reactui/
COPY apps/demo/package.json ./apps/demo/

# Install dependencies with frozen lockfile for reproducibility
RUN pnpm install --frozen-lockfile --prefer-frozen-lockfile

# ============================================
# Builder Stage - Build all packages in correct order
# ============================================
FROM dependencies AS builder

# Copy scripts and source code
COPY scripts ./scripts
COPY packages/design-tokens ./packages/design-tokens
COPY packages/icons ./packages/icons
COPY packages/reactui ./packages/reactui
COPY apps/demo ./apps/demo

# Build packages in dependency order
# 1. Design Tokens first (no dependencies)
RUN pnpm --filter @c4/design-tokens run build

# 2. Icons (depends on design-tokens)
RUN pnpm --filter @c4/icons run build

# 3. ReactUI (depends on design-tokens and icons)
RUN pnpm --filter @c4/reactui run build

# 4. Demo app (depends on all packages)
RUN pnpm --filter demo run build

# ============================================
# Demo App Production Stage
# ============================================
FROM node:20-alpine AS demo-production

WORKDIR /app

# Copy package files and install production dependencies only
COPY --from=dependencies /app/package.json ./
COPY --from=dependencies /app/pnpm-lock.yaml ./
COPY --from=dependencies /app/pnpm-workspace.yaml ./
COPY --from=builder /app/apps/demo/package.json ./apps/demo/

# Install production dependencies
RUN corepack enable && corepack prepare pnpm@latest --activate && \
    pnpm install --prod --frozen-lockfile

# Copy built application
COPY --from=builder /app/apps/demo/.next ./apps/demo/.next
COPY --from=builder /app/apps/demo/public ./apps/demo/public
COPY --from=builder /app/apps/demo/next.config.js ./apps/demo/

# Copy built packages that demo depends on
COPY --from=builder /app/packages/design-tokens/dist ./packages/design-tokens/dist
COPY --from=builder /app/packages/design-tokens/package.json ./packages/design-tokens/
COPY --from=builder /app/packages/icons/dist ./packages/icons/dist
COPY --from=builder /app/packages/icons/package.json ./packages/icons/
COPY --from=builder /app/packages/reactui/dist ./packages/reactui/dist
COPY --from=builder /app/packages/reactui/package.json ./packages/reactui/

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start the Next.js demo app
CMD ["pnpm", "--filter", "demo", "start"]

# ============================================
# Development Stage - For local development
# ============================================
FROM dependencies AS development

# Copy source code
COPY scripts ./scripts
COPY packages ./packages
COPY apps ./apps

# Install additional development tools
RUN apk add --no-cache git curl

# Set environment variables
ENV NODE_ENV=development

# Expose ports for various services
# 3000: Next.js demo app
# 6006: Storybook
# 5500: Icon Explorer
EXPOSE 3000 6006 5500

# Health check for development
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD curl -f http://localhost:3000 || exit 1

# Default command for development
CMD ["pnpm", "watch"]

# ============================================
# Storybook Production Stage
# ============================================
FROM nginx:alpine AS storybook-production

# Copy storybook static build
COPY --from=builder /app/packages/reactui/storybook-static /usr/share/nginx/html

# Create custom nginx configuration for better performance
RUN echo 'server { \
    listen 80; \
    server_name _; \
    root /usr/share/nginx/html; \
    index index.html; \
    \
    # Enable gzip compression \
    gzip on; \
    gzip_vary on; \
    gzip_min_length 1024; \
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/json application/xml+rss; \
    \
    # Cache static assets \
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ { \
        expires 1y; \
        add_header Cache-Control "public, immutable"; \
    } \
    \
    # SPA fallback \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80 || exit 1

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

# ============================================
# Tokens Production Stage (Static Files)
# ============================================
FROM nginx:alpine AS tokens-production

WORKDIR /usr/share/nginx/html

# Copy built design tokens
COPY --from=builder /app/packages/design-tokens/dist ./tokens

# Create index.html for tokens with better UI
RUN echo '<!DOCTYPE html> \
<html lang="en"> \
<head> \
    <meta charset="UTF-8"> \
    <meta name="viewport" content="width=device-width, initial-scale=1.0"> \
    <title>C4 Design Tokens</title> \
    <style> \
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; } \
        h1 { color: #1a1a1a; } \
        a { color: #0066cc; text-decoration: none; } \
        a:hover { text-decoration: underline; } \
        ul { list-style: none; padding: 0; } \
        li { padding: 0.5rem; border-bottom: 1px solid #eee; } \
    </style> \
</head> \
<body> \
    <h1>C4 Design Tokens</h1> \
    <p>Access design tokens and related files:</p> \
    <ul> \
        <li><a href="/tokens/">Browse Tokens Directory</a></li> \
        <li><a href="/tokens/tokens.css">tokens.css</a></li> \
        <li><a href="/tokens/tokens.theme.css">tokens.theme.css</a></li> \
        <li><a href="/tokens/tokens.js">tokens.js</a></li> \
    </ul> \
</body> \
</html>' > index.html

# Custom nginx config for tokens
RUN echo 'server { \
    listen 3000; \
    server_name _; \
    root /usr/share/nginx/html; \
    index index.html; \
    \
    location / { \
        autoindex on; \
        try_files $uri $uri/ =404; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000 || exit 1

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]

# ============================================
# Icons Production Stage (Static Explorer)
# ============================================
FROM nginx:alpine AS icons-production

WORKDIR /usr/share/nginx/html

# Copy icon explorer and assets
COPY --from=builder /app/packages/icons/explorer ./explorer
COPY --from=builder /app/packages/icons/dist ./dist
COPY --from=builder /app/packages/icons/iconsax ./iconsax
COPY --from=builder /app/packages/icons/custom-icons ./custom-icons

# Copy main explorer HTML as index
COPY --from=builder /app/packages/icons/explorer/index.html ./index.html

# Custom nginx config for icons
RUN echo 'server { \
    listen 5500; \
    server_name _; \
    root /usr/share/nginx/html; \
    index index.html; \
    \
    # Enable CORS for icon assets \
    add_header Access-Control-Allow-Origin *; \
    \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
    \
    # Cache icon assets \
    location ~* \.(svg|json)$ { \
        expires 1y; \
        add_header Cache-Control "public, immutable"; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:5500 || exit 1

EXPOSE 5500

CMD ["nginx", "-g", "daemon off;"]

# ============================================
# Full Production Stage - All services
# ============================================
FROM node:20-alpine AS production

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copy built artifacts and dependencies
COPY --from=builder /app ./

# Set production environment
ENV NODE_ENV=production

# Expose all service ports
EXPOSE 3000 6006 5500

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start demo app (can be overridden in docker-compose)
CMD ["pnpm", "--filter", "demo", "start"]
