# ============================
# 1️⃣ Builder Stage
# ============================
FROM node:20-alpine AS builder

# Install pnpm & typescript globally
RUN npm install -g pnpm typescript

# Working directory
WORKDIR /app

# Copy Turborepo root files for dependency resolution
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Copy only the design-tokens package
COPY ./packages/design-tokens ./packages/design-tokens

# Install dependencies only for this package
RUN pnpm install --filter @c4/design-tokens --no-frozen-lockfile

# Build TypeScript + generate tokens
RUN pnpm --filter @c4/design-tokens build

# ============================
# 2️⃣ Runtime Stage
# ============================
FROM node:20-alpine AS runner

WORKDIR /app/packages/design-tokens

# Copy built design-tokens package (including explorer, scripts, src)
COPY --from=builder /app/packages/design-tokens ./

# Install only production dependencies for running explorer
RUN npm install --omit=dev || true

# Expose explorer port
EXPOSE 3001

# Default command — run the Explorer server
CMD ["node", "explorer/server.js"]
