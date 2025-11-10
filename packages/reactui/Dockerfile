# ============================
# 1️⃣ Design Tokens Builder
# ============================
FROM node:20-alpine AS design-tokens

RUN npm install -g pnpm typescript
WORKDIR /u/c4-design-system

# Copy monorepo root files
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Copy design-tokens package
COPY ./packages/design-tokens ./packages/design-tokens

# Install and build design tokens
RUN pnpm install --filter @c4/design-tokens --no-frozen-lockfile
RUN pnpm --filter @c4/design-tokens run build


# ============================
# 2️⃣ Shad Icons Builder
# ============================
FROM node:20-alpine AS shad-icons

RUN npm install -g pnpm typescript
WORKDIR /u/c4-design-system

# Copy monorepo root configs
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Copy built design-tokens from previous stage
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens

# Copy shad-icons source
COPY ./packages/shad-icons ./packages/shad-icons

# Install and build icons
RUN pnpm install --filter @c4/shad-icons --no-frozen-lockfile
RUN pnpm --filter @c4/shad-icons run generate:lucide-data
RUN pnpm --filter @c4/shad-icons run build


# ============================
# 3️⃣ ReactUI Builder
# ============================
FROM node:20-alpine AS reactui

RUN npm install -g pnpm typescript
WORKDIR /u/c4-design-system

# Copy monorepo root configs
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Copy ReactUI source
COPY ./packages/reactui ./packages/reactui

# Copy prebuilt dependencies
COPY --from=design-tokens /u/c4-design-system/packages/design-tokens ./packages/design-tokens
COPY --from=shad-icons /u/c4-design-system/packages/shad-icons ./packages/shad-icons

# Install and build ReactUI (includes Storybook + PostCSS)
RUN pnpm install --filter @c4/reactui --no-frozen-lockfile
RUN pnpm --filter @c4/reactui run build


# ============================
# 4️⃣ Runner Stage (Storybook)
# ============================
FROM node:20-alpine AS runner

RUN npm install -g pnpm
WORKDIR /u/c4-design-system

# Copy built workspace packages
COPY --from=reactui /u/c4-design-system/packages ./packages
COPY ../../package.json ../../pnpm-lock.yaml ../../pnpm-workspace.yaml ../../turbo.json ./

# Install with devDependencies (needed for Storybook & Vite)
RUN pnpm install --filter @c4/reactui --no-frozen-lockfile

# Expose Storybook port
EXPOSE 6006

# ✅ Run Storybook server persistently
CMD ["pnpm", "--filter", "@c4/reactui", "run", "storybook"]

