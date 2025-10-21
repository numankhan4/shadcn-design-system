# 🐳 Docker Local Testing Guide

## 📋 Prerequisites

```powershell
# Docker Desktop install hona chahiye
docker --version
docker-compose --version

# Minimum requirements:
# - Docker Desktop 4.0+
# - 4GB RAM allocated to Docker
# - 20GB disk space
```

---

## 🚀 Quick Start Commands

### 1️⃣ **Sab Services Ek Saath Run Karein (Recommended)**

```powershell
# All dev services (Demo + Storybook + Icon Explorer + Tokens Watch)
docker-compose up all-dev

# Ya background mein run karein
docker-compose up -d all-dev

# Logs dekhne ke liye
docker-compose logs -f all-dev
```

**Access URLs:**
- 🖥️ Demo App: http://localhost:3000
- 📚 Storybook: http://localhost:6006
- 🎨 Icon Explorer: http://localhost:5500

---

### 2️⃣ **Individual Services Run Karein**

```powershell
# Sirf Demo App (design-tokens, icons, reactui dependencies automatic start honge)
docker-compose up demo

# Sirf Storybook (design-tokens, icons dependencies automatic start honge)
docker-compose up storybook

# Sirf Icon Explorer
docker-compose up icon-explorer

# Design Tokens watch mode
docker-compose up design-tokens

# Multiple services ek saath
docker-compose up demo storybook icon-explorer
```

---

### 3️⃣ **Production Build Test Karein**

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

# Sab production services ek saath
docker-compose up demo-prod storybook-prod tokens-prod icons-prod
```

---

## 🔨 Build Commands

### **Image Build Karna**

```powershell
# Specific stage build karein
docker build --target development -t c4-dsm:dev .
docker build --target demo-production -t c4-dsm:demo-prod .
docker build --target storybook-production -t c4-dsm:storybook .
docker build --target tokens-production -t c4-dsm:tokens .
docker build --target icons-production -t c4-dsm:icons .

# Compose ke saath build (sab services)
docker-compose build

# Specific service build
docker-compose build demo
docker-compose build storybook
docker-compose build tokens-prod
docker-compose build icons-prod

# Fresh build without cache
docker-compose build --no-cache

# Parallel build (faster)
docker-compose build --parallel
```

### **Built Image Ko Run Karein**

```powershell
# Development image run karein
docker run -p 3000:3000 -p 6006:6006 -p 5500:5500 c4-dsm:dev

# Demo production run karein
docker run -p 3000:3000 c4-dsm:demo-prod

# Storybook production run karein
docker run -p 8080:80 c4-dsm:storybook

# Tokens production run karein
docker run -p 3100:3000 c4-dsm:tokens

# Icons production run karein
docker run -p 5500:5500 c4-dsm:icons
```

---

## 🔍 Testing & Debugging

### **Container Status Check Karein**

```powershell
# Running containers dekhein
docker ps

# Sab containers (stopped bhi)
docker ps -a

# Container health check
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# Logs dekhein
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

### **Container Ke Andar Jaayein**

```powershell
# Shell access
docker-compose exec demo sh
docker-compose exec storybook sh
docker-compose exec design-tokens sh

# Commands run karein
docker-compose exec demo pnpm run build
docker-compose exec demo ls -la
docker-compose exec demo pwd

# File contents check karein
docker-compose exec demo cat package.json
docker-compose exec design-tokens ls -la dist/
```

### **Health Checks Verify Karein**

```powershell
# Container health status
docker inspect c4-dsm-demo --format='{{.State.Health.Status}}'
docker inspect c4-dsm-storybook --format='{{.State.Health.Status}}'

# Detailed health info
docker inspect c4-dsm-demo | findstr -i health
```

### **Files Aur Volumes**

```powershell
# Volumes list karein
docker volume ls

# Volume inspect karein
docker volume inspect dsm_node_modules
docker volume inspect dsm_demo_node_modules
docker volume inspect dsm_reactui_node_modules

# Volume delete karein (careful!)
docker volume rm dsm_node_modules

# All volumes delete (containers down hone chahiye)
docker volume prune
```

---

## 🧹 Cleanup Commands

```powershell
# Containers stop karein
docker-compose down

# Containers + Volumes delete karein
docker-compose down -v

# Sab kuch clean karein (images bhi)
docker-compose down --rmi all -v

# Unused images/containers clean karein
docker system prune -a
```

---

## 🛠️ Common Workflows

### **Workflow 1: Fresh Development Start**

```powershell
# 1. Dependencies install aur build karein
docker-compose build all-dev

# 2. Services run karein
docker-compose up all-dev

# 3. Browser mein open karein
# http://localhost:3000 - Demo
# http://localhost:6006 - Storybook
# http://localhost:5500 - Icon Explorer

# 4. Logs monitor karein (new terminal)
docker-compose logs -f all-dev
```

### **Workflow 2: Production Test**

```powershell
# 1. Production images build karein
docker-compose build demo-prod storybook-prod tokens-prod icons-prod

# 2. Run karein
docker-compose up demo-prod storybook-prod tokens-prod icons-prod

# 3. Test karein
# http://localhost:3001 - Demo
# http://localhost:8080 - Storybook
# http://localhost:3100 - Tokens
# http://localhost:5501 - Icons
```

### **Workflow 3: Single Package Test**

```powershell
# Design tokens build aur watch karein
docker-compose up design-tokens

# Logs monitor karein
docker-compose logs -f design-tokens

# Build output verify karein
docker-compose exec design-tokens ls -la dist/

# Changes test karein
docker-compose exec design-tokens pnpm run build
```

