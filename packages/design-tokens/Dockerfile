# ============================
# 1️⃣ Builder Stage
# ============================
FROM node:20-alpine AS builder
RUN npm install -g pnpm typescript

# Use consistent path like your host
WORKDIR /u/c4-design-system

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

WORKDIR /u/c4-design-system/packages/design-tokens

# Copy built package from builder
COPY --from=builder /u/c4-design-system/packages/design-tokens ./

# Install production deps (optional safety)
RUN npm install --omit=dev || true

EXPOSE 3001

# ✅ Run from your actual path
CMD ["node", "explorer/server.js"]

