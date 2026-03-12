# Future Module Refactoring Guide

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Refactoring Checklist](#refactoring-checklist)
3. [Step-by-Step Process](#step-by-step-process)
4. [Module Type Templates](#module-type-templates)
5. [Common Patterns](#common-patterns)
6. [Troubleshooting Guide](#troubleshooting-guide)
7. [Validation Checklist](#validation-checklist)

---

## 🚀 Quick Start

### **One-Command Refactoring**
```bash
# For new modules, use this automated script
curl -s https://raw.githubusercontent.com/QuietSpace/refactor-scripts/main/refactor-module.sh | bash -s -- [module-name]
```

### **Manual Refactoring (5 steps)**
```bash
# Step 1: Create directories
mkdir -p src/public/{types,interfaces,factories,constants}
mkdir -p src/internal/{services,providers,utilities,helpers}

# Step 2: Move files (customize per module)
mv types interfaces factories constants.ts public/
mv services providers utilities helpers internal/

# Step 3: Add @internal tags
find src/internal -name "*.ts" -exec sed -i '1i\/\**\n * @internal\n * Internal use only - not part of public API\n *\/\n' {} \;

# Step 4: Create public API
# (See templates below)

# Step 5: Update configurations
# (See configuration templates)
```

---

## ✅ Refactoring Checklist

### **Pre-Refactoring Assessment**
- [ ] Analyze current module structure
- [ ] Identify public vs internal files
- [ ] Document current exports
- [ ] Check dependencies
- [ ] Note bundle splitting requirements

### **During Refactoring**
- [ ] Create public/internal directories
- [ ] Move files to appropriate directories
- [ ] Add @internal tags to internal files
- [ ] Create clean public API
- [ ] Update main index file
- [ ] Update build configuration
- [ ] Update package.json exports

### **Post-Refactoring Validation**
- [ ] Build succeeds without errors
- [ ] No internal files in bundle
- [ ] Public API works correctly
- [ ] TypeScript compilation succeeds
- [ ] Tests pass
- [ ] Documentation updated

---

## 📋 Step-by-Step Process

### **Step 1: Module Analysis**

#### **1.1 Current Structure Analysis**
```bash
# Analyze file structure
find src -name "*.ts" | sort

# Identify exports
grep -r "export" src/ | grep -v node_modules

# Check dependencies
cat package.json | jq '.dependencies'
```

#### **1.2 Classification Matrix**
Create a spreadsheet to classify files:

| File Path | Type | Public? | Dependencies | Notes |
|-----------|------|----------|---------------|--------|
| `src/types.ts` | Types | ✅ | None | Core types |
| `src/Service.ts` | Service | ❌ | types.ts | Implementation |
| `src/factory.ts` | Factory | ✅ | Service, types | Public API |

### **Step 2: Directory Structure Setup**

#### **2.1 Create Standard Structure**
```bash
cd packages/@quiet-space/[module-name]/src

# Create public directory structure
mkdir -p public/{types,interfaces,factories,constants}

# Create internal directory structure
mkdir -p internal/{services,providers,utilities,helpers,strategies}
```

#### **2.2 Custom Structure (if needed)**
```bash
# For specialized modules, adjust structure
mkdir -p public/{components,hooks,utils}
mkdir -p internal/{core,plugins,adapters}
```

### **Step 3: File Migration**

#### **3.1 Public Files**
```bash
# Move public-facing files
mv types interfaces factories constants.ts public/ 2>/dev/null || true

# Move any other public files
mv utils.ts helpers.ts public/ 2>/dev/null || true
```

#### **3.2 Internal Files**
```bash
# Move implementation files
mv services providers utilities helpers internal/ 2>/dev/null || true

# Move any other internal files
mv core plugins adapters internal/ 2>/dev/null || true
```

### **Step 4: @internal Tag Application**

#### **4.1 Automated Tagging**
```bash
# Add @internal tags to all internal files
find internal -name "*.ts" -exec sed -i '1i\/\**\n * @internal\n * Internal use only - not part of public API\n *\/\n' {} \;
```

#### **4.2 Manual Verification**
```bash
# Verify tags were added correctly
grep -r "@internal" internal/ | head -5
```

### **Step 5: Public API Creation**

#### **5.1 Create Public Index**
```typescript
// src/public/index.ts
/**
 * [Module Name] Public API
 *
 * Clean public interface following Black Box pattern.
 * Only essential exports are exposed - internal implementation hidden.
 */

// Public types and interfaces
export * from './types/index';
export * from './interfaces/index';

// Public factory functions
export {
  createService,
  createManager,
  DEFAULT_CONFIG
} from './factories';

// Public constants
export {
  CONSTANTS,
  ENUMS
} from './constants';

// Module information
export const MODULE_VERSION = '1.0.0';
export const MODULE_INFO = {
  name: '[Module Name]',
  version: MODULE_VERSION,
  description: '...',
  features: [...]
};
```

#### **5.2 Create Sub-indexes**
```typescript
// src/public/types/index.ts
export * from './main.types';
export * from './helper.types';

// src/public/interfaces/index.ts
export * from './main.interfaces';
export * from './factory.interfaces';
```

### **Step 6: Main Index Update**

#### **6.1 Update Main Index**
```typescript
// src/index.ts
/**
 * [Module Name] Index
 * 
 * Re-exports from public API to maintain backward compatibility.
 * Internal implementation details are completely hidden.
 */

export * from './public/index';
```

### **Step 7: Configuration Updates**

#### **7.1 TypeScript Configuration**
```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["src/*"],
      "@/public/*": ["src/public/*"],
      "@/internal/*": ["src/internal/*"]
    }
  }
}
```

#### **7.2 Vite Configuration**
```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    dts({
      insertTypesEntry: true,
      rollupTypes: true,
    }),
  ],
  build: {
    lib: {
      entry: {
        'index': resolve(__dirname, 'src/index.ts'),
        // Add bundle splitting if needed
        'feature1': resolve(__dirname, 'src/internal/feature1/index.ts'),
        'feature2': resolve(__dirname, 'src/internal/feature2/index.ts')
      },
      name: '[ModuleName]',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'es' : 'cjs'}.js`,
    },
    rollupOptions: {
      external: ['@quiet-space/*'],
      output: {
        globals: {
          '@quiet-space/core-contracts': 'CoreContracts'
        }
      }
    }
  }
});
```

#### **7.3 Package.json Configuration**
```json
{
  "exports": {
    ".": {
      "import": "./dist/index.es.js",
      "require": "./dist/index.cjs.js",
      "types": "./dist/index.d.ts"
    },
    "./feature1": {
      "import": "./dist/feature1.es.js",
      "require": "./dist/feature1.cjs.js",
      "types": "./dist/feature1.d.ts"
    }
  }
}
```

---

## 📋 Module Type Templates

### **Template 1: Interface-Only Module**

#### **Structure**
```
src/
├── public/
│   ├── index.ts
│   ├── types/
│   │   └── index.ts
│   └── interfaces/
│       └── index.ts
├── internal/
│   └── (empty or minimal)
└── index.ts
```

#### **Example Implementation**
```typescript
// src/public/index.ts
/**
 * Interface-Only Module Public API
 */

export * from './types/index';
export * from './interfaces/index';

export const MODULE_VERSION = '1.0.0';
export const MODULE_INFO = {
  name: 'Interface Module',
  version: MODULE_VERSION,
  description: 'Core interfaces and types',
  features: ['Type definitions', 'Interface contracts']
};
```

### **Template 2: Service-Based Module**

#### **Structure**
```
src/
├── public/
│   ├── index.ts
│   ├── types/
│   ├── interfaces/
│   ├── factories/
│   └── constants.ts
├── internal/
│   ├── services/
│   ├── providers/
│   ├── utilities/
│   └── strategies/
└── index.ts
```

#### **Example Implementation**
```typescript
// src/public/factories/index.ts
import { InternalService } from '../internal/services/InternalService';
import { DEFAULT_CONFIG } from '../constants';

export function createService(config?: Partial<Config>): IService {
  const finalConfig = { ...DEFAULT_CONFIG, ...config };
  return new InternalService(finalConfig);
}

export { DEFAULT_CONFIG };
```

### **Template 3: Utility Module**

#### **Structure**
```
src/
├── public/
│   ├── index.ts
│   ├── utils/
│   └── constants.ts
├── internal/
│   ├── helpers/
│   └── private-utils/
└── index.ts
```

#### **Example Implementation**
```typescript
// src/public/utils/index.ts
import { internalHelper } from '../internal/helpers';

export function publicUtility(data: any): any {
  return internalHelper(data);
}

export { CONSTANT_1, CONSTANT_2 } from '../constants';
```

---

## 🔧 Common Patterns

### **Pattern 1: Factory Function**
```typescript
// Public factory
export function createService(config?: Partial<Config>): IService {
  const defaultConfig = { ...DEFAULT_CONFIG };
  const finalConfig = { ...defaultConfig, ...config };
  return new InternalService(finalConfig);
}
```

### **Pattern 2: Configuration Object**
```typescript
// Default configuration
export const DEFAULT_CONFIG = {
  timeout: 5000,
  retries: 3,
  cache: true
} as const;

// Configuration type
export type Config = Partial<typeof DEFAULT_CONFIG>;
```

### **Pattern 3: Module Information**
```typescript
export const MODULE_VERSION = '1.0.0';

export const MODULE_INFO = {
  name: 'Module Name',
  version: MODULE_VERSION,
  description: 'Module description',
  features: [
    'Feature 1',
    'Feature 2',
    'Feature 3'
  ]
} as const;
```

### **Pattern 4: Error Handling**
```typescript
// Public error types
export interface ModuleError {
  code: string;
  message: string;
  details?: any;
}

// Error factory
export function createError(code: string, message: string): ModuleError {
  return { code, message };
}
```

---

## 🔧 Troubleshooting Guide

### **Common Issues & Solutions**

#### **Issue 1: Import Path Errors**
```bash
# Error: Cannot resolve module
# Solution: Update import paths in factory files

# Before
import { Service } from './services/Service';

# After
import { Service } from '../internal/services/Service';
```

#### **Issue 2: Circular Dependencies**
```bash
# Error: Circular re-export detected
# Solution: Define exports directly instead of re-exporting

# Before
export { SYMBOLS } from './index';

# After
export const SYMBOLS = { ... };
```

#### **Issue 3: Build Failures**
```bash
# Error: Module not found in build
# Solution: Check vite.config.ts entry points

# Update paths to match new structure
'feature': resolve(__dirname, 'src/internal/feature/index.ts')
```

#### **Issue 4: TypeScript Errors**
```bash
# Error: Cannot find module
# Solution: Update tsconfig.json paths

{
  "compilerOptions": {
    "paths": {
      "@/public/*": ["src/public/*"],
      "@/internal/*": ["src/internal/*"]
    }
  }
}
```

#### **Issue 5: Missing Exports**
```bash
# Error: Export not found
# Solution: Check public/index.ts exports

# Ensure all needed exports are in public API
export * from './types/index';
export { functionName } from './factories';
```

### **Debugging Commands**

```bash
# Check file structure
find src -name "*.ts" | sort

# Verify @internal tags
grep -r "@internal" src/internal/

# Check exports
grep -r "export" src/public/

# Test build
npm run build

# Check bundle contents
grep -r "internal/" dist/ || echo "✅ No internal exports"
```

---

## ✅ Validation Checklist

### **Pre-Launch Validation**
- [ ] All internal files have `@internal` tags
- [ ] Public API exports only essential functionality
- [ ] No internal files in bundle exports
- [ ] Build succeeds without errors
- [ ] TypeScript compilation succeeds
- [ ] All import paths resolve correctly

### **Post-Launch Validation**
- [ ] Bundle splitting works as expected
- [ ] Tree-shaking removes unused code
- [ ] Runtime tests pass
- [ ] Integration tests pass
- [ ] Performance benchmarks meet targets
- [ ] Documentation is accurate

### **Quality Assurance**
- [ ] Code coverage meets requirements
- [ ] Security scan passes
- [ ] Accessibility compliance verified
- [ ] Browser compatibility tested
- [ ] Mobile compatibility tested

---

## 📚 Additional Resources

### **Documentation**
- [Internal Access Control Strategy](./internal-access-control-strategy.md)
- [Module Architecture Design](./module-architecture-design.md)
- [API Documentation](../api/)

### **Tools & Scripts**
- [Automated Refactoring Script](https://github.com/QuietSpace/refactor-scripts)
- [Validation Tools](../tools/validation/)
- [Build Tools](../tools/build/)

### **Support**
- [Architecture Guidelines](../guidelines/)
- [Best Practices](../best-practices/)
- [Troubleshooting](../troubleshooting/)

---

## 🎯 Quick Reference

### **Essential Commands**
```bash
# Create module structure
mkdir -p src/{public,internal}/{types,interfaces,factories,constants,services,providers}

# Move files
mv types interfaces factories constants.ts public/
mv services providers utilities internal/

# Add @internal tags
find internal -name "*.ts" -exec sed -i '1i\/\**\n * @internal\n * Internal use only - not part of public API\n *\/\n' {} \;

# Build and test
npm run build && npm test
```

### **Critical Files to Update**
1. `src/public/index.ts` - Main public API
2. `src/index.ts` - Re-export from public
3. `vite.config.ts` - Build configuration
4. `package.json` - Export configuration
5. `tsconfig.json` - Path mapping

### **Success Indicators**
- ✅ Build succeeds without errors
- ✅ No internal files in distribution
- ✅ All exports work correctly
- ✅ TypeScript compilation succeeds
- ✅ Tests pass
- ✅ Bundle size optimized

---

*Guide Version: 1.0*
*Last Updated: March 2026*
*Compatible with: QuietSpace Architecture v1.0*
