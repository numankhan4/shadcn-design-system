# ============================
# 4️⃣ Storybook Builder & Server
# ============================
#
# Build from monorepo root:
#   docker build -f apps/storybook/Dockerfile -t storybook:latest .
#
# Run container:
#   docker run -p 6006:6006 storybook:latest
# ============================

# Stage 1: Build in monorepo context
FROM node:20-alpine AS builder

RUN npm install -g pnpm
WORKDIR /app

# Optimize Node.js heap size
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Copy workspace configuration files
COPY pnpm-workspace.yaml ./
COPY package.json ./
COPY pnpm-lock.yaml ./
COPY .npmrc ./.npmrc 2>/dev/null || true

# Copy all workspace package.json files
COPY packages/design-tokens/package.json ./packages/design-tokens/
COPY packages/reactui/package.json ./packages/reactui/
COPY packages/internal/package.json ./packages/internal/
COPY packages/shad-icons/package.json ./packages/shad-icons/
COPY packages/component-variants/package.json ./packages/component-variants/
COPY packages/cli/package.json ./packages/cli/
COPY apps/storybook/package.json ./apps/storybook/

# Install all workspace dependencies
RUN pnpm install --frozen-lockfile

# Copy all source code
COPY packages ./packages
COPY apps/storybook ./apps/storybook

# Build required workspace packages
RUN pnpm --filter @c4/design-tokens run build
RUN pnpm --filter @c4/internal run build
RUN pnpm --filter @c4/reactui run build

# Build Storybook
WORKDIR /app/apps/storybook
RUN pnpm run build

# Stage 2: Production server
FROM node:20-alpine AS production

# Install serve for static hosting
RUN npm install -g serve

WORKDIR /app

# Copy built Storybook from builder
COPY --from=builder /app/apps/storybook/storybook-static ./storybook-static

EXPOSE 6006

# Serve the static Storybook build
CMD ["serve", "-s", "storybook-static", "-l", "6006"]
