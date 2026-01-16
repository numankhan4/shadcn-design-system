# ============================
# 1️⃣ Builder Stage
# ============================
FROM node:20-alpine AS builder
RUN npm install -g pnpm typescript

# Use consistent path like your host
WORKDIR /app

# Copy monorepo root files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy only design-tokens package
COPY packages/design-tokens packages/design-tokens

# Build design tokens
RUN pnpm install --filter @c4/design-tokens --no-frozen-lockfile
RUN pnpm --filter @c4/design-tokens build

# ============================
# 2️⃣ Runtime Stage
# ============================
FROM node:20-alpine AS runner

WORKDIR /app/packages/design-tokens

# Copy built package from builder
COPY --from=builder /app/packages/design-tokens ./

# Install production deps (optional safety)
RUN npm install --omit=dev || true

EXPOSE 3002

# ✅ Run from your actual path
CMD ["node", "explorer/server.js"]