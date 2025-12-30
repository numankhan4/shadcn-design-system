# Bundle Analysis Quick Start Guide

## ✅ System Status: READY

All bundle analysis tools are installed and configured. You can now generate reports and enforce size budgets.

---

## 🚀 Quick Commands

### 1. Generate Bundle Size Report (Recommended)
```bash
pnpm bundle:report
```
**Output:** `bundle-reports/bundle-report-[timestamp].md`
- Analyzes all 63 components
- Shows sizes (raw + gzipped)
- Budget compliance check
- Tree-shaking analysis

### 2. Check Budget Compliance (CI Mode)
```bash
pnpm bundle:check
```
- Exits with code 1 if budgets exceeded
- Used in GitHub Actions workflow
- All 63 components currently passing ✅

### 3. Interactive Webpack Analyzer
```bash
pnpm analyze:bundle
```
- Opens browser with interactive treemap
- Visual exploration of bundle composition
- Shows dependencies and module sizes

### 4. Generate Webpack Reports
```bash
pnpm analyze:bundle:report
```
**Output:** 
- `bundle-stats/bundle-report.html` - Visual treemap
- `bundle-stats/bundle-summary.json` - Simplified stats
- `bundle-stats/bundle-stats.json` - Full stats (175MB)

### 5. Analyze Single Component
```bash
pnpm bundle:component Button
```
- Quick analysis of specific component
- Shows size, dependencies, tree-shaking score

### 6. JSON Format Report
```bash
pnpm bundle:report:json
```
- Machine-readable format
- Use for automated processing

### 7. Size-Limit Check
```bash
pnpm size
```
- Quick size verification
- Uses `.size-limit.json` configuration

---

## 📊 Current Status

**Components Analyzed:** 63
- UI: 54 components
- Extended: 8 components  
- Custom: 1 component

**Budget Compliance:** 100% (63/63 passing)

**Largest Components (gzipped):**
1. sidebar: 4.65 KB
2. sortable: 3.81 KB
3. ButtonAsyncEX: 3.89 KB
4. PaginationEX: 3 KB
5. chart: 2.78 KB

---

## 📁 Generated Files

### Keep in Git (Optional)
- ✅ `bundle-stats/bundle-report.html` - Visual treemap
- ✅ `bundle-stats/bundle-summary.json` - Simplified stats
- ✅ `bundle-reports/size-history.json` - Historical tracking

### Ignored (Auto-regenerated)
- ❌ `dist-analysis/` - Temporary webpack builds
- ❌ `bundle-stats/bundle-stats.json` - 175MB raw stats
- ❌ `bundle-reports/bundle-report-*.md` - Timestamped reports
- ❌ `bundle-reports/bundle-report-*.json` - Timestamped JSON

---

## 🔧 Configuration Files

### Update Budgets
Edit `.bundlebudgetrc.json`:
```json
{
  "components": {
    "YourComponent": {
      "raw": "15KB",
      "gzipped": "5KB",
      "description": "Your component description"
    }
  }
}
```

### Update Size Limits
Edit `.size-limit.json`:
```json
[
  {
    "name": "Your Component",
    "path": "dist/src/components/ui/YourComponent.js",
    "limit": "5 KB",
    "gzip": true
  }
]
```

---

## 🤖 CI/CD Integration

GitHub Actions workflow automatically runs on PRs:
- **File:** `.github/workflows/bundle-size.yml`
- **Triggers:** PRs to main/develop/DEV
- **Actions:**
  - Generates bundle report
  - Checks budgets (fails if exceeded)
  - Posts PR comment with results
  - Uploads artifacts

---

## 💡 Tips

### Reduce Bundle Size
1. Use named exports (better tree-shaking)
2. Avoid side effects
3. Lazy load large components
4. Check dependencies with webpack analyzer

### Monitor Size Growth
```bash
# View historical data
cat bundle-reports/size-history.json | grep -A5 '"name": "Button"'
```

### Debug Large Bundles
1. Run `pnpm analyze:bundle`
2. Open interactive treemap
3. Identify large dependencies
4. Consider alternatives or code splitting

---

## 🆘 Troubleshooting

### Command Not Found
```bash
# Install dependencies first
pnpm install
```

### Bundle Stats Too Large
The `bundle-stats.json` file (175MB) is normal but ignored in git.
Only the HTML report and summary JSON are committed.

### Budget Violations
1. Check which components failed: `pnpm bundle:check`
2. Review report in `bundle-reports/`
3. Either optimize the component or update `.bundlebudgetrc.json`

---

## 🆕 Adding New Components

### Automatic Detection (Zero Config!)

When a developer adds a new component, **the system automatically detects and analyzes it** - **NO manual configuration required!**

#### How It Works:
The system automatically scans these directories:
- `src/components/ui/*.tsx` - UI components
- `src/components/extended/*.tsx` - Extended components  
- `src/components/custom/*.tsx` - Custom components

**Auto-detection rules:**
✅ Includes all `*.tsx` and `*.ts` files  
❌ Excludes `*.stories.tsx` files  
❌ Excludes `*.test.tsx` files  

#### Developer Workflow:
```bash
# 1. Create new component (in any existing directory)
src/components/ui/NewComponent.tsx

# 2. Push to PR
git add src/components/ui/NewComponent.tsx
git commit -m "Add new component"
git push

# 3. ✅ DONE! System automatically:
# - Detects the new file
# - Analyzes its size
# - Checks against budget (default: 10KB raw / 3KB gzipped)
# - Includes in reports
# - Tracks in size history
```

**No configuration needed!** The component is automatically included in all reports.

#### Optional: Set Custom Budget
If the new component needs a larger budget, update `.bundlebudgetrc.json`:
```json
{
  "components": {
    "NewComponent": {
      "raw": "15KB",
      "gzipped": "5KB",
      "description": "Complex component justification"
    }
  }
}
```

#### Example Scenarios:

**Scenario 1: Small Component (Auto-passes)**
```bash
# Create Badge.tsx (719 B gzipped)
✅ Auto-detected
✅ Compared to default budget (3KB)
✅ Passes - Badge is within budget
✅ PR can merge
```

**Scenario 2: Large Component (Requires Action)**
```bash
# Create DataTable.tsx (12KB gzipped)
✅ Auto-detected
✅ Compared to default budget (3KB)
❌ Fails - Exceeds budget
❌ CI blocks PR merge

# Developer must either:
# Option 1: Optimize component
# Option 2: Update budget in .bundlebudgetrc.json
```

#### What Gets Analyzed:
| Location | Auto-Detected? | Notes |
|----------|---------------|-------|
| `src/components/ui/NewComponent.tsx` | ✅ YES | Zero config |
| `src/components/extended/NewEX.tsx` | ✅ YES | Zero config |
| `src/components/custom/NewCustom.tsx` | ✅ YES | Zero config |
| `src/components/ui/New.stories.tsx` | ❌ NO | Stories excluded |
| `src/components/ui/New.test.tsx` | ❌ NO | Tests excluded |

#### Test Detection:
```bash
# Add a test component
echo "export const Test = () => <div>Test</div>" > src/components/ui/Test.tsx

# Run analysis
pnpm bundle:report

# Output will show:
# ✓ Test (XXX B)  ← Automatically detected!
```

**The system is designed to be ZERO-FRICTION for developers!** 🚀

---

## 📚 Documentation

- **This File:** `BUNDLE_ANALYSIS_QUICKSTART.md`

---

**Last Updated:** November 10, 2025  
**System Version:** 1.0.0  
**Status:** Production Ready ✅
