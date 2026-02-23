# Bundle Optimization and Tree Shaking Guide

## Overview

This guide covers bundle optimization strategies for the QuietSpace Frontend application with a focus on tree shaking, code splitting, and performance optimization techniques. The guide is designed to work with the modular UI library package structure.

## 📋 Table of Contents

1. [Tree Shaking Fundamentals](#tree-shaking-fundamentals)
2. [Vite Configuration for Optimization](#vite-configuration-for-optimization)
3. [UI Library Tree Shaking](#ui-library-tree-shaking)
4. [Code Splitting Strategies](#code-splitting-strategies)
5. [Bundle Analysis and Monitoring](#bundle-analysis-and-monitoring)
6. [Performance Best Practices](#performance-best-practices)

---

## 🌳 Tree Shaking Fundamentals

### **What is Tree Shaking?**

Tree shaking is the process of eliminating dead code from the final bundle. It works by:

1. **Static Analysis**: Analyzing import/export statements
2. **Dependency Graph**: Building a graph of used exports
3. **Dead Code Elimination**: Removing unused exports from bundle

### **Requirements for Tree Shaking**

#### **ES Modules (ESM)**
```javascript
// ✅ Tree-shakable - Named exports
export { Button, Input, Avatar } from './components';

// ✅ Tree-shakable - Individual component exports
export { default as Button } from './Button';
export { default as Input } from './Input';

// ❌ Not tree-shakable - Default export with everything
export default { Button, Input, Avatar, ... };
```

#### **Pure Components**
```typescript
// ✅ Pure class component - No side effects
class Button extends PureComponent<IButtonProps> {
  render(): React.ReactNode {
    const { onClick, children } = this.props;
    return <button onClick={onClick}>{children}</button>;
  }
}

// ❌ Not pure - Has side effects
class Button extends Component<IButtonProps> {
  componentDidMount(): void {
    // Side effect during module evaluation
    console.log('Button mounted');
  }
  
  render(): React.ReactNode {
    const { onClick, children } = this.props;
    return <button onClick={onClick}>{children}</button>;
  }
}
```

#### **No Side Effects in Modules**
```javascript
// ✅ No side effects
export const utils = {
  formatDate: (date) => date.toISOString(),
  validateEmail: (email) => email.includes('@')
};

// ❌ Has side effects
console.log('Utils module loaded'); // Side effect during import
export const utils = { /* ... */ };
```

---

## ⚙️ Vite Configuration for Optimization

### **Main App Vite Config**
```javascript
// packages/main-app/vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats.html',
      open: true,
      gzipSize: true
    })
  ],
  build: {
    target: 'esnext',
    minify: 'esbuild',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor libraries
          vendor: ['react', 'react-dom'],
          // Split UI library
          'ui-library': ['@quietspace/ui-library'],
          // Split core modules
          core: ['@quietspace/core'],
          // Split feature modules
          auth: ['./src/features/auth'],
          chat: ['./src/features/chat'],
          feed: ['./src/features/feed']
        }
      },
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        unknownGlobalSideEffects: false
      }
    }
  },
  optimizeDeps: {
    include: [
      '@quietspace/ui-library',
      '@quietspace/core'
    ]
  }
});
```

### **UI Library Vite Config**
```javascript
// packages/ui-library/vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ['src/**/*'],
      exclude: ['src/**/*.stories.tsx', 'src/**/*.test.tsx']
    })
  ],
  build: {
    lib: {
      entry: 'src/index.js',
      name: 'QuietSpaceUI',
      fileName: (format) => `index.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['react', 'react-dom', '@emotion/css'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          '@emotion/css': 'emotionCss'
        }
      }
    },
    treeshake: {
      moduleSideEffects: false,
      propertyReadSideEffects: false,
      unknownGlobalSideEffects: false
    }
  },
  target: 'esnext'
});
```

---

## 📦 UI Library Tree Shaking

### **Package.json Configuration**
```json
{
  "name": "@quietspace/ui-library",
  "version": "0.1.0",
  "sideEffects": false,
  "type": "module",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "exports": {
    ".": {
      "import": "./dist/index.esm.js",
      "require": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./atoms/*": {
      "import": "./dist/atoms/*.esm.js",
      "require": "./dist/atoms/*.js",
      "types": "./dist/atoms/*.d.ts"
    }
  },
  "files": [
    "dist",
    "README.md"
  ]
}
```

### **Tree-Shaking Friendly Exports**
```typescript
// ✅ Correct: Individual named exports
export { default as Button, type IButtonProps } from './atoms/Button';
export { default as Input, type IInputProps } from './atoms/Input';
export { default as Avatar, type IAvatarProps } from './atoms/Avatar';

// ✅ Correct: Re-export from categories
export * from './atoms';
export * from './molecules';
export * from './organisms';

// ❌ Incorrect: Export everything as default
export { Button, Input, Avatar, /* ... all components */ } as default;
```

### **Component Design for Tree Shaking**
```typescript
// ✅ Pure component with no side effects
interface IButtonProps {
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent) => void;
  variant?: 'primary' | 'secondary';
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

class Button extends PureComponent<IButtonProps> {
  static defaultProps: Partial<IButtonProps> = {
    variant: 'primary',
    size: 'md'
  };

  render(): React.ReactNode {
    const { children, onClick, variant, size } = this.props;
    
    return (
      <button
        className={`btn btn-${variant} btn-${size}`}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }
}

export default Button;
export type { IButtonProps };
```

---

## 📦 Code Splitting Strategies

### **Route-Based Splitting**
```typescript
// src/routes/lazy.ts
import { lazy } from 'react';

export const LazyAuth = lazy(() => import('../features/auth/AuthPage'));
export const LazyChat = lazy(() => import('../features/chat/ChatPage'));
export const LazyFeed = lazy(() => import('../features/feed/FeedPage'));
export const LazyProfile = lazy(() => import('../features/profile/ProfilePage'));
```

### **Feature-Based Splitting**
```typescript
// src/App.tsx
import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { LazyAuth, LazyChat, LazyFeed, LazyProfile } from './routes/lazy';

const App: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/auth" element={<LazyAuth />} />
        <Route path="/chat" element={<LazyChat />} />
        <Route path="/feed" element={<LazyFeed />} />
        <Route path="/profile" element={<LazyProfile />} />
      </Routes>
    </Suspense>
  );
};
```

### **Component-Level Splitting**
```typescript
// Heavy component with dynamic imports
class HeavyChart extends PureComponent {
  constructor(props: IHeavyChartProps) {
    super(props);
    this.state = { ChartComponent: null };
  }

  componentDidMount(): void {
    // Lazy load the heavy chart component
    import('./HeavyChartComponent').then(module => {
      this.setState({ ChartComponent: module.default });
    });
  }

  render(): React.ReactNode {
    const { ChartComponent } = this.state;
    
    if (!ChartComponent) {
      return <div>Loading chart...</div>;
    }

    return <ChartComponent data={this.props.data} />;
  }
}
```

---

## 📊 Bundle Analysis and Monitoring

### **Bundle Analyzer Setup**
```javascript
// vite.config.js
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    visualizer({
      filename: 'dist/stats.html',
      open: true,
      gzipSize: true,
      brotliSize: true
    })
  ],
  build: {
    rollupOptions: {
      // ... other config
    }
  }
});
```

### **Bundle Size Monitoring**
```json
// package.json scripts
{
  "scripts": {
    "build": "vite build",
    "build:analyze": "vite build && npx vite-bundle-analyzer dist/static/js/*.js",
    "build:stats": "vite build && npx rollup-plugin-visualizer dist/static/js/*.js",
    "size-check": "yarn run build && bundlesize"
  }
}
```

### **Performance Budget**
```javascript
// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Create chunks based on size budget
          if (id.includes('vendor')) return 'vendor';
          if (id.includes('ui-library')) return 'ui-library';
          
          // Split large feature modules
          const largeFeatures = ['auth', 'chat', 'feed'];
          for (const feature of largeFeatures) {
            if (id.includes(feature)) return feature;
          }
          
          return 'misc';
        }
      }
    }
  }
});
```

---

## ⚡ Performance Best Practices

### **Import Optimization**
```typescript
// ✅ Tree-shaking friendly imports
import { Button, Input } from '@quietspace/ui-library';

