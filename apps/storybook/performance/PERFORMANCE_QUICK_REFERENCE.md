# Storybook Performance - Quick Reference

## 🚀 Quick Commands

### Performance Measurement
```bash
# Measure build time and bundle size
pnpm --filter @c4/storybook run perf:build

# Build with bundle visualization
pnpm --filter @c4/storybook run build:analyze

# Measure Docker build performance
cd apps/storybook && pnpm run perf:docker
```

### View Results
```bash
# Open bundle analyzer (after build:analyze)
start apps\storybook\bundle-analysis\stats.html

# View performance metrics
cat apps\storybook\performance-metrics.json

# View Docker metrics
cat apps\storybook\docker-performance-metrics.json
```

## 📊 Current Status

### Baseline Metrics
- **Build Time:** 84.7s
- **Bundle Size:** 29.88 MB
- **Main Vendor:** 15.74 MB
- **Docker Memory:** 4GB (reduced from 6GB)

### Optimizations Applied
✅ Addon optimization (storysource disabled in dev)  
✅ Vite build config with manual chunking  
✅ Bundle analyzer integrated  
✅ Docker memory reduced 33%  
✅ Performance monitoring scripts  
✅ Vendor chunking (5 separate chunks)

## 🎯 What's in the 15.74 MB Vendor Chunk?

**Open the bundle analyzer to see:**
```bash
pnpm --filter @c4/storybook run build:analyze
start apps\storybook\bundle-analysis\stats.html
```

Look for:
- Large libraries (> 500 KB)
- Duplicate dependencies
- Unused code
- Optimization opportunities

## 📝 Key Files Modified

**Configuration:**
- `.storybook/main.ts` - Addon + chunking config
- `.storybook/vite.config.ts` - NEW Vite optimizations  
- `Dockerfile` - Memory + caching optimizations
- `package.json` - New perf scripts

**Documentation:**
- `IMPLEMENTATION_SUMMARY.md` - Full implementation details
- `PERFORMANCE_OPTIMIZATION.md` - Optimization guide
- `PERFORMANCE_ANALYSIS.md` - Analysis report

## 🔍 Next Steps

1. **Analyze Bundle** → Open bundle analyzer, identify large deps
2. **Further Chunking** → Split the 15.74 MB vendor chunk
3. **Production Build** → Deploy static build instead of dev server on MCP
4. **Monitor** → Track improvements with perf scripts

## ⚡ Expected Improvements

| After Full Implementation | Target |
|---------------------------|--------|
| Build Time | 60-70s (25-30% faster) |
| Bundle Size | 15-20 MB (30-50% smaller) |
| Initial Load | 1-2s (60-75% faster) |
| Docker Memory | ✅ 4GB (33% reduction - done) |

## 📚 Documentation

- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - What was done
- [PERFORMANCE_OPTIMIZATION.md](PERFORMANCE_OPTIMIZATION.md) - How to optimize
- [PERFORMANCE_ANALYSIS.md](PERFORMANCE_ANALYSIS.md) - Detailed analysis
