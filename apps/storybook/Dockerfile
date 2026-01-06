# ============================
# 1️⃣ Design Tokens Builder
# ============================
FROM node:20-alpine AS design-tokens

RUN npm install -g pnpm typescript
WORKDIR /app

# Copy monorepo root files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy design-tokens package
COPY packages/design-tokens ./packages/design-tokens

# Install and build design tokens
RUN pnpm install --filter @c4/design-tokens --no-frozen-lockfile
RUN pnpm --filter @c4/design-tokens run build

# ============================
# 2️⃣ Shad Icons Builder
# ============================
FROM node:20-alpine AS shad-icons

RUN npm install -g pnpm typescript
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY packages/shad-icons ./packages/shad-icons

RUN pnpm install --filter @c4/shad-icons --no-frozen-lockfile
RUN pnpm --filter @c4/shad-icons run generate:lucide-data
RUN pnpm --filter @c4/shad-icons run build

# ============================
# 3️⃣ ReactUI Components Builder
# ============================
FROM node:20-alpine AS reactui-components

RUN npm install -g pnpm typescript
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY packages/reactui ./packages/reactui
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /app/packages/shad-icons ./packages/shad-icons

RUN pnpm install --filter @c4/reactui --no-frozen-lockfile
RUN pnpm --filter @c4/reactui run build

# ============================
# 4️⃣ Storybook Builder & Server
# ============================
FROM node:20-alpine AS storybook

RUN npm install -g pnpm
WORKDIR /app

# Optimize Node.js heap size (reduced from 6GB to 4GB for better container performance)
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Enable pnpm store caching
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy workspace dependencies
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /app/packages/shad-icons ./packages/shad-icons
COPY --from=reactui-components /app/packages/reactui ./packages/reactui

# Copy Storybook app
COPY apps/storybook ./apps/storybook

# Install dependencies with optimized settings
# --shamefully-hoist for faster resolution, --prefer-offline for cache usage
RUN pnpm install --filter ./apps/storybook --no-frozen-lockfile --shamefully-hoist --prefer-offline

# Pre-build step: optimize and cache dependencies
RUN pnpm --filter ./apps/storybook run sync-tokens && \
    pnpm --filter ./apps/storybook run generate:component-stats

# Build Storybook static site (optional, for production use)
# RUN pnpm --filter ./apps/storybook run build

EXPOSE 6006

# Run Storybook dev server with optimizations
# --no-open: don't open browser
# --ci: CI mode for better performance
# --quiet: reduce logging overhead
CMD ["pnpm", "--filter", "./apps/storybook", "run", "storybook", "--ci"]
