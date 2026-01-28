# ============================
# 4️⃣ Storybook Builder & Server
# ============================
FROM node:20-alpine AS builder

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

# Build static Storybook
RUN pnpm run build

# ============================
# Production Stage with Apache
# ============================
FROM httpd:2.4-alpine

# Copy built Storybook files
COPY --from=builder /app/apps/storybook/storybook-static /usr/local/apache2/htdocs/

# Update Apache to listen on port 6006, set custom 404, and add CSP header
RUN sed -i 's/Listen 80/Listen 6006/' /usr/local/apache2/conf/httpd.conf && \
    echo 'ErrorDocument 404 /404.html' >> /usr/local/apache2/conf/httpd.conf && \
    sed -i 's/#LoadModule headers_module/LoadModule headers_module/' /usr/local/apache2/conf/httpd.conf && \
    echo 'Header set Content-Security-Policy "default-src '\''self'\''; script-src '\''self'\'' '\''unsafe-inline'\'' '\''unsafe-eval'\'' https://cdn.jsdelivr.net/npm/react@18.2.0/dist/react.min.js https:; style-src '\''self'\'' '\''unsafe-inline'\'' https:; font-src '\''self'\'' data: https:; img-src '\''self'\'' data: blob: https:; connect-src '\''self'\'' ws: wss: https:; frame-src '\''self'\''; frame-ancestors '\''self'\''; object-src '\''none'\''; base-uri '\''self'\'';"' >> /usr/local/apache2/conf/httpd.conf

EXPOSE 6006

CMD ["httpd-foreground"]