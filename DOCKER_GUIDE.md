# Docker Local Development Guide

## Prerequisites

Ensure you have Docker Desktop installed and running:

```powershell
# Verify Docker installation
docker --version
docker-compose --version

# Minimum requirements:
# - Docker Desktop 4.0+
# - 4GB RAM allocated to Docker
# - 20GB disk space available
```

---

## Quick Start Commands

### Run All Services Together (Recommended)

```powershell
# Start all development services (Demo + Storybook + Icon Explorer + Tokens Watch)
docker-compose up all-dev

# Run in background (detached mode)
docker-compose up -d all-dev

# View logs
docker-compose logs -f all-dev
```

**Access URLs:**
- Demo App: http://localhost:3000
- Storybook: http://localhost:6006
- Icon Explorer: http://localhost:5500

---

### Run Individual Services

```powershell
# Demo App only (design-tokens, icons, reactui dependencies start automatically)
docker-compose up demo

# Storybook only (design-tokens, icons dependencies start automatically)
docker-compose up storybook

# Icon Explorer only
docker-compose up icon-explorer

# Design Tokens watch mode
docker-compose up design-tokens

# Multiple services together
docker-compose up demo storybook icon-explorer
```

---

### Test Production Builds

```powershell
# Demo production build
docker-compose up demo-prod
# Access: http://localhost:3001

# Storybook production build
docker-compose up storybook-prod
# Access: http://localhost:8080

# Tokens production build
docker-compose up tokens-prod
# Access: http://localhost:3100

# Icons production build
docker-compose up icons-prod
# Access: http://localhost:5501

# All production services together
docker-compose up demo-prod storybook-prod tokens-prod icons-prod
```

---

## Build Commands

### Building Images

```powershell
# Build specific stage
docker build --target development -t c4-dsm:dev .
docker build --target demo-production -t c4-dsm:demo-prod .
docker build --target storybook-production -t c4-dsm:storybook .
docker build --target tokens-production -t c4-dsm:tokens .
docker build --target icons-production -t c4-dsm:icons .

# Build all services using compose
docker-compose build

# Build specific service
docker-compose build demo
docker-compose build storybook
docker-compose build tokens-prod
docker-compose build icons-prod

# Fresh build without cache
docker-compose build --no-cache

# Parallel build (faster)
docker-compose build --parallel
```

### Running Built Images

```powershell
# Run development image
docker run -p 3000:3000 -p 6006:6006 -p 5500:5500 c4-dsm:dev

# Run demo production
docker run -p 3000:3000 c4-dsm:demo-prod

# Run storybook production
docker run -p 8080:80 c4-dsm:storybook

# Run tokens production
docker run -p 3100:3000 c4-dsm:tokens

# Run icons production
docker run -p 5500:5500 c4-dsm:icons
```

---

## Testing and Debugging

### Check Container Status

```powershell
# View running containers
docker ps

# View all containers (including stopped)
docker ps -a

# Container health check
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# View logs
docker-compose logs -f [service-name]
docker logs c4-dsm-demo
docker logs c4-dsm-storybook
docker logs c4-dsm-tokens
docker logs c4-dsm-icons

# Last 100 lines
docker-compose logs --tail=100 demo

# Follow specific service logs
docker-compose logs -f demo storybook
```

### Access Container Shell

```powershell
# Shell access
docker-compose exec demo sh
docker-compose exec storybook sh
docker-compose exec design-tokens sh

# Run commands inside container
docker-compose exec demo pnpm run build
docker-compose exec demo ls -la
docker-compose exec demo pwd

# Check file contents
docker-compose exec demo cat package.json
docker-compose exec design-tokens ls -la dist/
```

### Verify Health Checks

```powershell
# Container health status
docker inspect c4-dsm-demo --format='{{.State.Health.Status}}'
docker inspect c4-dsm-storybook --format='{{.State.Health.Status}}'

# Detailed health info
docker inspect c4-dsm-demo | findstr -i health
```

### Files and Volumes

```powershell
# List volumes
docker volume ls

# Inspect volume
docker volume inspect dsm_node_modules
docker volume inspect dsm_demo_node_modules
docker volume inspect dsm_reactui_node_modules

# Delete volume (careful!)
docker volume rm dsm_node_modules

# Delete all volumes (containers must be stopped)
docker volume prune
```

---

## Cleanup Commands

```powershell
# Stop containers
docker-compose down

# Stop containers and delete volumes
docker-compose down -v

# Clean everything (including images)
docker-compose down --rmi all -v

# Clean unused images/containers
docker system prune -a
```

