# Direct Theme Access Migration Guide

## Overview

The QuietSpace Frontend theme system has been updated to eliminate utility functions in favor of direct theme property access. This change provides better type safety, performance, and developer experience.

## Breaking Changes

### Removed Utility Functions
The following utility functions have been **removed** from `@quiet-space/core-theming`:

```typescript
// ❌ REMOVED - Do not use
import { 
  getSpacing, 
  getColor, 
  getTypography, 
  getRadius, 
  getBorderWidth 
} from '@quiet-space/core-theming';
```

### New Direct Access Pattern
Use direct property access with fallback values instead:

```typescript
// ✅ NEW - Use this pattern
import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

export const ComponentStyles = (theme?: OptionalTheme) => css`
  padding: ${theme?.spacing?.md || THEME_DEFAULTS.spacing.md};
  color: ${theme?.colors?.text?.primary || THEME_DEFAULTS.colors.text.primary};
  font-size: ${theme?.typography?.fontSize?.base || THEME_DEFAULTS.typography.fontSize.base};
  border-radius: ${theme?.radius?.md || THEME_DEFAULTS.radius.md};
  border: ${theme?.border?.sm || THEME_DEFAULTS.border.sm} solid ${theme?.colors?.border?.medium || THEME_DEFAULTS.colors.border.medium};
`;
```

## Migration Patterns

### 1. Spacing Values

**Before:**
```typescript
import { getSpacing } from '@quiet-space/core-theming';

const styles = css`
  padding: ${getSpacing(theme, 'md')};
  margin: ${getSpacing(theme, 'lg')};
`;
```

**After:**
```typescript
import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

const styles = (theme?: OptionalTheme) => css`
  padding: ${theme?.spacing?.md || THEME_DEFAULTS.spacing.md};
  margin: ${theme?.spacing?.lg || THEME_DEFAULTS.spacing.lg};
`;
```

### 2. Color Values

**Before:**
```typescript
import { getColor } from '@quiet-space/core-theming';

const styles = css`
  color: ${getColor(theme, 'text.primary')};
  background: ${getColor(theme, 'background.primary')};
  border-color: ${getColor(theme, 'border.medium')};
`;
```

**After:**
```typescript
import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

const styles = (theme?: OptionalTheme) => css`
  color: ${theme?.colors?.text?.primary || THEME_DEFAULTS.colors.text.primary};
  background: ${theme?.colors?.background?.primary || THEME_DEFAULTS.colors.background.primary};
  border-color: ${theme?.colors?.border?.medium || THEME_DEFAULTS.colors.border.medium};
`;
```

### 3. Typography Values

