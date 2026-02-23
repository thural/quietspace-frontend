# Complete @emotion/css Refactoring Migration Guide

## Current State Analysis

### Dependencies to Eliminate
- **@emotion/react**: 52 files still using this dependency
- **styled-components**: 2 files with references (emotion-utils.ts, SearchBar.styles.ts)
- **react-jss**: 0 files (already eliminated)
- **THEME_DEFAULTS**: 2 files using fallbacks instead of direct ThemeTokens

### Dependencies to Keep
- **@emotion/css**: 112 files already using this (primary styling system)
- **ThemeTokens object**: Centralized theme from @quiet-space/core-theming

### Issues to Address
1. **52 files** still importing from @emotion/react
2. **2 files** using THEME_DEFAULTS fallbacks instead of direct ThemeTokens
3. **2 files** with styled-components references
4. **Inline styles** in some components (need verification)
5. **Deprecated code** that needs removal

## Implementation Strategy

### Phase 1: Complete @emotion/react Migration (52 files)

#### 1.1 Identify and Categorize Remaining Files
```bash
# Get complete list of files using @emotion/react
find packages/ui-library/src -name "*.ts" -exec grep -l "@emotion/react" {} \;
```

#### 1.2 Apply Standard Refactoring Pattern
Convert all files from @emotion/react to @emotion/css using established pattern:

```typescript
// BEFORE
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

export const createStyles = (theme: ThemeTokens) => css`
  // styles
`;

// AFTER
/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import classNames from 'classnames';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base styles for component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS class name for styling
 */
export const getBaseStyle = (theme: ThemeTokens) => css`
  // styles
`;

// Component usage
const MyComponent = ({ theme, className, children }) => {
  return (
    <div className={`${getBaseStyle(theme)} ${className || ''}`}>
      {children}
    </div>
  );
};
```

#### 1.3 Remove THEME_DEFAULTS Usage
Update files to use direct ThemeTokens without fallbacks:

```typescript
// BEFORE
export const createStyles = (theme?: ThemeTokens) => {
  const currentTheme = theme || THEME_DEFAULTS;
  return css`...${currentTheme.colors.primary}...`;
};

// AFTER
export const getBaseStyle = (theme: ThemeTokens) => {
  return css`...${theme.colors.primary}...`;
};
```

#### 1.3 Remove THEME_DEFAULTS Usage
Update files to use direct ThemeTokens without fallbacks:

```typescript
// BEFORE
export const createStyles = (theme?: ThemeTokens) => {
  const currentTheme = theme || THEME_DEFAULTS;
  return css`...${currentTheme.colors.primary}...`;
};

// AFTER
export const createStyles = (theme: ThemeTokens): string => {
  return css`...${theme.colors.primary}...`;
};
```

### Phase 2: Eliminate styled-components References

#### 2.1 Update emotion-utils.ts
Remove styled-components conversion utilities and focus purely on @emotion/css:

```typescript
// Remove functions like:
// - convertStyledComponentCSS
// - convertThemeInterpolation
// - styledComponentCSS processor

// Keep only @emotion/css utilities:
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
```

#### 2.2 Update SearchBar.styles.ts
Convert any styled-components patterns to @emotion/css:

```typescript
// Remove styled-components imports and patterns
// Convert to pure @emotion/css with ThemeTokens
```

### Phase 3: Component Refactoring (Remove Inline Styles)

#### 3.1 Identify Components with Inline Styles
```bash
# Find components using inline styles
find packages/ui-library/src -name "*.tsx" -exec grep -l "style.*=" {} \;
```

#### 3.2 Convert Inline Styles to CSS Classes
Replace inline style props with CSS classes:

```typescript
// BEFORE
<div style={{ backgroundColor: theme.colors.primary, padding: theme.spacing.md }}>

// AFTER
import { getBaseStyle } from './styles/Component.styles';
<div className={getBaseStyle(theme)}>
```

#### 3.3 Create Style Functions for Inline Patterns
For components using inline styles, create dedicated style functions:

```typescript
// Create Component.styles.ts
/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

export const getBaseStyle = (theme: ThemeTokens) => css`
  .container {
    background-color: ${theme.colors.primary};
    padding: ${theme.spacing.md};
  }
`;
```

### Phase 4: Clean Up Deprecated Code

#### 4.1 Remove Legacy Style Files
Identify and remove deprecated style files that are no longer used.

#### 4.2 Update Component Imports
Ensure all components import from the correct, refactored style files.

#### 4.3 Remove Unused Dependencies
Update package.json files to remove eliminated dependencies.

### Phase 5: Validation and Testing

#### 5.1 Build Validation
Test builds after each phase to ensure no regressions.

#### 5.2 TypeScript Validation
Run type checking to ensure all refactoring is correct.

#### 5.3 Functionality Testing
Test theme switching, component rendering, and responsive design.

## Detailed File-by-File Plan

### Priority 1: THEME_DEFAULTS Files (2 files)

#### ToggleFormSection.styles.ts
- Remove THEME_DEFAULTS import
- Update function signature: `(theme?: ThemeTokens)` → `(theme: ThemeTokens): string`
- Remove `const currentTheme = theme || THEME_DEFAULTS;`
- Replace all `currentTheme` references with `theme`
- Add proper JSDoc documentation

#### PostMenu.styles.ts
- Apply same changes as ToggleFormSection
- Update all three style functions: `createPostMenuStyles`, `createMenuTriggerStyles`, `createMenuDropdownStyles`

### Priority 2: styled-components References (2 files)

#### emotion-utils.ts
- Remove all styled-components conversion utilities
- Keep only @emotion/css utilities
- Update exports to remove styled-components functions
- Update documentation

#### SearchBar.styles.ts
- Convert any styled-components patterns to @emotion/css
- Ensure pure ThemeTokens usage
- Remove fallback values

### Priority 3: @emotion/react Files (52 files)

Categorize by component type and process systematically.
