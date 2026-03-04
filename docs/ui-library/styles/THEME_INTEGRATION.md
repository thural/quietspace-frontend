# Theme Integration

## 🎯 Overview

This document covers how to integrate and use the QuietSpace design system and theme tokens throughout the UI Library components.

## 🎨 Design Token System

### Theme Tokens Structure
```typescript
interface ThemeTokens {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    danger: string;
    neutral: string;
    background: string;
    surface: string;
    onPrimary: string;
    onSecondary: string;
    // ... more color tokens
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    // ... more spacing tokens
  };
  typography: {
    fontFamily: string;
    fontSize: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      // ... more font sizes
    };
    fontWeight: {
      light: number;
      normal: number;
      medium: number;
      bold: number;
    };
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
    full: string;
  };
  // ... more token categories
}
```

## 🔧 Theme Integration Patterns

### Component Theme Usage
```typescript
import type { ThemeTokens } from '@quiet-space/core-theming';

interface IThemedComponentProps extends IBaseComponentProps {
  theme?: ThemeTokens;
}

export class ThemedComponent extends BaseClassComponent<IThemedComponentProps> {
  protected override renderContent(): React.ReactNode {
    const { theme } = this.props;
    const styles = createComponentStyles(theme);
    
    return (
      <div className={styles.container}>
        {/* Component content */}
      </div>
    );
  }
}
```

### Style Function with Theme
```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

export const createComponentStyles = (theme: ThemeTokens) => ({
  container: css`
    padding: ${theme.spacing.md};
    background-color: ${theme.colors.surface};
    border-radius: ${theme.borderRadius.md};
    font-family: ${theme.typography.fontFamily};
  `,
  title: css`
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.primary};
  `
});
```

## 🎯 Theme Best Practices

1. **Always Use Theme Tokens**: Never hardcode colors, spacing, or typography
2. **Provide Theme Fallbacks**: Handle cases where theme is not provided
3. **Consistent Token Usage**: Use the same tokens for similar purposes across components
4. **Theme-Aware Components**: Design components to work with any theme
5. **Responsive Tokens**: Use responsive design tokens when available

## 📚 Related Documentation

- [Style Architecture](./STYLE_ARCHITECTURE.md) - Overall styling patterns
- [Component Design Principles](../guidelines/COMPONENT_DESIGN_PRINCIPLES.md) - Design principles
- [Atomic Design Patterns](../patterns/ATOMIC_DESIGN_PATTERNS.md) - Component patterns

---

*This documentation is currently being expanded. Check back soon for comprehensive theme integration guidelines.*