**Before:**
```typescript
import { getTypography } from '@quiet-space/core-theming';

const styles = css`
  font-size: ${getTypography(theme, 'fontSize.base')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
`;
```

**After:**
```typescript
import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

const styles = (theme?: OptionalTheme) => css`
  font-size: ${theme?.typography?.fontSize?.base || THEME_DEFAULTS.typography.fontSize.base};
  font-weight: ${theme?.typography?.fontWeight?.medium || THEME_DEFAULTS.typography.fontWeight.medium};
`;
```

### 4. Border and Radius Values

**Before:**
```typescript
import { getRadius, getBorderWidth } from '@quiet-space/core-theming';

const styles = css`
  border-radius: ${getRadius(theme, 'md')};
  border: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.medium')};
`;
```

**After:**
```typescript
import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

const styles = (theme?: OptionalTheme) => css`
  border-radius: ${theme?.radius?.md || THEME_DEFAULTS.radius.md};
  border: ${theme?.border?.sm || THEME_DEFAULTS.border.sm} solid ${theme?.colors?.border?.medium || THEME_DEFAULTS.colors.border.medium};
`;
```

## Helper Functions for Better DX

For components that need frequent theme access, you can create local helpers:

```typescript
import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

export const createComponentStyles = (theme: OptionalTheme) => {
  const spacing = (key: keyof typeof THEME_DEFAULTS.spacing) => 
    theme?.spacing?.[key] || THEME_DEFAULTS.spacing[key];
    
  const color = (path: keyof typeof THEME_DEFAULTS.colors) => 
    theme?.colors?.[path] || THEME_DEFAULTS.colors[path];
    
  const typography = (path: keyof typeof THEME_DEFAULTS.typography) => 
    theme?.typography?.[path] || THEME_DEFAULTS.typography[path];

  return css`
    padding: ${spacing('md')};
    color: ${color('text').primary};
    font-size: ${typography('fontSize').base};
    border-radius: ${theme?.radius?.md || THEME_DEFAULTS.radius.md};
  `;
};
```

## Available Theme Properties

### Spacing
```typescript
theme?.spacing?.xs | sm | md | lg | xl | xxl | '3xl' | '4xl' | '5xl' | '6xl'
```

### Colors
```typescript
theme?.colors?.text?.primary | secondary | tertiary | inverse
theme?.colors?.background?.primary | secondary | tertiary | overlay | transparent
theme?.colors?.border?.light | medium | dark
theme?.colors?.semantic?.error | success | warning | info
theme?.colors?.brand?.50 | 100 | 200 | ... | 950
theme?.colors?.neutral?.50 | 100 | 200 | ... | 950
```

### Typography
```typescript
theme?.typography?.fontSize?.xs | sm | base | lg | xl | '2xl' | '3xl' | '4xl' | '5xl' | '6xl'
theme?.typography?.fontWeight?.thin | extralight | light | normal | medium | semibold | bold | extrabold | black
theme?.typography?.fontFamily?.sans | serif | mono
theme?.typography?.lineHeight?.tight | snug | normal | relaxed | loose
theme?.typography?.letterSpacing?.tighter | tight | normal | wide | wider | widest
```

### Radius
```typescript
theme?.radius?.none | sm | md | lg | xl | full | round
```

### Border
```typescript
theme?.border?.none | hairline | xs | sm | md | lg | xl | '2xl'
```

### Shadows
```typescript
theme?.shadows?.sm | md | lg | xl | '2xl' | inner
```

### Breakpoints
```typescript
theme?.breakpoints?.xs | sm | md | lg | xl | '2xl'
```

## Benefits of Direct Access

### 1. Type Safety
- **100% TypeScript type checking** - no more `as any` assertions
- **Compile-time error detection** for invalid properties
- **Better IDE support** with full autocomplete

### 2. Performance
- **Zero function call overhead** - direct property access
- **No string parsing** - eliminate runtime path resolution
- **Smaller bundle size** - remove utility functions

### 3. Developer Experience
- **Consistent patterns** - single way to access theme values
- **Clear fallbacks** - centralized default values
- **Better debugging** - direct property access

### 4. Maintainability
- **Simpler codebase** - remove abstraction layer
- **Centralized defaults** - single source for fallback values
- **Easier testing** - direct property access

## Migration Checklist

- [ ] Remove imports of `getSpacing`, `getColor`, `getTypography`, `getRadius`, `getBorderWidth`
- [ ] Add import of `THEME_DEFAULTS` and `OptionalTheme` from `@quiet-space/core-theming`
- [ ] Update function signatures from `(theme: any)` to `(theme?: OptionalTheme)`
- [ ] Replace utility function calls with direct property access
- [ ] Add fallback values using `THEME_DEFAULTS`
- [ ] Test components with theme switching
- [ ] Verify all styling works correctly

## Common Issues and Solutions

### Issue: TypeScript errors for missing properties
**Solution:** Ensure you're accessing the correct nested properties and using proper fallbacks.

### Issue: Theme switching not working
**Solution:** Make sure your component accepts `theme?: OptionalTheme` and uses optional chaining (`?.`).

### Issue: Bundle size increased
**Solution:** This should reduce bundle size. If it increased, check for unused imports.

## Support

For questions about this migration, please:
1. Check the example file: `src/examples/DirectThemeAccessExample.ts`
2. Review the theme defaults: `src/constants/themeDefaults.ts`
3. Consult the theme helpers: `src/types/themeHelpers.ts`

---

**Status**: ✅ **Ready for Implementation**  
**Impact**: 🚀 **Major improvement in type safety and performance**  
**Effort**: ⏱️ **30-60 minutes per component file**  
**Priority**: 🔥 **High - Required for all theme usage**
