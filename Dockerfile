# 1️⃣ Base image with Node + PNPM
FROM node:20-alpine AS base
RUN npm install -g pnpm
WORKDIR /app

# Copy manifests (better cache)
COPY package.json pnpm-lock.yaml turbo.json pnpm-workspace.yaml ./

# Copy all source code
COPY . .

# 2️⃣ Install deps and build everything (cached)
RUN pnpm install --no-frozen-lockfile
RUN pnpm build

# -------------------------------------------------------------
# 3️⃣ Create separate images from the same built context
# -------------------------------------------------------------

######## DESIGN-TOKENS ########
FROM base AS design-tokens
WORKDIR /app/dsm/packages/design-tokens
# Default command: rebuild or inspect tokens
CMD ["pnpm", "build", "--filter", "@c4/design-tokens"]

######## REACTUI ########
FROM base AS reactui
WORKDIR /app/dsm/packages/reactui
CMD ["pnpm", "build", "--filter", "@c4/reactui"]

######## SHAD-ICONS ########
FROM base AS shad-icons
WORKDIR /app/dsm/packages/shad-icons
CMD ["pnpm", "build", "--filter", "@c4/shad-icons"]

######## DEMO APP ########
FROM base AS demo
WORKDIR /app/dsm/apps/demo
EXPOSE 3000
CMD ["pnpm", "start", "--filter", "@c4/demo"]