---

## Common Workflows

### Workflow 1: Fresh Development Start

```powershell
# 1. Install dependencies and build
docker-compose build all-dev

# 2. Start services
docker-compose up all-dev

# 3. Open in browser
# http://localhost:3000 - Demo
# http://localhost:6006 - Storybook
# http://localhost:5500 - Icon Explorer

# 4. Monitor logs (new terminal)
docker-compose logs -f all-dev
```

### Workflow 2: Production Testing

```powershell
# 1. Build production images
docker-compose build demo-prod storybook-prod tokens-prod icons-prod

# 2. Start services
docker-compose up demo-prod storybook-prod tokens-prod icons-prod

# 3. Test in browser
# http://localhost:3001 - Demo
# http://localhost:8080 - Storybook
# http://localhost:3100 - Tokens
# http://localhost:5501 - Icons
```

### Workflow 3: Single Package Testing

```powershell
# Build and watch design tokens
docker-compose up design-tokens

# Monitor logs
docker-compose logs -f design-tokens

# Verify build output
docker-compose exec design-tokens ls -la dist/

# Test changes
docker-compose exec design-tokens pnpm run build
```

### Workflow 4: Dependency Chain Testing

```powershell
# Build order: tokens → icons → reactui → demo
# Start tokens first
docker-compose build design-tokens
docker-compose up -d design-tokens

# Wait for tokens build, then icons
docker-compose build --build-arg BUILDKIT_INLINE_CACHE=1 icon-explorer
docker-compose up -d icon-explorer

# Then reactui
docker-compose build reactui-dev
docker-compose up -d reactui-dev

# Finally demo
docker-compose build demo
docker-compose up demo
```

### Workflow 5: Troubleshooting Build Issues

```powershell
# 1. Stop all containers
docker-compose down

# 2. Clean volumes
docker-compose down -v

# 3. Rebuild from scratch without cache
docker-compose build --no-cache

# 4. Check for errors
docker-compose up

# 5. If issues persist, check individual package builds
docker-compose exec all-dev sh
cd packages/design-tokens
pnpm run build
cd ../icons
pnpm run build
cd ../reactui
pnpm run build
```

---

## Troubleshooting

### Issue: Ports Already in Use

```powershell
# Check port usage
netstat -ano | findstr :3000
netstat -ano | findstr :6006
netstat -ano | findstr :5500

# Kill process (requires admin)
# Get PID from netstat output
taskkill /PID <PID> /F

# Change port in docker-compose.yml
ports:
  - "3001:3000"  # Host:Container
```

### Issue: Build Failures

```powershell
# Check build logs
docker-compose build demo 2>&1 | Tee-Object -FilePath build-log.txt

# Rebuild without cache
docker-compose build --no-cache

# Delete volumes and fresh start
docker-compose down -v
docker-compose up --build

# Check disk space
docker system df

# Prune unused data
docker system prune -f
```

### Issue: File Changes Not Reflecting

```powershell
# Windows file watching fix (already configured)
# Verify environment variables in docker-compose.yml:
# - CHOKIDAR_USEPOLLING=true
# - WATCHPACK_POLLING=true

# Restart container
docker-compose restart demo

# Or recreate volumes
docker-compose down -v
docker-compose up
```

### Issue: Dependencies Not Found

```powershell
# Verify node_modules volumes
docker volume ls | findstr dsm

# Rebuild dependencies
docker-compose down
docker-compose build --no-cache all-dev
docker-compose up all-dev

# Check inside container
docker-compose exec demo sh
ls -la node_modules
ls -la packages/design-tokens/dist
ls -la packages/icons/dist
ls -la packages/reactui/dist
```

### Issue: Health Checks Failing

```powershell
# Check health status
docker ps --format "table {{.Names}}\t{{.Status}}"

# Inspect specific container
docker inspect c4-dsm-demo | findstr -i health

# Check logs for errors
docker-compose logs demo

# Manually test endpoints
curl http://localhost:3000
curl http://localhost:6006
curl http://localhost:5500
```

### Issue: Out of Disk Space

```powershell
# Check Docker disk usage
docker system df
docker system df -v

# Clean unused resources
docker system prune -a --volumes

# Specific cleanup
docker image prune -a
docker volume prune
docker container prune

# Clear BuildKit cache
docker builder prune -a
```

### Issue: Slow Builds

```powershell
# Enable BuildKit (should be default)
$env:DOCKER_BUILDKIT=1
$env:COMPOSE_DOCKER_CLI_BUILD=1

# Use parallel builds
docker-compose build --parallel

# Check .dockerignore file
cat .dockerignore

# Use build cache from previous builds
docker-compose build --build-arg BUILDKIT_INLINE_CACHE=1
```

