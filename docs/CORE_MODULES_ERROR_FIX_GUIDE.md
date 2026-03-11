# Core Modules Error Fix Guide

**Purpose**: Step-by-step guide to resolve TypeScript compilation errors in @quiet-space core modules  
**Target**: Development Team  
**Estimated Total Time**: 8-12 hours  

---

## 🚀 Quick Start Commands

### Build All Core Modules (Dependency Order)
```bash
# From project root
bun run build:core-dependencies
```

### Individual Module Builds
```bash
# Phase 1: Base dependencies
cd packages/@quiet-space/core-error && bun run build
cd packages/@quiet-space/core-contracts && bun run build
cd packages/@quiet-space/core-dependency-injection && bun run build

# Phase 2: Service modules
cd packages/@quiet-space/core-caching && bun run build
cd packages/@quiet-space/core-logging && bun run build
cd packages/@quiet-space/core-network && bun run build
cd packages/@quiet-space/core-websocket && bun run build

# Phase 3: Complex modules
cd packages/@quiet-space/core-theming && bun run build
cd packages/@quiet-space/core-data-service && bun run build
cd packages/@quiet-space/core-authentication && bun run build
cd packages/@quiet-space/core-lazy-loading && bun run build
```

---

## 📋 Phase-by-Phase Fix Instructions

### 🔥 Phase 1: Build System Repair (2-4 hours)

#### Step 1.1: Build Base Dependencies
```bash
# Build core-error first (no dependencies)
cd packages/@quiet-space/core-error
bun run build
# Verify: Should complete with 0 errors

# Build core-contracts (depends on core-error)
cd packages/@quiet-space/core-contracts
bun run build
# Verify: Should complete with 0 errors

# Build core-dependency-injection (depends on core-error)
cd packages/@quiet-space/core-dependency-injection
bun run build
# Verify: Should complete with 0 errors
```

#### Step 1.2: Fix Module Resolution Issues
```bash
# After base dependencies are built, test remaining modules
cd packages/@quiet-space/core-caching
bun run tsc --noEmit --skipLibCheck
# Expected: Should now resolve core-dependency-injection

cd packages/@quiet-space/core-logging
bun run tsc --noEmit --skipLibCheck
# Expected: Should compile with only timer type errors
```

#### Step 1.3: Validate Chain Resolution
```bash
# Test all modules that had module resolution errors
for module in core-caching core-websocket core-authentication core-data-service core-network core-lazy-loading; do
  echo "Testing $module..."
  cd packages/@quiet-space/$module
  bun run tsc --noEmit --skipLibCheck
  echo "Status: $?"
done
```

---

### 🔥 Phase 2: TypeScript Configuration Fixes (1-2 hours)

#### Step 2.1: Fix Timer Type Issues
**Files to fix:**
- `packages/@quiet-space/core-logging/src/monitoring/Dashboard.ts`
- `packages/@quiet-space/core-logging/src/utils/LoggingUtils.ts`
- `packages/@quiet-space/core-websocket/src/managers/ConnectionManager.ts`
- `packages/@quiet-space/core-websocket/src/managers/ConnectionManagerContract.ts`
- `packages/@quiet-space/core-websocket/src/services/EnterpriseWebSocketService.ts`

**Fix Pattern:**
```typescript
// Before (causes TS2322 error)
private reconnectTimer = setTimeout(() => {
  // code
}, 5000);

// After (proper Node.js typing)
private reconnectTimer: NodeJS.Timeout = setTimeout(() => {
  // code
}, 5000);

// Or add to tsconfig.json
{
  "compilerOptions": {
    "types": ["node"]
  }
}
```

#### Step 2.2: Fix Implicit Any Types
**Files to fix:**
- `packages/@quiet-space/core-network/src/factory/ContractBasedApiClientFactory.ts`
- `packages/@quiet-space/core-websocket/src/di/WebSocketContainer.ts`

**Fix Pattern:**
```typescript
// Before (causes TS7006 error)
createError: (options) => {
  // code
}

// After (proper typing)
createError: (options: ErrorOptions) => {
  // code
}
```

---

### 🔥 Phase 3: Core-Theming Interface Fixes (3-4 hours)

#### Step 3.1: Fix Token Interface Definitions
**File**: `packages/@quiet-space/core-theming/src/types/typographyTokens.ts`

```typescript
// Add missing properties
export interface TypographyTokens {
  fontFamily: FontFamilyTokens;
  fontSize: FontSizeTokens;
  fontWeight: FontWeightTokens;
  lineHeight: {
    none: string;
    tight: string;
    snug: string;
    normal: string;
    relaxed: string;
    loose: string;
  };
  letterSpacing: LetterSpacingTokens;
}
```

#### Step 3.2: Fix Spacing Tokens
**File**: `packages/@quiet-space/core-theming/src/tokens/spacingTokens.ts`

```typescript
// Add missing properties
export interface SpacingTokens {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  '4xl': string;
  '5xl': string;
  '6xl': string;
}
```

#### Step 3.3: Fix Shadow Tokens
**File**: `packages/@quiet-space/core-theming/src/tokens/shadowTokens.ts`

```typescript
// Add missing properties
export interface ShadowTokens {
  base: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  inner: string;
  none: string;
}
```

#### Step 3.4: Fix Radius Tokens
**File**: `packages/@quiet-space/core-theming/src/tokens/radiusTokens.ts`

```typescript
// Add missing properties
export interface RadiusTokens {
  none: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  full: string;
}
```

#### Step 3.5: Fix Border Tokens
**File**: `packages/@quiet-space/core-theming/src/tokens/borderTokens.ts`

```typescript
// Add missing properties
export interface BorderTokens {
  light: string;
  medium: string;
  dark: string;
  none: string;
}
```

