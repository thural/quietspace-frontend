# Theme Usage Guide

## Overview

This guide provides comprehensive instructions for using theme tokens and utility functions in the UI library to ensure consistent styling across all components.

## 🎯 Core Principles

1. **@emotion/css Only**: All styling must use @emotion/css exclusively. @emotion/react has been eliminated.
2. **Theme Exclusive Values**: All style property values must come exclusively from the theme object (ThemeTokens)
3. **No Fallbacks**: Never provide fallback values in styles - theme values are required
4. **No Theme Defaults**: Do not use THEME_DEFAULTS or any default theme objects
5. **Dependency Injection**: Theme object must be passed through component props to style methods/functions
6. **No Direct Imports**: Style files must not directly import theme objects
7. **No Inline Styles**: Components must not use inline style props - use CSS classes instead
8. **Strict Function Signatures**: All style functions must follow `(theme: ThemeTokens): string` pattern

## 🛠️ Utility Functions

### Spacing Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates spacing styles for component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getSpacingStyles = (theme: ThemeTokens) => css`
  padding: ${getSpacing(theme, 'md')};
  margin: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'lg')};
`;

// ❌ Incorrect - Wrong function signature, fallback values
const styles = (theme?: ThemeTokens) => css`
  padding: ${getSpacing(theme, 'md') || '16px'}; // No fallbacks allowed
`;
```

### Color Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates color styles for button component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getButtonStyles = (theme: ThemeTokens) => css`
  background-color: ${getColor(theme, 'primary')};
  color: ${getColor(theme, 'text.primary')};
  border-color: ${getColor(theme, 'border.medium')};
`;

// ❌ Incorrect - Wrong signature, fallbacks, hard-coded values
const styles = (theme?: ThemeTokens) => css`
  background-color: ${getColor(theme, 'primary') || '#007bff'}; // No fallbacks
  color: '#212529'; // No hard-coded values
  border-color: ${getColor(theme, 'border.medium') || '#ced4da'}; // No fallbacks
`;
```

### Typography Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates typography styles for text component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getTextStyles = (theme: ThemeTokens) => css`
  font-size: ${getTypography(theme, 'fontSize.md')};
  font-weight: ${getTypography(theme, 'fontWeight.bold')};
  line-height: ${getTypography(theme, 'lineHeight.normal')};
`;

// ❌ Incorrect - Wrong signature, fallbacks, hard-coded values
const styles = (theme?: ThemeTokens) => css`
  font-size: ${getTypography(theme, 'fontSize.md') || '1rem'}; // No fallbacks
  font-weight: 700; // No hard-coded values
  line-height: ${getTypography(theme, 'lineHeight.normal') || 1.5}; // No fallbacks
`;
```

### Border Radius Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates border radius styles for card component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getCardStyles = (theme: ThemeTokens) => css`
  border-radius: ${getRadius(theme, 'md')};
  border-top-left-radius: ${getRadius(theme, 'full')};
`;

// ❌ Incorrect - Wrong signature, fallbacks, hard-coded values
const styles = (theme?: ThemeTokens) => css`
  border-radius: ${getRadius(theme, 'md') || '0.375rem'}; // No fallbacks
  border-top-left-radius: '50px'; // No hard-coded values
`;
```

### Border Width Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates border styles for input component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getInputStyles = (theme: ThemeTokens) => css`
  border-width: ${getBorderWidth(theme, 'sm')};
  border: ${getBorderWidth(theme, 'md')} solid ${getColor(theme, 'border.light')};
`;

// ❌ Incorrect - Wrong signature, fallbacks, hard-coded values
const styles = (theme?: ThemeTokens) => css`
  border-width: ${getBorderWidth(theme, 'sm') || '2px'}; // No fallbacks
  border: '2px solid #dee2e6'; // No hard-coded values
`;
```

### Shadow Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates shadow styles for elevated component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getShadowStyles = (theme: ThemeTokens) => css`
  box-shadow: ${getShadow(theme, 'md')};
  box-shadow: ${getShadow(theme, 'sm')} 0 0 0 2px ${getColor(theme, 'brand.500')};
