# ============================
# 1️⃣ Base Builder
# ============================
FROM node:20-alpine AS base

# ---- Proxy support (optional) ----
ARG HTTP_PROXY
ARG HTTPS_PROXY
ARG NO_PROXY
ENV http_proxy=$HTTP_PROXY
ENV https_proxy=$HTTPS_PROXY
ENV no_proxy=$NO_PROXY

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

# 🔥 FIX: Install all missing peer deps for ReactUI build
RUN pnpm add embla-carousel-react recharts vaul react-resizable-panels next-themes --workspace-root

RUN pnpm install --filter @c4/reactui --no-frozen-lockfile
RUN pnpm --filter @c4/reactui run build


# ============================
# 5️⃣ Component Variants Builder
# ============================
FROM base AS component-variants
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /u/c4-design-system/packages/shad-icons ./packages/shad-icons
COPY --from=reactui /u/c4-design-system/packages/reactui ./packages/reactui
COPY ../../packages/component-variants ./packages/component-variants

RUN pnpm install --filter @c4/component-variants --no-frozen-lockfile
# Build registry if needed
RUN pnpm --filter @c4/component-variants run build || true


# ============================
# 6️⃣ Demo Builder (Next.js)
# ============================
FROM node:20-alpine AS demo-builder

# ---- Proxy support (optional) ----
ARG HTTP_PROXY
ARG HTTPS_PROXY
ARG NO_PROXY
ENV http_proxy=$HTTP_PROXY
ENV https_proxy=$HTTPS_PROXY
ENV no_proxy=$NO_PROXY

RUN npm install -g pnpm

WORKDIR /u/c4-design-system

# Copy full monorepo with all packages to resolve workspace dependencies
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Copy all workspace packages (built)
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /u/c4-design-system/packages/shad-icons ./packages/shad-icons
COPY --from=reactui /u/c4-design-system/packages/reactui ./packages/reactui
COPY --from=component-variants /u/c4-design-system/packages/component-variants ./packages/component-variants
COPY --from=reactui /u/c4-design-system/node_modules ./node_modules
COPY ../../apps/demo ./apps/demo

# Install demo dependencies - reuse node_modules from previous stages
RUN pnpm install --filter demo --no-frozen-lockfile

# Build with experimental features - fail if build fails
RUN NODE_OPTIONS="--max-old-space-size=4096" pnpm --filter demo run build


# ============================
# 7️⃣ Runner Stage (Production)
# ============================
FROM node:20-alpine AS runner

# ---- Proxy support (optional) ----
ARG HTTP_PROXY
ARG HTTPS_PROXY
ARG NO_PROXY
ENV http_proxy=$HTTP_PROXY
ENV https_proxy=$HTTPS_PROXY
ENV no_proxy=$NO_PROXY

WORKDIR /u/c4-design-system
ENV NODE_ENV=production

RUN npm install -g pnpm

# Copy only necessary build artifacts
COPY --from=demo-builder /u/c4-design-system/apps/demo ./apps/demo
COPY --from=reactui /u/c4-design-system/packages/reactui ./packages/reactui
COPY --from=shad-icons /u/c4-design-system/packages/shad-icons ./packages/shad-icons
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens
COPY --from=component-variants /u/c4-design-system/packages/component-variants ./packages/component-variants

# Install ONLY production deps for demo app
RUN pnpm install --filter demo --prod --no-frozen-lockfile

EXPOSE 3500

CMD ["pnpm", "--filter", "demo", "run", "start", "-p", "3500", "-H", "0.0.0.0"]