#### Step 3.6: Fix Size Tokens
**File**: `packages/@quiet-space/core-theming/src/tokens/sizeTokens.ts`

```typescript
// Add missing properties
export interface SizeTokens {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  '4xl': string;
  '5xl': string;
  '6xl': string;
}
```

#### Step 3.7: Fix Theme Helper Type Indexing
**File**: `packages/@quiet-space/core-theming/src/types/themeHelpers.ts`

```typescript
// Before (causes TS2536 error)
export function getThemeProperty<T extends keyof ThemeTokens>(
  theme: ThemeTokens | undefined,
  category: T,
  property: keyof ThemeTokens[T]
): ThemeTokens[T][keyof ThemeTokens[T]] | undefined {
  return theme?.[category]?.[property] as ThemeTokens[T][keyof ThemeTokens[T]];
}

// After (proper type guards)
export function getThemeProperty<T extends keyof ThemeTokens>(
  theme: ThemeTokens | undefined,
  category: T,
  property: keyof ThemeTokens[T]
): ThemeTokens[T][keyof ThemeTokens[T]] | undefined {
  if (!theme || !theme[category]) {
    return undefined;
  }
  return theme[category][property] as ThemeTokens[T][keyof ThemeTokens[T]];
}
```

#### Step 3.8: Fix Read-only Property Assignment
**File**: `packages/@quiet-space/core-theming/src/shared/services/TokenService.ts`

```typescript
// Before (causes TS2540 error)
this.tokenProvider = tokenProvider;

// After (proper readonly handling)
private setTokenProvider(tokenProvider: TokenProvider) {
  (this as any).tokenProvider = tokenProvider;
}

// Or redesign to avoid readonly violation
```

---

### 🔥 Phase 4: Code Quality Improvements (1-2 hours)

#### Step 4.1: Remove Unused Variables
**File**: `packages/@quiet-space/core-network/src/retry/index.ts`

```typescript
// Before (causes TS6133 error)
const timeSinceLastSuccess = now - this._lastSuccessTime;

// After (remove unused variable)
// const timeSinceLastSuccess = now - this._lastSuccessTime;
```

#### Step 4.2: Add Missing Type Annotations
**Files to check:**
- All files with TS7006 (implicit any) errors
- Factory methods and event handlers
- Callback functions and parameters

**Fix Pattern:**
```typescript
// Before
handler: async (message) => {
  // code
}

// After
handler: async (message: WebSocketMessage) => {
  // code
}
```

---

## 🔍 Validation Commands

### After Each Phase
```bash
# Validate all core modules
bun run validate:core-modules

# Check specific error types
bun run check:module-resolution
bun run check:type-annotations
bun run check:timer-types
```

### Final Validation
```bash
# Build all core modules
bun run build:all-core

# Type check all modules
bun run type-check:all-core

# Verify no errors remain
bun run validate:zero-errors
```

---

## 📊 Progress Tracking

### Phase Completion Checklist

#### Phase 1: Build System Repair
- [ ] core-error builds successfully
- [ ] core-contracts builds successfully  
- [ ] core-dependency-injection builds successfully
- [ ] All module resolution errors fixed
- [ ] 95 TS2307 errors resolved

#### Phase 2: TypeScript Configuration
- [ ] Timer type issues fixed
- [ ] Implicit any types resolved
- [ ] 12 TS2322 errors resolved
- [ ] 23 TS7006 errors resolved

#### Phase 3: Interface Alignment
- [ ] Token interfaces updated
- [ ] Theme helper indexing fixed
- [ ] Read-only property issues resolved
- [ ] 67 core-theming errors resolved

#### Phase 4: Code Quality
- [ ] Unused variables removed
- [ ] All type annotations added
- [ ] Remaining minor issues fixed
- [ ] 179 total errors → 0 errors

---

## 🚨 Common Pitfalls to Avoid

### 1. Build Order Dependencies
**❌ Wrong**: Building modules in random order  
**✅ Correct**: Building in dependency chain order

### 2. Skipping Base Dependencies
**❌ Wrong**: Trying to build core-theming before core-error  
**✅ Correct**: Always build base dependencies first

### 3. Ignoring Timer Type Issues
**❌ Wrong**: Using `// @ts-ignore` for timer types  
**✅ Correct**: Proper Node.js type configuration

### 4. Partial Interface Updates
**❌ Wrong**: Adding some token properties but not all  
**✅ Correct**: Complete interface alignment across all tokens

---

## 📞 Support and Escalation

### If Issues Persist:
1. **Check Build Outputs**: Verify `dist/` directories exist and contain expected files
2. **Validate Dependencies**: Ensure package.json dependencies are correctly declared
3. **Clear Build Cache**: `bun run clean && bun run build`
4. **Check TypeScript Version**: Ensure consistent TS version across modules

### Escalation Path:
1. **Phase 1 Issues**: Contact Build System Team
2. **Phase 2 Issues**: Contact TypeScript Configuration Team  
3. **Phase 3 Issues**: Contact Theming System Team
4. **Phase 4 Issues**: Contact Code Quality Team

---

## 📈 Success Metrics

### Completion Criteria:
- ✅ All 15 core modules compile with 0 errors
- ✅ `bun run build:all-core` completes successfully
- ✅ `bun run type-check:all-core` shows no errors
- ✅ CI/CD pipeline passes all module builds

### Quality Gates:
- ✅ No TS2307 (module resolution) errors
- ✅ No TS7006 (implicit any) errors  
- ✅ No TS2322 (type assignment) errors
- ✅ All token interfaces properly aligned

---

**Last Updated**: March 12, 2026  
**Maintainer**: Development Team  
**Review Date**: After Phase 1 completion
