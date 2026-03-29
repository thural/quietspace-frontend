/**
 * Working Theme Usage Examples
 * 
 * Demonstrates how to use the @quiet-space/core-theming system
 * that is now fully functional in your project.
 */

import type { ThemeTokens } from '@quiet-space/core-theming';

// ✅ Example 1: Basic Theme Usage
export const createThemedStyles = (theme: ThemeTokens) => ({
  container: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSizeLg,
    fontFamily: theme.typography.fontFamilyPrimary,
    fontWeight: '600' as const,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSizeSm,
    fontFamily: theme.typography.fontFamilySecondary,
  },
  button: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
    padding: `${theme.spacing.sm}px ${theme.spacing.lg}px`,
    borderRadius: theme.radius.sm,
    borderWidth: 0,
  },
  card: {
    backgroundColor: theme.colors.white,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: theme.radius.sm,
    elevation: 3,
  }
});

// ✅ Example 2: Theme-Aware Helper Functions
export const getThemeColor = (theme: ThemeTokens, colorType: string) => {
  switch (colorType) {
    case 'primary': return theme.colors.primary;
    case 'secondary': return theme.colors.secondary;
    case 'accent': return theme.colors.accent;
    case 'error': return theme.colors.error;
    case 'warning': return theme.colors.warning;
    case 'success': return theme.colors.success;
    case 'background': return theme.colors.background;
    case 'surface': return theme.colors.surface;
    default: return theme.colors.textPrimary;
  }
};

// ✅ Example 3: Responsive Theme Values
export const getResponsiveSize = (theme: ThemeTokens, breakpoint: 'sm' | 'md' | 'lg' | 'xl') => {
  switch (breakpoint) {
    case 'sm': return theme.typography.fontSizeSm;
    case 'md': return theme.typography.fontSizeMd;
    case 'lg': return theme.typography.fontSizeLg;
    case 'xl': return theme.typography.fontSizeXl;
    default: return theme.typography.fontSizeMd;
  }
};

// ✅ Example 4: Component Theme Props Interface
export interface ThemedComponentProps {
  theme: ThemeTokens;
  variant?: 'primary' | 'secondary' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

// ✅ Example 5: Theme Validation Helper
export const validateTheme = (theme: ThemeTokens): boolean => {
  return !!(
    theme.colors &&
    theme.typography &&
    theme.spacing &&
    theme.radius &&
    theme.shadows
  );
};

// ✅ Example 6: Complete Usage Pattern
export const useThemedComponent = (theme: ThemeTokens) => {
  const styles = createThemedStyles(theme);
  const getColor = (colorType: string) => getThemeColor(theme, colorType);
  const getSize = (breakpoint: 'sm' | 'md' | 'lg' | 'xl') => getResponsiveSize(theme, breakpoint);
  
  return {
    styles,
    getColor,
    getSize,
    isValid: validateTheme(theme),
    theme
  };
};

/*
✅ USAGE IN YOUR COMPONENTS:

```typescript
import { useUnistyles } from 'react-native-unistyles';
import { useThemedComponent } from './theme-examples';

const MyComponent = () => {
  const { theme } = useUnistyles<ThemeTokens>();
  const { styles, getColor, isValid } = useThemedComponent(theme);
  
  if (!isValid) {
    console.warn('Invalid theme detected');
  }
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Themed Component</Text>
      <Button 
        style={[styles.button, { backgroundColor: getColor('primary') }]}
      >
        Click Me
      </Button>
    </View>
  );
};
```

✅ BENEFITS:
- Type-safe theme access
- Centralized theme management
- Consistent styling patterns
- Easy theme switching
- Comprehensive theme validation
*/