### **Workflow 4: Dependency Chain Test**

```powershell
# Build order: tokens → icons → reactui → demo
# Tokens first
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

### **Workflow 5: Troubleshooting Build Issues**

```powershell
# 1. Stop all containers
docker-compose down

# 2. Clean volumes
docker-compose down -v

# 3. Rebuild from scratch without cache
docker-compose build --no-cache

# 4. Check for errors
docker-compose up

# 5. If still issues, check individual package builds
docker-compose exec all-dev sh
cd packages/design-tokens
pnpm run build
cd ../icons
pnpm run build
cd ../reactui
pnpm run build
```

---

## 🐛 Troubleshooting

### **Issue: Ports already in use**

```powershell
# Port usage check karein
netstat -ano | findstr :3000
netstat -ano | findstr :6006
netstat -ano | findstr :5500

# Process kill karein (admin required)
# Get PID from netstat output
taskkill /PID <PID> /F

# Docker compose mein port change karein (docker-compose.yml)
ports:
  - "3001:3000"  # Host:Container
```

### **Issue: Build failures**

```powershell
# Check build logs
docker-compose build demo 2>&1 | Tee-Object -FilePath build-log.txt

# Cache clear karke rebuild karein
docker-compose build --no-cache

# Volumes delete karke fresh start
docker-compose down -v
docker-compose up --build

# Check disk space
docker system df

# Prune unused data
docker system prune -f
```

### **Issue: File changes reflect nahi ho rahe**

```powershell
# Windows file watching fix (already configured)
# Verify environment variables in docker-compose.yml:
# - CHOKIDAR_USEPOLLING=true
# - WATCHPACK_POLLING=true

# Container restart karein
docker-compose restart demo

# Ya volumes ko recreate karein
docker-compose down -v
docker-compose up
```

### **Issue: Dependencies not found**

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

### **Issue: Health checks failing**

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

### **Issue: Out of disk space**

```powershell
# Check Docker disk usage
docker system df
docker system df -v

# Unused resources clean karein
docker system prune -a --volumes

# Specific cleanup
docker image prune -a
docker volume prune
docker container prune

# BuildKit cache clear
docker builder prune -a
```

### **Issue: Slow builds**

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

### **Issue: Container keeps restarting**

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

---

## 📊 Environment-Specific Testing

### **Development Environment**

```powershell
# docker-compose.dev.yml use karein
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

# Individual services
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up c4-demo-dev
```

**Access URLs:**
- C4 Demo: http://localhost:3000
- C4 Tokens: http://localhost:3100
- C4 Icons: http://localhost:3200
- C4 React UI: http://localhost:3300

### **QA/Staging/Production**

```powershell
# QA
docker-compose -f docker-compose.yml -f docker-compose.qa.yml up

# Staging
docker-compose -f docker-compose.yml -f docker-compose.staging.yml up

# Production
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up
```

---

## 🎯 Best Practices

### **1. Development Mein**
- ✅ `all-dev` service use karein for complete environment
- ✅ Volumes mounted hain, so code changes auto-reflect honge
- ✅ Hot reload enabled hai (with polling for Windows)
- ✅ Dependencies automatically rebuild honge when needed
- ✅ Health checks monitor kar rahe hain service health
- ✅ Separate volumes for each package's node_modules (faster builds)

### **2. Testing Mein**
- ✅ Production builds test karein before deployment
- ✅ Different environments test karein (`dev`, `qa`, `staging`)
- ✅ Port conflicts check karein
- ✅ Health checks verify karein
- ✅ Dependency chain test karein (tokens → icons → reactui → demo)

### **3. Performance Mein**
- ✅ `node_modules` volumes use kar rahe hain (faster builds)
- ✅ Multi-stage builds se image size optimize hai
- ✅ BuildKit enabled hai for better caching
- ✅ `.dockerignore` properly configured hai
- ✅ Parallel builds support hai
- ✅ Nginx caching and gzip enabled hai for production

### **4. Security Mein**
- ✅ Alpine Linux base images use kar rahe hain (minimal attack surface)
- ✅ Production images mein only production dependencies
- ✅ Health checks enabled hain
- ✅ Non-root user se run hota hai (where applicable)
- ✅ Secrets via environment variables

### **5. Debugging Mein**
- ✅ Detailed logs with `docker-compose logs -f`
- ✅ Shell access via `docker-compose exec`
- ✅ Health check status monitoring
- ✅ Volume inspection capabilities
- ✅ Build logs for troubleshooting

---

## 📝 Quick Reference

| Command | Purpose |
|---------|---------|
| `docker-compose up` | Sab services start karein |
| `docker-compose up -d` | Background mein run karein |
| `docker-compose up all-dev` | All dev services (recommended) |
| `docker-compose down` | Stop karein |
| `docker-compose down -v` | Stop + volumes delete |
| `docker-compose build` | Images rebuild karein |
| `docker-compose build --no-cache` | Fresh rebuild |
| `docker-compose build --parallel` | Parallel build (faster) |
| `docker-compose logs -f [service]` | Logs dekhein |
| `docker-compose exec [service] sh` | Container mein enter karein |
| `docker-compose ps` | Running services dekhein |
| `docker-compose restart [service]` | Service restart karein |
| `docker ps` | Running containers |
| `docker images` | Available images |
| `docker volume ls` | Volumes list |
| `docker system prune -a` | Full cleanup |

### **Service Names**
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

## 🔗 Related Documentation

- [CI/CD Pipeline](CICD_PIPELINE.md)
- [Main README](README.md)
- [Environment Config](ENVIRONMENT_CONFIG.md)

---

**Happy Dockerizing! 🐳✨**