// ✅ Specific component imports
import Button from '@quietspace/ui-library/atoms/Button';

// ❌ Import everything (prevents tree shaking)
import * as UILibrary from '@quietspace/ui-library';
```

### **Dynamic Imports for Heavy Dependencies**
```typescript
// ✅ Dynamic import for heavy libraries
const loadChart = async () => {
  const { Chart } = await import('chart.js');
  return Chart;
};

// ✅ Conditional imports
const loadAdminPanel = async () => {
  if (process.env.NODE_ENV === 'admin') {
    const { AdminPanel } = await import('./AdminPanel');
    return AdminPanel;
  }
  return null;
};
```

### **Component Optimization**
```typescript
// ✅ Use PureComponent for class components (recommended)
class OptimizedComponent extends PureComponent<IOptimizedComponentProps> {
  render(): React.ReactNode {
    return <div>{this.props.data.value}</div>;
  }
}

// ✅ Use Component with shouldComponentUpdate for custom optimization
class CustomOptimizedComponent extends Component<ICustomOptimizedComponentProps> {
  shouldComponentUpdate(nextProps: ICustomOptimizedComponentProps): boolean {
    return nextProps.data !== this.props.data;
  }
  
  render(): React.ReactNode {
    return <div>{this.props.data.value}</div>;
  }
}

