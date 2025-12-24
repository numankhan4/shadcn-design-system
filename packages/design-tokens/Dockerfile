# ============================
# 1️⃣ Builder Stage
# ============================
FROM node:20-alpine AS builder
RUN npm install -g pnpm

# Use consistent path like your host
WORKDIR /u/c4-design-system

# Copy monorepo root files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy only design-tokens package
COPY packages/design-tokens packages/design-tokens

# Install and build design tokens (tsup included from root devDeps)
RUN pnpm install --filter @c4/design-tokens --no-frozen-lockfile
RUN pnpm --filter @c4/design-tokens run build:enhanced

# ============================
# 2️⃣ Runtime Stage
# ============================
FROM node:20-alpine AS runner

WORKDIR /u/c4-design-system/packages/design-tokens

# Set metadata labels for better tracking
LABEL maintainer="C4 Design System Team"
LABEL description="C4 Design Tokens Color Explorer Server"
LABEL version="1.0.0"

# Set environment variables for pino logging
# LOG_LEVEL can be overridden at runtime: docker run -e LOG_LEVEL=debug
ENV LOG_LEVEL=info
ENV NODE_ENV=production

# Copy built package from builder (dist already built, no need for dev deps)
COPY --from=builder /u/c4-design-system/packages/design-tokens ./

# Only copy necessary runtime files (not node_modules from builder)
# This keeps the image minimal since we don't need pnpm, tsup, etc. in runtime
RUN rm -rf node_modules scripts src .eslintignore .prettierignore

# Install production dependencies only (if needed)
RUN npm install --omit=dev --production || true

# Health check: verify server is responding
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3002', (r) => r.statusCode === 200 ? process.exit(0) : process.exit(1))"

EXPOSE 3002

# Set appropriate signal handlers for graceful shutdown
STOPSIGNAL SIGTERM

# ✅ Run from your actual path with logging
CMD ["node", "explorer/server.js"]