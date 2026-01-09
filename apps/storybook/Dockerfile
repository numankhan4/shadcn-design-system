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

# Copy .npmrc for private registry authentication
COPY .npmrc ./

# Copy Storybook app
COPY apps/storybook ./apps/storybook

# Change to Storybook directory
WORKDIR /app/apps/storybook

# Install dependencies directly (standalone mode, no workspace)
RUN pnpm install --no-frozen-lockfile

RUN pnpm --filter ./apps/storybook run sync-tokens && \
    pnpm --filter ./apps/storybook run generate:component-stats

# Build Storybook static site for production
RUN pnpm run build

# Install serve for static hosting
RUN npm install -g serve

EXPOSE 6006

# Serve the static Storybook build
CMD ["serve", "-s", "storybook-static", "-l", "6006"]