`;

// ❌ Incorrect - Wrong signature, fallbacks, hard-coded values
const styles = (theme?: ThemeTokens) => css`
  box-shadow: ${getShadow(theme, 'md') || '0 4px 6px -1px rgba(0, 0, 0, 0.07)'}; // No fallbacks
  box-shadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05) 0 0 0 2px #007bff'; // No hard-coded values
`;
```

### Transition Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates transition styles for animated component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getAnimatedStyles = (theme: ThemeTokens) => css`
  transition: ${getTransition(theme, 'all', 'normal', 'ease')};
  transition: opacity ${getTransition(theme, 'duration.fast', 'ease')};
`;

// ❌ Incorrect - Wrong signature, fallbacks, hard-coded values
const styles = (theme?: ThemeTokens) => css`
  transition: ${getTransition(theme, 'all', 'normal', 'ease') || 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)'}; // No fallbacks
  transition: 'opacity 150ms ease'; // No hard-coded values
`;
```

### Breakpoint Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates responsive styles for component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${getBreakpoint(theme, 'sm')}) {
    flex-direction: column;
  }
`;

// ❌ Incorrect - Wrong signature, hard-coded values
const styles = (theme?: ThemeTokens) => css`
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;
```

### Component Size Utilities

```typescript
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates size styles for avatar component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getAvatarStyles = (theme: ThemeTokens) => css`
  width: ${getComponentSize(theme, 'avatar', 'md')};
  height: ${getComponentSize(theme, 'avatar', 'md')};
`;

