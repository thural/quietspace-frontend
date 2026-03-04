# Style Architecture

## 🎯 Overview

This document outlines the styling architecture and patterns used throughout the QuietSpace UI Library.

## 🏗️ Style Organization

### File Structure
```
src/
├── atoms/
│   └── ComponentName/
│       ├── styles/
│       │   ├── ComponentName.styles.ts
│       │   └── index.ts
│       └── ComponentName.tsx
├── molecules/
│   └── ComponentName/
│       ├── styles/
│       │   ├── ComponentName.styles.ts
│       │   └── index.ts
│       └── ComponentName.tsx
└── organisms/
    └── ComponentName/
        ├── styles/
        │   ├── ComponentName.styles.ts
        │   └── index.ts
        └── ComponentName.tsx
```

## 🎨 Style Patterns

### Component Styles
```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

export const createComponentStyles = (theme: ThemeTokens) => ({
  container: css`
    display: flex;
    align-items: center;
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border-radius: ${theme.borderRadius.md};
  `,
  variants: {
    primary: css`
      background-color: ${theme.colors.primary};
      color: ${theme.colors.onPrimary};
    `,
    secondary: css`
      background-color: ${theme.colors.secondary};
      color: ${theme.colors.onSecondary};
    `
  },
  sizes: {
    sm: css`
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
    `,
    md: css`
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.md};
    `,
    lg: css`
      padding: ${theme.spacing.md} ${theme.spacing.lg};
      font-size: ${theme.typography.fontSize.lg};
    `
  }
});
```

## 🎯 Best Practices

1. **Use Design Tokens**: Always use theme tokens for consistency
2. **Create Reusable Style Functions**: Build style functions that can be reused
3. **Support Multiple Variants**: Provide different visual variants
4. **Ensure Responsive Design**: Use responsive breakpoints
5. **Follow Naming Conventions**: Use consistent naming for style classes

## 📚 Related Documentation

- [Component Design Principles](../guidelines/COMPONENT_DESIGN_PRINCIPLES.md) - Overall design principles
- [Theme Integration](./THEME_INTEGRATION.md) - Design token usage
- [Atomic Design Patterns](../patterns/ATOMIC_DESIGN_PATTERNS.md) - Component hierarchy

---

*This documentation is currently being expanded. Check back soon for comprehensive style architecture guidelines.*