### Issue: Container Keeps Restarting

```powershell
# Check logs for crash reason
docker-compose logs --tail=50 demo

# Inspect exit code
docker inspect c4-dsm-demo --format='{{.State.ExitCode}}'

# Run without restart policy for debugging
docker-compose up --no-recreate demo

# Check resource limits
docker stats c4-dsm-demo
```

### Issue: Storybook Crashes on Startup

```powershell
# Fixed in latest version with --no-open --ci flags
# If issue persists, check logs
docker-compose logs storybook

# Verify package.json has correct flags
docker-compose exec storybook cat packages/reactui/package.json | findstr storybook

# Expected: "storybook": "storybook dev -p 6006 --no-open --ci"
```

### Issue: Icon Explorer Wrong Port

```powershell
# Fixed in latest version (port 5500)
# Verify configuration
docker-compose exec icon-explorer cat packages/icons/package.json | findstr serve

# Expected: "serve": "npx http-server -p 5500 -o /icon-explorer.html"

# Check if port is available
netstat -ano | findstr :5500
```

---

## Environment-Specific Testing

### Development Environment

```powershell
# Use docker-compose.dev.yml
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

# Individual services
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up c4-demo-dev
```

**Access URLs:**
- C4 Demo: http://localhost:3000
- C4 Tokens: http://localhost:3100
- C4 Icons: http://localhost:3200
- C4 React UI: http://localhost:3300

### QA/Staging/Production

```powershell
# QA
docker-compose -f docker-compose.yml -f docker-compose.qa.yml up

# Staging
docker-compose -f docker-compose.yml -f docker-compose.staging.yml up

# Production
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up
```

---

## Best Practices

### For Development
- Use `all-dev` service for complete development environment
- Volumes are mounted, so code changes auto-reflect with hot reload
- Hot reload enabled with polling for Windows compatibility
- Dependencies automatically rebuild when needed
- Health checks monitor service health continuously
- Separate volumes for each package's node_modules (faster builds)

### For Testing
- Test production builds before deployment
- Test different environments (`dev`, `qa`, `staging`)
- Check for port conflicts before starting services
- Verify health checks are passing
- Test dependency chain (tokens → icons → reactui → demo)

### For Performance
- Use `node_modules` volumes for faster builds
- Multi-stage builds optimize image size
- BuildKit enabled for better caching
- `.dockerignore` properly configured
- Parallel builds supported
- Nginx caching and gzip enabled for production

### For Security
- Alpine Linux base images (minimal attack surface)
- Production images contain only production dependencies
- Health checks enabled for all services
- Run as non-root user where applicable
- Manage secrets via environment variables

### For Debugging
- Use detailed logs with `docker-compose logs -f`
- Shell access via `docker-compose exec`
- Monitor health check status
- Inspect volumes when needed
- Review build logs for troubleshooting

---

## Quick Reference

| Command | Purpose |
|---------|---------|
| `docker-compose up` | Start all services |
| `docker-compose up -d` | Run in background |
| `docker-compose up all-dev` | All dev services (recommended) |
| `docker-compose down` | Stop services |
| `docker-compose down -v` | Stop and delete volumes |
| `docker-compose build` | Rebuild images |
| `docker-compose build --no-cache` | Fresh rebuild |
| `docker-compose build --parallel` | Parallel build (faster) |
| `docker-compose logs -f [service]` | View logs |
| `docker-compose exec [service] sh` | Enter container |
| `docker-compose ps` | View running services |
| `docker-compose restart [service]` | Restart service |
| `docker ps` | Running containers |
| `docker images` | Available images |
| `docker volume ls` | List volumes |
| `docker system prune -a` | Full cleanup |

### Service Names
- `all-dev` - All development services
- `demo` - Demo app (dev)
- `storybook` - Storybook (dev)
- `icon-explorer` - Icon explorer
- `design-tokens` - Design tokens watch
- `reactui-dev` - ReactUI dev build
- `demo-prod` - Demo production
- `storybook-prod` - Storybook production
- `tokens-prod` - Tokens production
- `icons-prod` - Icons production

---

## Related Documentation

- [CI/CD Pipeline](CICD_PIPELINE.md)
- [Main README](README.md)
- [Environment Config](ENVIRONMENT_CONFIG.md)
- [Docker Improvements](DOCKER_IMPROVEMENTS.md)

---

**Happy Dockerizing!**
