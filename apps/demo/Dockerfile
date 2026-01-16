# ============================
# Demo App Builder & Server
# ============================
FROM node:20-alpine AS demo

RUN npm install -g pnpm
WORKDIR /app

# Optimize Node.js heap size for better container performance
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Enable pnpm store caching
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

# Copy .npmrc for private registry authentication (if exists)
COPY .npmrc ./

# Copy Demo app
COPY apps/demo ./apps/demo

# Change to Demo directory
WORKDIR /app/apps/demo

# Install dependencies directly (standalone mode, no workspace)
RUN pnpm install --no-frozen-lockfile

# Build Next.js app for production
RUN pnpm run build

EXPOSE 3500

# Run Next.js production server
CMD ["pnpm", "run", "start", "-p", "3500", "-H", "0.0.0.0"]