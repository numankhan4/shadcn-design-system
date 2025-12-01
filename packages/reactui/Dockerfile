# ============================
# 1️⃣ Design Tokens Builder
# ============================
FROM node:20-alpine AS design-tokens

RUN npm install -g pnpm typescript
WORKDIR /app

# Copy monorepo root files (from /u/c4-design-system)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Copy design-tokens package
COPY packages/design-tokens ./packages/design-tokens

# Install and build design tokens
RUN pnpm install --filter @c4/design-tokens --no-frozen-lockfile
RUN pnpm --filter @c4/design-tokens run build

# ============================
# 2️⃣ Shad Icons Builder
# ============================
FROM node:20-alpine AS shad-icons

RUN npm install -g pnpm typescript
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY packages/shad-icons ./packages/shad-icons

RUN pnpm install --filter @c4/shad-icons --no-frozen-lockfile
RUN pnpm --filter @c4/shad-icons run generate:lucide-data
RUN pnpm --filter @c4/shad-icons run build

# ============================
# 3️⃣ ReactUI Builder
# ============================
FROM node:20-alpine AS reactui

RUN npm install -g pnpm typescript
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY packages/reactui ./packages/reactui
COPY --from=design-tokens /app/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /app/packages/shad-icons ./packages/shad-icons

RUN pnpm install --filter @c4/reactui --no-frozen-lockfile
RUN pnpm --filter @c4/reactui run build

# ============================
# 4️⃣ Runner Stage (Storybook)
# ============================
FROM node:20-alpine AS runner

RUN npm install -g pnpm
WORKDIR /app

COPY --from=reactui /app/packages ./packages
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Install devDependencies for Storybook
RUN pnpm install --filter @c4/reactui --include=dev
#--no-frozen-lockfile

EXPOSE 6006
CMD ["pnpm", "--filter", "@c4/reactui", "run", "storybook"]
