# 1️⃣ Base image with Node + PNPM
FROM node:20-alpine AS base

# Install pnpm globally
RUN npm install -g pnpm

# Set working directory
WORKDIR /app

# Copy lockfiles and manifests first (for better caching)
COPY package.json pnpm-lock.yaml turbo.json ./

# Copy all source code
COPY . .

# 2️⃣ Install dependencies
# NOTE: Using --no-frozen-lockfile to avoid lock mismatch errors
RUN pnpm install --no-frozen-lockfile

# 3️⃣ Build the entire monorepo
RUN pnpm build

# 4️⃣ Expose your app’s port (adjust if needed)
EXPOSE 3000

# 5️⃣ Default command (starts demo app)
CMD ["pnpm", "start"]
