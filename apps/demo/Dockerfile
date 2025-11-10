# ============================
# 1️⃣ Base Builder
# ============================
FROM node:20-alpine AS base

# ---- Add proxy support ----
ARG HTTP_PROXY
ARG HTTPS_PROXY
ARG NO_PROXY
ENV http_proxy=$HTTP_PROXY
ENV https_proxy=$HTTPS_PROXY
ENV no_proxy=$NO_PROXY

# Install pnpm + typescript globally
RUN npm install -g pnpm typescript

WORKDIR /u/c4-design-system

# Copy monorepo root configs for caching
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./


# ============================
# 2️⃣ Design Tokens Builder
# ============================
FROM base AS design-tokens
COPY ../../packages/design-tokens ./packages/design-tokens
RUN pnpm install --filter @c4/design-tokens --no-frozen-lockfile
RUN pnpm --filter @c4/design-tokens run build


# ============================
# 3️⃣ Shad Icons Builder
# ============================
FROM base AS shad-icons
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens
COPY ../../packages/shad-icons ./packages/shad-icons
RUN pnpm install --filter @c4/shad-icons --no-frozen-lockfile
RUN pnpm --filter @c4/shad-icons run generate:lucide-data
RUN pnpm --filter @c4/shad-icons run build


# ============================
# 4️⃣ ReactUI Builder
# ============================
FROM base AS reactui
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /u/c4-design-system/packages/shad-icons ./packages/shad-icons
COPY ../../packages/reactui ./packages/reactui
RUN pnpm install --filter @c4/reactui --no-frozen-lockfile
RUN pnpm --filter @c4/reactui run build


# ============================
# 5️⃣ Demo App Builder (Next.js)
# ============================
FROM base AS demo-builder
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /u/c4-design-system/packages/shad-icons ./packages/shad-icons
COPY --from=reactui /u/c4-design-system/packages/reactui ./packages/reactui
COPY ../../apps/demo ./apps/demo

# Install workspace dependencies (with devDeps for build)
RUN pnpm install --filter demo --no-frozen-lockfile

# Build Next.js app
RUN pnpm --filter demo run build


# ============================
# 6️⃣ Runner Stage (Production)
# ============================
FROM node:20-alpine AS runner

# ---- Add proxy support ----
ARG HTTP_PROXY
ARG HTTPS_PROXY
ARG NO_PROXY
ENV http_proxy=$HTTP_PROXY
ENV https_proxy=$HTTPS_PROXY
ENV no_proxy=$NO_PROXY

WORKDIR /u/c4-design-system
ENV NODE_ENV=production

RUN npm install -g pnpm

# Copy only built app and internal packages
COPY --from=demo-builder /u/c4-design-system/apps/demo ./apps/demo
COPY --from=reactui /u/c4-design-system/packages/reactui ./packages/reactui
COPY --from=shad-icons /u/c4-design-system/packages/shad-icons ./packages/shad-icons
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Install production dependencies only
RUN pnpm install --filter demo --prod --no-frozen-lockfile

EXPOSE 3000
CMD ["pnpm", "--filter", "demo", "run", "start"]