// ⚠️ Legacy: React.memo for remaining functional components (historical reference)
const LegacyOptimizedComponent = React.memo(({ data }) => {
  return <div>{data.value}</div>;
});
```

### **Asset Optimization**
```javascript
// vite.config.js
export default defineConfig({
  build: {
    assetsInlineLimit: 4096, // Inline small assets
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name].[hash][extname]',
        chunkFileNames: 'js/[name].[hash].js',
        entryFileNames: 'js/[name].[hash].js'
      }
    }
  }
});
```

### **Service Worker for Caching**
```typescript
// public/sw.js
const CACHE_NAME = 'quietspace-v1';
const urlsToCache = [
  '/',
  '/static/js/main.js',
  '/static/css/main.css',
  '/assets/logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
```

---

## 📈 Monitoring and Metrics

### **Bundle Size Tracking**
```typescript
// scripts/bundle-monitor.js
const fs = require('fs');
const path = require('path');

const analyzeBundleSize = () => {
  const statsPath = path.join(__dirname, '../dist/stats.json');
  const stats = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
  
  const totalSize = stats.assets.reduce((total, asset) => {
    return total + (asset.size || 0);
  }, 0);
  
  console.log(`Total bundle size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  
  // Check against budget
  const budget = 5 * 1024 * 1024; // 5MB budget
  if (totalSize > budget) {
    console.warn(`Bundle size exceeds budget by ${((totalSize - budget) / 1024 / 1024).toFixed(2)} MB`);
  }
};

analyzeBundleSize();
```

### **Runtime Performance Monitoring**
```typescript
// src/utils/performance.ts
export const measureRenderTime = (componentName: string) => {
  return (WrappedComponent: React.ComponentType<any>) => {
    return class extends PureComponent {
      componentDidMount() {
        const startTime = performance.now();
        this.forceUpdate();
        
        requestAnimationFrame(() => {
          const endTime = performance.now();
          console.log(`${componentName} render time: ${endTime - startTime}ms`);
        });
      }
      
      render() {
        return <WrappedComponent {...this.props} />;
      }
    };
  };
};

// Usage
const MonitoredButton = measureRenderTime('Button')(Button);
```

---

## 🎯 Optimization Checklist

### **Build Configuration**
- [ ] Vite config optimized for tree shaking
- [ ] Proper external dependencies configuration
- [ ] Manual chunk splitting for large modules
- [ ] Bundle analyzer integration
- [ ] Performance budgets configured

### **UI Library Configuration**
- [ ] `sideEffects: false` in package.json
- [ ] Tree-shaking friendly exports
- [ ] Proper ESM/CJS dual output
- [ ] Individual component exports
- [ ] TypeScript declarations generated

### **Import Patterns**
- [ ] Specific imports instead of wildcard imports
- [ ] Dynamic imports for heavy dependencies
- [ ] Route-based code splitting
- [ ] Feature-based code splitting
- [ ] Conditional imports for environment-specific code

### **Component Optimization**
- [ ] React.memo/PureComponent usage
- [ ] Proper dependency arrays in hooks
- [ ] No unnecessary re-renders
- [ ] Optimized event handlers
- [ ] Component lazy loading for heavy components

### **Bundle Analysis**
- [ ] Regular bundle size monitoring
- [ ] Performance budgets enforced
- [ ] Bundle analyzer reports reviewed
- [ ] Unused dependencies identified
- [ ] Chunk splitting optimized

---

## 🚀 Implementation Strategy

### **Phase 1: Configuration Setup**
1. Update Vite configuration for optimal tree shaking
2. Configure UI library for proper exports
3. Set up bundle analysis tools
4. Establish performance budgets

### **Phase 2: Import Optimization**
1. Audit current import patterns
2. Replace wildcard imports with specific imports
3. Implement dynamic imports for heavy dependencies
4. Add route-based code splitting

### **Phase 3: Component Optimization**
1. Convert components to PureComponent where appropriate
2. Implement shouldComponentUpdate for custom optimization
3. Optimize event handlers with proper method binding
4. Implement lazy loading for heavy components

### **Phase 4: Monitoring and Maintenance**
1. Set up automated bundle size monitoring
2. Configure CI/CD bundle analysis
3. Establish performance budgets
4. Regular optimization reviews

---

## 📚 Additional Resources

### **Tools and Libraries**
- **Bundle Analyzer**: rollup-plugin-visualizer, webpack-bundle-analyzer
- **Performance Monitoring**: Lighthouse, Web Vitals
- **Tree Shaking**: Rollup, Vite built-in optimization
- **Code Splitting**: React.lazy, import()

### **Documentation**
- [Vite Bundle Optimization Guide](https://vitejs.dev/guide/build.html#build-optimizations)
- [Rollup Tree Shaking](https://rollupjs.org/guide/en/#tree-shaking)
- [React Code Splitting](https://reactjs.org/docs/code-splitting.html)
- [Web Performance Best Practices](https://web.dev/performance/)

---

**Last Updated**: February 18, 2026  
**Version**: 1.0.0  
**Target**: Bundle Optimization and Tree Shaking  
**Integration**: UI Library Modularization
