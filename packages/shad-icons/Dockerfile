# ============================
# 1️⃣ Builder Stage
# ============================
FROM node:20-alpine AS builder

# Install pnpm & TypeScript globally
RUN npm install -g pnpm typescript
WORKDIR /app

# Copy monorepo configs (important for pnpm workspaces)
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Copy required workspace packages
COPY ./packages/design-tokens ./packages/design-tokens
COPY ./packages/shad-icons ./packages/shad-icons

# Install dependencies for all workspaces
RUN pnpm install --recursive --no-frozen-lockfile

# Generate Lucide icon data
RUN pnpm --filter @c4/shad-icons run generate:lucide-data

# Build @c4/shad-icons package
RUN pnpm --filter @c4/shad-icons run build

# Ensure lucide-icons-data.json is copied to explorer
RUN mkdir -p packages/shad-icons/explorer/src \
  && if [ -f packages/shad-icons/dist/lucide-icons-data.json ]; then \
       cp packages/shad-icons/dist/lucide-icons-data.json packages/shad-icons/explorer/src/lucide-icons-data.json; \
     fi


# ============================
# 2️⃣ Runner Stage
# ============================
FROM node:20-alpine AS runner
WORKDIR /app

# Install http-server globally (for serving explorer)
RUN npm install -g http-server

# Copy the built shad-icons package
COPY --from=builder /app/packages/shad-icons ./packages/shad-icons

# ✅ Copy its workspace dependency so @c4/design-tokens link resolves properly
COPY --from=builder /app/packages/design-tokens ./packages/design-tokens

# Expose port for explorer
EXPOSE 5502

# Set working directory to shad-icons package
WORKDIR /app/packages/shad-icons

# ✅ Serve the explorer (opens lucide-explorer.html automatically)
ENTRYPOINT ["http-server", "explorer", "-p", "5502", "-a", "0.0.0.0", "-c-1", "-o", "/lucide-explorer.html"]
