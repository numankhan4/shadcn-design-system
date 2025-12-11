# ============================
# 1️⃣ Design Tokens Builder
# ============================
FROM node:20-alpine AS design-tokens

RUN npm install -g pnpm typescript
WORKDIR /app

# Copy monorepo root files (from /u/c4-design-system)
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
# Step 1: Build ONLY components (no storybook)
RUN pnpm --filter @c4/reactui run build
# Output: packages/reactui/dist/

# ============================
# 4️⃣ Storybook Builder (uses built components)
# ============================
FROM node:20-alpine AS storybook-builder

RUN npm install -g pnpm
WORKDIR /app

# Increase Node.js heap size to prevent out-of-memory errors during Storybook build
ENV NODE_OPTIONS="--max-old-space-size=6144"

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
# Copy workspace dependencies required by @c4/reactui
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /app/packages/shad-icons ./packages/shad-icons
# Copy built components from previous stage (includes .storybook/ and story files)
COPY --from=reactui-components /app/packages/reactui ./packages/reactui

# Install devDependencies for Storybook (needs workspace packages available)
RUN pnpm install --filter @c4/reactui --include=dev

# Step 2: Build Storybook using the built @c4/reactui package
RUN pnpm --filter @c4/reactui run storybook:build
# Output: packages/reactui/storybook-static/
# NOTE: Storybook uses @c4/reactui from dist/ (built components)

# ============================
# 5️⃣ Final Runtime Stage (Storybook Dev Server)
# ============================
FROM node:20-alpine AS runner

RUN npm install -g pnpm
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
# Copy workspace dependencies
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /app/packages/shad-icons ./packages/shad-icons
# Copy both: built components AND storybook docs
COPY --from=reactui-components /app/packages/reactui ./packages/reactui
COPY --from=storybook-builder /app/packages/reactui/storybook-static ./packages/reactui/storybook-static

# Install runtime dependencies (includes dev deps for Storybook)
RUN pnpm install --filter @c4/reactui --include=dev

EXPOSE 6006
# Run Storybook dev server on the built static files
CMD ["pnpm", "--filter", "@c4/reactui", "run", "storybook"]
