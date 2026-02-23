# Development Workflow and CI/CD Guide

## Overview

This guide covers the complete development workflow for the QuietSpace Frontend monorepo structure with UI library package integration. It includes local development setup, testing strategies, continuous integration, and deployment processes.

## 📋 Table of Contents

1. [Monorepo Development Setup](#monorepo-development-setup)
2. [Local Development Workflow](#local-development-workflow)
3. [Testing Strategy](#testing-strategy)
4. [Continuous Integration](#continuous-integration)
5. [Deployment Pipeline](#deployment-pipeline)
6. [Quality Gates and Monitoring](#quality-gates-and-monitoring)

---

## 🏗️ Monorepo Development Setup

### **Workspace Configuration**
```json
// Root package.json
{
  "name": "quietspace-monorepo",
  "private": true,
  "workspaces": [
    "packages/*"
  ],
  "scripts": {
    "dev": "concurrently \"yarn ui:storybook\" \"yarn main-app:dev\"",
    "build": "yarn ui:build && yarn main-app:build",
    "test": "yarn workspaces run test",
    "lint": "yarn workspaces run lint",
    "type-check": "yarn workspaces run type-check",
    "clean": "yarn workspaces run clean && rm -rf node_modules",
    "install:all": "yarn install"
  },
  "devDependencies": {
    "concurrently": "^7.6.0",
    "husky": "^8.0.3",
    "lint-staged": "^13.2.0"
  }
}
```

### **Development Scripts**
```json
// packages/ui-library/package.json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "lint": "eslint src --ext .ts,.tsx",
    "type-check": "tsc --noEmit",
    "clean": "rm -rf dist"
  }
}

// packages/main-app/package.json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "lint": "eslint src --ext .ts,.tsx",
    "type-check": "tsc --noEmit"
  }
}
```

### **Husky Git Hooks**
```json
// package.json (root)
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged",
      "pre-push": "yarn type-check && yarn test",
      "commit-msg": "commitlint -E HUSKY_GIT_PARAMS"
    }
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ]
  }
}
```

---

## 💻 Local Development Workflow

### **Development Environment Setup**
```bash
# Clone the repository
git clone https://github.com/thural/QuietSpace-Frontend.git
cd QuietSpace-Frontend

# Install dependencies
yarn install:all

# Start development servers
yarn dev
```

### **Concurrent Development**
```bash
# Terminal 1: UI Library Development
cd packages/ui-library
yarn storybook

# Terminal 2: Main App Development
cd packages/main-app
yarn dev

# Or use root script for concurrent development
yarn dev
```

### **Hot Module Replacement (HMR)**
```javascript
// vite.config.js (UI Library)
export default defineConfig({
  server: {
    port: 6006,
    hmr: {
      overlay: true
    }
  },
  build: {
    watch: {},
    emptyOutDir: false
  }
});

// vite.config.js (Main App)
export default defineConfig({
  server: {
    port: 3000,
    hmr: {
      overlay: true
    }
  },
  optimizeDeps: {
    include: ['@quietspace/ui-library']
  }
});
```

### **Development Tools Configuration**
```javascript
// .eslintrc.js
module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true
  },
  extends: [
    '@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended'
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'react', 'react-hooks'],
  rules: {
    'react/react-in-jsx-scope': 'error',
    'react/jsx-uses-react': 'error',
    '@typescript-eslint/no-unused-vars': 'error',
    'prefer-const': 'error'
  },
  settings: {
    react: {
      version: 'detect'
    }
  }
};
```

---

## 🧪 Testing Strategy

### **UI Library Testing**
```javascript
// packages/ui-library/jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleNameMapping: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy'
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.stories.{ts,tsx}',
    '!src/**/*.d.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{ts,tsx}',
    '<rootDir>/src/**/*.{test,spec}.{ts,tsx}'
  ]
};
```

### **Component Testing with Storybook**
```typescript
// packages/ui-library/src/atoms/Button/Button.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('renders with default props', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies variant classes correctly', () => {
    render(<Button variant="danger">Danger</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn-danger');
  });
});
```

### **Integration Testing**
```typescript
// packages/main-app/src/__tests__/integration/ui-library.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Button, Input } from '@quietspace/ui-library';

describe('UI Library Integration', () => {
  it('should import and render components correctly', () => {
    const TestComponent = () => (
      <div>
        <Button variant="primary">Test Button</Button>
        <Input placeholder="Test Input" />
      </div>
    );

    render(<TestComponent />);
    
    expect(screen.getByRole('button')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Test Input')).toBeInTheDocument();
  });

  it('should handle theme integration', () => {
    const theme = {
      colors: { brand: { 500: '#007bff' } },
      spacing: { md: '16px' }
    };

    render(<Button theme={theme} variant="primary">Themed Button</Button>);
    
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({
      backgroundColor: '#007bff'
    });
  });
});
```

---

## 🔄 Continuous Integration

### **GitHub Actions Workflow**
```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install:all

      - name: Type check
        run: yarn workspaces run type-check

      - name: Lint code
        run: yarn workspaces run lint

      - name: Run tests
        run: yarn workspaces run test:coverage

      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          file: ./packages/ui-library/coverage/lcov.info
          flags: ui-library

  build-ui-library:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18.x'
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install:all

      - name: Build UI library
        run: yarn ui:build

      - name: Build Storybook
        run: yarn ui:build-storybook

      - name: Upload UI library artifacts
        uses: actions/upload-artifact@v3
        with:
          name: ui-library-dist
          path: packages/ui-library/dist/

  build-main-app:
    needs: [test, build-ui-library]
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18.x'
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install:all

      - name: Download UI library artifacts
        uses: actions/download-artifact@v3
        with:
          name: ui-library-dist
          path: packages/ui-library/dist/

      - name: Build main app
        run: yarn main-app:build

      - name: Upload main app artifacts
        uses: actions/upload-artifact@v3
        with:
          name: main-app-dist
          path: packages/main-app/dist/

  deploy:
    needs: [build-main-app]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Download artifacts
        uses: actions/download-artifact@v3
        with:
          path: packages/main-app/dist

      - name: Deploy to production
        run: |
          echo "Deploying to production..."
          # Add deployment commands here
```

### **Quality Gates**
```yaml
# .github/workflows/quality-gates.yml
name: Quality Gates

on:
  pull_request:
    branches: [main]

jobs:
  bundle-size:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18.x'
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install:all

      - name: Build and analyze bundle
        run: |
          yarn build
          npx bundlesize

      - name: Comment PR with bundle size
        uses: actions/github-script@v6
        with:
          script: |
            const bundleSize = require('./bundlesize.json');
            const comment = `
            ## Bundle Size Analysis
            - Main bundle: ${bundleSize.main}
            - Vendor bundle: ${bundleSize.vendor}
            - Total: ${bundleSize.total}
            `;
            
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: comment
            });
          github-token: ${{ secrets.GITHUB_TOKEN }}

  accessibility:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18.x'
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install:all

      - name: Build application
        run: yarn build

      - name: Run accessibility tests
        run: |
          yarn add -D @axe-core/cli
          npx axe --include "iframe" dist/index.html

      - name: Upload accessibility report
        uses: actions/upload-artifact@v3
        with:
          name: accessibility-report
          path: axe-report.json
```

---

## 🚀 Deployment Pipeline

### **Staging Deployment**
```yaml
# .github/workflows/deploy-staging.yml
name: Deploy to Staging

on:
  push:
    branches: [develop]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18.x'
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install:all

      - name: Build application
        run: yarn build

      - name: Deploy to staging
        run: |
          echo "Deploying to staging environment..."
          # Add staging deployment commands
          # Example: AWS S3, Netlify, Vercel, etc.

      - name: Run smoke tests
        run: |
          echo "Running smoke tests on staging..."
          # Add smoke test commands
```

### **Production Deployment**
```yaml
# .github/workflows/deploy-production.yml
name: Deploy to Production

on:
  push:
    tags: ['v*']

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18.x'
          cache: 'yarn'

      - name: Install dependencies
        run: yarn install:all

      - name: Build application
        run: yarn build

      - name: Create release
        uses: actions/create-release@v1
        with:
          tag_name: ${{ github.ref_name }}
          release_name: Release ${{ github.ref_name }}
          draft: false
          prerelease: false

      - name: Deploy to production
        run: |
          echo "Deploying to production..."
          # Add production deployment commands

      - name: Notify teams
        run: |
          echo "Notifying team of deployment..."
          # Add notification commands (Slack, Teams, etc.)
```

### **Environment Configuration**
```javascript
// vite.config.js (environment-specific)
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  // Load environment variables
  const env = loadEnv(mode, '', '');
  
  return {
    build: {
      outDir: `dist-${env.VITE_APP_ENV}`,
      sourcemap: env.VITE_APP_ENV === 'development'
    },
    define: {
      __APP_ENV__: JSON.stringify(env.VITE_APP_ENV),
      __API_URL__: JSON.stringify(env.VITE_API_URL),
      __UI_LIBRARY_URL__: JSON.stringify(env.VITE_UI_LIBRARY_URL)
    }
  };
});
```

---

## 📊 Quality Gates and Monitoring

### **Pre-commit Hooks**
```json
// package.json (root)
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged && yarn workspaces run test:changed",
      "pre-push": "yarn type-check && yarn test && yarn build"
    }
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "prettier --write",
      "jest --bail --findRelatedTests --passWithNoTests"
    ]
  }
}
```

### **Test Coverage Requirements**
```javascript
// jest.config.js (root)
module.exports = {
  projects: [
    '<rootDir>/packages/ui-library',
    '<rootDir>/packages/main-app'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },
  collectCoverageFrom: [
    'packages/*/src/**/*.{ts,tsx}',
    '!packages/*/src/**/*.stories.{ts,tsx}',
    '!packages/*/src/**/*.d.ts'
  ]
};
```

### **Bundle Size Budget**
```javascript
// scripts/bundle-budget.js
const fs = require('fs');
const path = require('path');

const BUDGETS = {
  main: {
    maxSize: '300kb',
    maxAssetSize: '100kb'
  },
  vendor: {
    maxSize: '500kb'
  },
  uiLibrary: {
    maxSize: '200kb'
  }
};

const checkBundleBudget = () => {
  const statsPath = path.join(__dirname, '../dist/stats.json');
  const stats = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
  
  Object.entries(BUDGETS).forEach(([chunk, budget]) => {
    const chunkStats = stats.assets.find(asset => asset.name === chunk);
    if (chunkStats && chunkStats.size > budget.maxSize) {
      console.error(`❌ ${chunk} bundle size exceeds budget: ${chunkStats.size} > ${budget.maxSize}`);
      process.exit(1);
    }
  });
};

checkBundleBudget();
```

### **Performance Monitoring**
```typescript
// src/utils/monitoring.ts
export const reportWebVitals = (metric: any) => {
  // Send to analytics service
  if (process.env.NODE_ENV === 'production') {
    fetch('/api/analytics/web-vitals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(metric)
    });
  }
};

// src/main.tsx
import { reportWebVitals } from './utils/monitoring';

// Report web vitals
reportWebVitals(onPerfEntry);
```

---

## 🛠️ Development Tools and Scripts

### **Development Scripts**
```json
// package.json (root)
{
  "scripts": {
    "dev": "concurrently \"yarn ui:storybook\" \"yarn main-app:dev\"",
    "dev:ui": "cd packages/ui-library && yarn storybook",
    "dev:app": "cd packages/main-app && yarn dev",
    "build": "yarn ui:build && yarn main-app:build",
    "test": "yarn workspaces run test",
    "test:watch": "yarn workspaces run test:watch",
    "test:coverage": "yarn workspaces run test:coverage",
    "lint": "yarn workspaces run lint",
    "lint:fix": "yarn workspaces run lint:fix",
    "type-check": "yarn workspaces run type-check",
    "clean": "yarn workspaces run clean && rm -rf node_modules",
    "fresh": "yarn clean && yarn install:all",
    "analyze": "yarn build && npx vite-bundle-analyzer dist/static/js",
    "storybook": "yarn ui:storybook",
    "build-storybook": "yarn ui:build-storybook"
  }
}
```

### **Utility Scripts**
```javascript
// scripts/check-dependencies.js
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const checkDependencies = () => {
  const packagePaths = [
    'packages/ui-library/package.json',
    'packages/main-app/package.json'
  ];

  packagePaths.forEach(pkgPath => {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    const dependencies = { ...pkg.dependencies, ...pkg.devDependencies };
    
    Object.entries(dependencies).forEach(([name, version]) => {
      try {
        execSync(`npm list ${name}`, { stdio: 'ignore' });
        console.log(`✅ ${name}@${version} is available`);
      } catch (error) {
        console.error(`❌ ${name}@${version} is not installed`);
      }
    });
  });
};

checkDependencies();
```

---

## 📋 Development Workflow Checklist

### **Setup Phase**
- [ ] Monorepo structure configured
- [ ] Yarn workspaces set up
- [ ] Development scripts configured
- [ ] Git hooks installed
- [ ] IDE settings configured

### **Development Phase**
- [ ] Hot module replacement working
- [ ] Storybook running for UI library
- [ ] Main app development server running
- [ ] TypeScript compilation successful
- [ ] Linting and formatting working

### **Testing Phase**
- [ ] Unit tests passing
- [ ] Integration tests passing
- [ ] Coverage thresholds met
- [ ] Accessibility tests passing
- [ ] Performance tests within budget

### **Build Phase**
- [ ] UI library building successfully
- [ ] Main app building successfully
- [ ] Bundle size within budget
- [ ] Tree shaking working
- [ ] Assets optimized

### **Deployment Phase**
- [ ] Staging deployment successful
- [ ] Production deployment successful
- [ ] Smoke tests passing
- [ ] Monitoring configured
- [ ] Rollback plan ready

---

## 🎯 Best Practices

### **Code Quality**
- Use TypeScript for type safety
- Follow ESLint rules consistently
- Write comprehensive tests
- Review code before committing
- Use meaningful commit messages

### **Performance**
- Implement lazy loading for heavy components
- Use React.memo/PureComponent appropriately
- Optimize bundle size with tree shaking
- Monitor and analyze bundle regularly
- Set performance budgets

### **Collaboration**
- Use feature branches for development
- Create pull requests for review
- Provide clear descriptions in PRs
- Respond to code review feedback
- Keep documentation up to date

### **Security**
- Keep dependencies updated
- Use environment variables for secrets
- Implement proper authentication
- Validate user inputs
- Follow security best practices

---

**Last Updated**: February 18, 2026  
**Version**: 1.0.0  
**Target**: Development Workflow and CI/CD  
**Integration**: UI Library Modularization