/**
 * Creates size styles for modal component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getModalStyles = (theme: ThemeTokens) => css`
  max-width: ${getComponentSize(theme, 'modal', 'large').maxWidth};
  width: ${getComponentSize(theme, 'modal', 'large').width};
`;

// ❌ Incorrect - Wrong signature, hard-coded values
const avatarSize = '40px'; // No hard-coded values
const modalSize = { maxWidth: '800px', width: '90%' }; // No hard-coded values
```

## 🎨 @emotion/css Integration

### Using @emotion/css (Standard Pattern)

All styling must use @emotion/css exclusively. The @emotion/react library has been eliminated:

```typescript
// MyComponent.styles.js
/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base styles for ComponentName using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getBaseStyle = (theme: ThemeTokens) => css`
  background-color: ${getColor(theme, 'background.primary')};
  color: ${getColor(theme, 'text.primary')};
  padding: ${getSpacing(theme, 'md')};
  border-radius: ${getRadius(theme, 'md')};
`;
```

### ❌ Eliminated Patterns

```typescript
// DO NOT USE - @emotion/react eliminated
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

// DO NOT USE - styled-components eliminated
import styled from 'styled-components';

// DO NOT USE - THEME_DEFAULTS eliminated
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

// DO NOT USE - Fallback values eliminated
const styles = (theme?: ThemeTokens) => css`
  padding: ${theme?.spacing?.md || THEME_DEFAULTS.spacing.md}; // ❌ NO
`;

// DO NOT USE - Style functions declared in components
// ❌ WRONG - Never declare style functions in component files
const MyComponent = ({ theme }) => {
  const getStyles = (theme) => css`...`; // ❌ NEVER DO THIS
  return <div className={getStyles(theme)}>Content</div>;
};
```

### Using with React Components

```typescript
import React from 'react';
import { getBaseStyle } from './MyComponent.styles';

interface MyComponentProps {
  theme: ThemeTokens;
  className?: string;
  children?: React.ReactNode;
}

function MyComponent({ theme, className, children }: MyComponentProps) {
  return (
    <div className={`${getBaseStyle(theme)} ${className || ''}`}>
      {children}
    </div>
  );
}

export default MyComponent;
```

## 📋 Theme Token Reference

### Available Spacing Tokens

- `xs`: 4px
- `sm`: 8px  
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `xxl`: 48px
- `3xl`: 64px
- `4xl`: 96px
- `5xl`: 128px
- `6xl`: 192px

### Available Color Tokens

#### Primary Colors
- `primary`: Main brand color
- `secondary`: Secondary brand color
- `success`: Success state color
- `danger`: Error/danger state color
- `warning`: Warning state color
- `info`: Information state color

#### Semantic Colors
- `text.primary`: Primary text color
- `text.secondary`: Secondary text color
- `background.primary`: Primary background
- `background.secondary`: Secondary background
- `border.light`: Light border color
- `border.medium`: Medium border color
- `border.dark`: Dark border color
- `semantic.error`: Error state color
- `semantic.overlay`: Overlay/background color

#### Brand Colors
- `brand.500`: Primary brand color
- `brand.200`: Light brand variant

### Available Radius Tokens

- `none`: No border radius
- `sm`: Small border radius (0.125rem)
- `md`: Medium border radius (0.375rem)
- `lg`: Large border radius (0.5rem)
- `xl`: Extra large border radius (0.75rem)
- `full`: Full circle (50px)
- `round`: Round (50px)

### Available Breakpoint Tokens

- `xs`: 480px
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Available Component Sizes

#### Avatar Sizes
- `xs`: 24px
- `sm`: 32px
- `md`: 40px
- `lg`: 48px

#### Modal Sizes
- `small`: { maxWidth: '400px', width: '90%' }
- `medium`: { maxWidth: '600px', width: '90%' }
- `large`: { maxWidth: '800px', width: '90%' }
- `fullscreen`: { maxWidth: '100%', width: '100%', height: '100%' }

#### Message Card Sizes
- `maxWidth`: 200px

## ⚠️ Migration Guide

### Converting Hard-coded Values

1. **Identify Hard-coded Values**: Use the validation script to find hard-coded values
2. **Map to Theme Tokens**: Find corresponding theme tokens
3. **Replace with Utilities**: Use appropriate utility functions
4. **Test Thoroughly**: Ensure visual consistency
5. **Update Documentation**: Document any new tokens used

### Common Patterns

| Hard-coded Value | Theme Token | Utility Function |
|----------------|-------------|------------------|
| `#007bff` | `colors.primary` | `getColor(theme, 'primary')` |
| `16px` | `spacing.md` | `getSpacing(theme, 'md')` |
| `0.375rem` | `radius.md` | `getRadius(theme, 'md')` |
| `768px` | `breakpoints.sm` | `getBreakpoint(theme, 'sm')` |
| `1rem` | `typography.fontSize.md` | `getTypography(theme, 'fontSize.md')` |
| `2px` | `border.md` | `getBorderWidth(theme, 'md')` |

## 🧪 Testing

### Running Validation

```bash
# Validate theme compliance
node scripts/validate-theme-usage.cjs

# Run tests
yarn test -- theme-compliance
```

### ESLint Rules

The following ESLint rules are configured to prevent hard-coded values:

- `no-hard-coded-pixels`: Prevents hard-coded pixel values
- `no-hard-coded-colors`: Prevents hard-coded hex colors
- `no-hard-coded-rgba`: Prevents hard-coded rgba values
- `no-hard-coded-rem`: Prevents hard-coded rem values
- `require-spacing-utility`: Requires getSpacing for margin/padding
- `require-border-utility`: Requires getBorderWidth for borders
- `no-hard-coded-transitions`: Prevents hard-coded transitions

## 📚 Best Practices

1. **Theme Exclusive Values**: All style property values must come exclusively from the theme object
2. **Dependency Injection**: Always pass theme through component props to style methods/functions
3. **No Direct Imports**: Never directly import theme objects in style files
4. **No Fallbacks**: Never provide fallback values - theme values are required
5. **No Theme Defaults**: Do not use THEME_DEFAULTS or any default theme objects
6. **Consistent Patterns**: Follow established patterns for theme dependency injection
7. **Responsive Design**: Use breakpoint utilities for media queries
8. **Semantic Colors**: Use semantic color tokens for states (error, success, etc.)
9. **Component Sizes**: Use component-specific size tokens when available
10. **Documentation**: Document any new theme tokens or utilities

## 🔧 Troubleshooting

### Common Issues

**Issue**: Theme values not applying
**Solution**: Ensure theme prop is passed to component and utility functions

**Issue**: TypeScript errors with theme utilities
**Solution**: Check that theme object matches EnhancedTheme interface

**Issue**: Fallback values not working
**Solution**: Verify utility function has proper fallback logic

**Issue**: Responsive styles not working
**Solution**: Use getBreakpoint utility instead of hard-coded values

## 📞 Support

For questions or issues with theme compliance:
1. Check this documentation
2. Run validation script
3. Review existing components for patterns
4. Consult the theme token reference
5. Contact the design system team

---

*This guide ensures consistent, maintainable, and scalable theming across the UI library.*
