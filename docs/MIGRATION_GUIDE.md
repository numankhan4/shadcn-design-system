# Migration Guide - Theme System & Dependencies Update

## ⚠️ Required Actions After Pulling This Branch

### 1. Update Dependencies
```bash
# Delete node_modules and lock file
pnpm install
```

**Why?** We upgraded `prettier` from v2.8.8 to v3.6.2 and added `@storybook/addon-storysource`. The lockfile has significant changes.

### 2. Clear Storybook Cache
```bash
# Clear Storybook cache
pnpm --filter @c4/reactui run storybook --no-manager-cache

# Or manually delete cache
rm -rf packages/reactui/node_modules/.cache
```

**Why?** Major changes to Storybook configuration files (manager-head.html, preview-head.html, preview.ts) require cache clearing.

### 3. Rebuild the Project
```bash
pnpm run build
```

**Why?** Storybook build process has been updated with new scripts and configurations.

---

## 🐛 Troubleshooting Common Issues

### Issue 1: Build Fails with Exit Code 3221226505 (Windows)
**Symptoms:**
```
ERROR: command finished with error: command exited (-1073740791)
ELIFECYCLE  Command failed with exit code 3221226505
```

**Solution:**
This was a Node.js crash due to browser API access during SSR. It's already fixed in the current code, but if you still see it:
1. Clear all caches: `pnpm store prune`
2. Delete `node_modules`: `rm -rf node_modules packages/*/node_modules`
3. Reinstall: `pnpm install`
4. Rebuild: `pnpm run build`

### Issue 2: Storybook Won't Start or Shows White Screen
**Symptoms:**
- Storybook loads but shows blank page
- Console errors about "Cannot read property of undefined"
- Theme not applying

**Solution:**
```bash
# Clear Storybook cache
rm -rf packages/reactui/node_modules/.cache
rm -rf packages/reactui/storybook-static

# Restart Storybook
pnpm --filter @c4/reactui run storybook
```

### Issue 3: Dark Theme Not Applying on Docs Pages
**Symptoms:**
- Theme works on component pages but not on Introduction/Welcome pages
- Sidebar not changing theme

**Solution:**
1. Hard refresh browser: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. Clear browser cache for localhost:6006
3. If still not working, check browser console for errors related to `__STORYBOOK_ADDONS_CHANNEL__`

### Issue 4: TypeScript Errors After Pull
**Symptoms:**
```
error TS2307: Cannot find module '@storybook/addon-storysource'
```

**Solution:**
```bash
# Reinstall dependencies
pnpm install

# Clear TypeScript cache
rm -rf packages/reactui/node_modules/.cache

# Restart VS Code TypeScript server
# In VS Code: Ctrl+Shift+P > "TypeScript: Restart TS Server"
```

### Issue 5: Prettier Formatting Issues
**Symptoms:**
- Files formatting differently
- Git showing unexpected formatting changes
- Prettier errors in CI/CD

**Solution:**
```bash
# Update Prettier to v3
pnpm install

# Reformat affected files
pnpm prettier --write "packages/reactui/**/*.{ts,tsx,js,jsx,json,css}"
```

**Note:** Prettier v3 has slightly different formatting rules than v2. You may see formatting changes in:
- String quotes handling
- Trailing commas
- Arrow function parentheses

### Issue 6: Lock File Conflicts
**Symptoms:**
```
ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile"
```

**Solution:**
```bash
# Delete lock file and reinstall
rm pnpm-lock.yaml
pnpm install

# If you have local changes, stash them first
git stash
git pull
pnpm install
git stash pop
```

### Issue 7: Custom Source Code Not Showing
**Symptoms:**
- Stories show old auto-generated code
- "Show Code" button not working
- Source code missing imports

**Solution:**
This affects only 5 stories (Accordion, Alert, Avatar, Badges, Breadcrumb) so far. If you're working on other stories:
1. Check if your story has custom `parameters.docs.source.code`
2. Clear Storybook cache (see Issue 2)
3. Verify your story file matches the pattern in the updated stories

---

## 📝 What Changed?

### New Features
1. **Complete Dark Theme Support**
   - Dark theme now applies to entire Storybook UI (sidebar, toolbar, docs pages)
   - Supports 4 themes: light, dark, highContrast, highContrastDark
   - Theme persists across navigation

2. **Custom Source Code Blocks**
   - First 5 Basic component stories now show full implementation code
   - Hidden by default, shown on "Show Code" click
   - Includes proper imports for copy-paste

3. **Text Size Control**
   - New toolbar control for adjusting base font size (12px-20px)

### Configuration Changes
- `packages/reactui/.storybook/preview.ts` - Major updates to decorators and parameters
- `packages/reactui/.storybook/manager-head.html` - New file for manager UI theming
- `packages/reactui/.storybook/preview-head.html` - New file for preview iframe theming
- `packages/reactui/.storybook/mdx-styles.css` - Complete rewrite for better docs styling

### Dependency Changes
- ✅ Added: `@storybook/addon-storysource@8.6.14`
- ⬆️ Upgraded: `prettier@2.8.8` → `prettier@3.6.2`
- ⬆️ Added: `es-toolkit@1.41.0`

---

## 🧪 Testing Your Environment

Run these commands to verify everything works:

```bash
# 1. Build succeeds
pnpm run build
# ✅ Should complete without errors

# 2. Storybook starts
pnpm --filter @c4/reactui run storybook
# ✅ Should open on http://localhost:6006

# 3. Theme switching works
# ✅ Open Storybook → Click theme toolbar → Switch to Dark
# ✅ Navigate to "Introduction/Welcome" → Theme should apply
# ✅ Navigate to "Components/Basic/Button" → Theme should remain

# 4. Source code shows correctly
# ✅ Open "Components/Basic/Accordion" → Click "Show Code"
# ✅ Should show full implementation with imports
```

---

## 💡 Tips for Reviewers

If you're reviewing this PR:
1. Check out the branch in a **clean directory** or **fresh clone** to avoid cache issues
2. Run `pnpm install` and `pnpm run build` before starting Storybook
3. Test theme switching on both component pages and docs pages
4. Verify the 5 updated stories (Accordion, Alert, Avatar, Badges, Breadcrumb) show custom code

---

## 📞 Need Help?

If you encounter issues not covered here:
1. Check Storybook console for errors (F12 → Console)
2. Try the nuclear option: 
   ```bash
   rm -rf node_modules packages/*/node_modules pnpm-lock.yaml
   pnpm install
   pnpm run build
   ```
3. Contact the team or create an issue with:
   - Your Node.js version (`node -v`)
   - Your pnpm version (`pnpm -v`)
   - Full error message
   - Operating system
