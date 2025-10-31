# ============================
# 1️⃣ Base Builder
# ============================
FROM node:20-alpine AS base
RUN npm install -g pnpm
WORKDIR /app

# Copy monorepo root configs for caching
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# ============================
# 2️⃣ Design Tokens Builder
# ============================
FROM base AS design-tokens
COPY ../../packages/design-tokens ./packages/design-tokens
RUN pnpm install --recursive --no-frozen-lockfile
RUN pnpm --filter @c4/design-tokens build

# ============================
# 3️⃣ Shad Icons Builder
# ============================
FROM base AS shad-icons
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY ../../packages/shad-icons ./packages/shad-icons
RUN pnpm install --recursive --no-frozen-lockfile
RUN pnpm --filter @c4/shad-icons generate:lucide-data
RUN pnpm --filter @c4/shad-icons build

# ============================
# 4️⃣ ReactUI Builder
# ============================
FROM base AS reactui
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /app/packages/shad-icons ./packages/shad-icons
COPY ../../packages/reactui ./packages/reactui
RUN pnpm install --recursive --no-frozen-lockfile
RUN pnpm --filter @c4/reactui build

# ============================
# 5️⃣ Demo App Builder (Next.js)
# ============================
FROM base AS demo-builder
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /app/packages/shad-icons ./packages/shad-icons
COPY --from=reactui /app/packages/reactui ./packages/reactui
COPY ../../apps/demo ./apps/demo

# Install workspace dependencies, including devDeps for Next.js build
RUN pnpm install --recursive --no-frozen-lockfile

# Build Next.js app inside container (produces .next)
RUN pnpm --filter demo build

# ============================
# 6️⃣ Runner Stage (Production)
# ============================
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN npm install -g pnpm

# Copy only built app and internal packages
COPY --from=demo-builder /app/apps/demo ./apps/demo
COPY --from=reactui /app/packages/reactui ./packages/reactui
COPY --from=shad-icons /app/packages/shad-icons ./packages/shad-icons
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Install only production dependencies (no devDeps)
RUN pnpm install --filter demo --prod --no-frozen-lockfile

EXPOSE 3000
CMD ["pnpm", "--filter", "demo", "run", "start"]
