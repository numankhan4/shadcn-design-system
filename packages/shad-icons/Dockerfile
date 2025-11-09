# ============================
# 1️⃣ Builder Stage
# ============================
FROM node:20-alpine AS builder

# Install pnpm & TypeScript globally
RUN npm install -g pnpm typescript

# Use same working directory as your host structure
WORKDIR /u/c4-design-system

# Copy monorepo configs
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy only required packages
COPY packages/design-tokens packages/design-tokens
COPY packages/shad-icons packages/shad-icons

# Install dependencies (only for needed workspaces)
RUN pnpm install --recursive --no-frozen-lockfile

# Generate Lucide icon data
RUN pnpm --filter @c4/shad-icons run generate:lucide-data

# Build shad-icons package
RUN pnpm --filter @c4/shad-icons run build

# Copy generated lucide-icons-data.json into explorer
RUN mkdir -p packages/shad-icons/explorer/src \
  && if [ -f packages/shad-icons/dist/lucide-icons-data.json ]; then \
       cp packages/shad-icons/dist/lucide-icons-data.json packages/shad-icons/explorer/src/lucide-icons-data.json; \
     fi


# ============================
# 2️⃣ Runner Stage
# ============================
FROM node:20-alpine AS runner

# Match your real filesystem structure
WORKDIR /u/c4-design-system

# Install http-server globally
RUN npm install -g http-server

# Copy built shad-icons package
COPY --from=builder /u/c4-design-system/packages/shad-icons packages/shad-icons

# Copy dependency design-tokens package
COPY --from=builder /u/c4-design-system/packages/design-tokens packages/design-tokens

# Expose port for explorer
EXPOSE 5502

# Set final working directory
WORKDIR /u/c4-design-system/packages/shad-icons

# ✅ Serve explorer (static UI)
ENTRYPOINT ["http-server", "explorer", "-p", "5502", "-a", "0.0.0.0", "-c-1", "-o", "/lucide-explorer.html"]

