/**
 * Button RSD Styles
 *
 * Decoupled styling using css.create() from react-strict-dom.
 * Uses ThemeTokens for consistent theming.
 * Follows the styling boundary rule: only css.create() in .rsd.tsx files.
 */

import { css } from 'react-strict-dom';

/**
 * Local ThemeTokens interface for demonstration
 * In production, this would import from @quiet-space/core-theming
 */
interface ThemeTokens {
  colors: {
    brand: {
      500: string;
      600: string;
      700: string;
    };
    neutral: {
      500: string;
      600: string;
      700: string;
    };
    background: {
      primary: string;
      secondary: string;
    };
    text: {
      primary: string;
      secondary: string;
    };
    border: {
      medium: string;
    };
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
  };
  radius: {
    sm: string;
  };
  shadows: {
    sm: string;
    md: string;
  };
  typography: {
    fontSizeSm: string;
    fontSizeMd: string;
    fontSizeLg: string;
    fontWeightMedium: string;
  };
}

/**
 * Base button styles using css.create()
 * 
 * Note: Token values are injected from ThemeTokens for consistent theming.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const styles = css.create({
  // Base button styles
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    textDecoration: 'none',
    transition: 'all 0.15s ease',
    outline: 'none',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none',
  },

  // Variant styles using ThemeTokens
  primary: {
    backgroundColor: {
      default: '#007bff', // Will be overridden by theme
      ':hover': '#0056b3',
      ':active': '#004085',
      ':focus': '#0056b3',
    },
    color: '#ffffff', // Will be overridden by theme
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
  },

  secondary: {
    backgroundColor: {
      default: '#6c757d', // Will be overridden by theme
      ':hover': '#545b62',
      ':active': '#4e555b',
      ':focus': '#545b62',
    },
    color: '#ffffff', // Will be overridden by theme
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
  },

  outline: {
    backgroundColor: {
      default: 'transparent',
      ':hover': '#007bff', // Will be overridden by theme
      ':active': '#0056b3',
      ':focus': '#007bff',
    },
    color: {
      default: '#007bff', // Will be overridden by theme
      ':hover': '#ffffff',
      ':active': '#ffffff',
      ':focus': '#ffffff',
    },
    border: '1px solid #007bff', // Will be overridden by theme
    boxShadow: 'none',
  },

  ghost: {
    backgroundColor: {
      default: 'transparent',
      ':hover': '#f8f9fa', // Will be overridden by theme
      ':active': '#e9ecef',
      ':focus': '#f8f9fa',
    },
    color: '#6c757d', // Will be overridden by theme
    border: '1px solid transparent',
    boxShadow: 'none',
  },

  // Size styles using ThemeTokens spacing
  sm: {
    padding: '4px 8px', // Will be overridden by theme spacing
    fontSize: '12px', // Will be overridden by theme typography
    lineHeight: '1.25',
    minHeight: '28px',
  },

  md: {
    padding: '8px 16px', // Will be overridden by theme spacing
    fontSize: '14px', // Will be overridden by theme typography
    lineHeight: '1.2',
    minHeight: '36px',
  },

  lg: {
    padding: '12px 24px', // Will be overridden by theme spacing
    fontSize: '16px', // Will be overridden by theme typography
    lineHeight: '1.25',
    minHeight: '44px',
  },

  // State styles
  disabled: {
    opacity: '0.5',
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  pressed: {
    opacity: '0.8',
    transform: 'scale(0.98)',
  },

  focused: {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '#007bff', // Will be overridden by theme
    outlineOffset: '2px',
  },
});

/**
 * Theme-aware styles function
 * This function creates styles that use ThemeTokens values
 */
export const createThemeStyles = (theme: ThemeTokens) => css.create({
  // Base styles with theme values
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.sm,
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: '1.2',
    textDecoration: 'none',
    transition: 'all 0.15s ease',
    outline: 'none',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none',
  },

  // Primary variant with theme colors
  primary: {
    backgroundColor: {
      default: theme.colors.brand[500],
      ':hover': theme.colors.brand[600],
      ':active': theme.colors.brand[700],
      ':focus': theme.colors.brand[600],
    },
    color: theme.colors.background.primary,
    boxShadow: theme.shadows.sm,
    ':hover': {
      boxShadow: theme.shadows.md,
    },
  },

  // Secondary variant with theme colors
  secondary: {
    backgroundColor: {
      default: theme.colors.neutral[500],
      ':hover': theme.colors.neutral[600],
      ':active': theme.colors.neutral[700],
      ':focus': theme.colors.neutral[600],
    },
    color: theme.colors.background.primary,
    boxShadow: theme.shadows.sm,
    ':hover': {
      boxShadow: theme.shadows.md,
    },
  },

  // Outline variant with theme colors
  outline: {
    backgroundColor: {
      default: 'transparent',
      ':hover': theme.colors.brand[500],
      ':active': theme.colors.brand[600],
      ':focus': theme.colors.brand[500],
    },
    color: {
      default: theme.colors.brand[500],
      ':hover': theme.colors.background.primary,
      ':active': theme.colors.background.primary,
      ':focus': theme.colors.background.primary,
    },
    border: `1px solid ${theme.colors.brand[500]}`,
    boxShadow: 'none',
    ':hover': {
      boxShadow: theme.shadows.sm,
    },
  },

  // Ghost variant with theme colors
  ghost: {
    backgroundColor: {
      default: 'transparent',
      ':hover': theme.colors.background.secondary,
      ':active': theme.colors.border.medium,
      ':focus': theme.colors.background.secondary,
    },
    color: theme.colors.text.secondary,
    border: '1px solid transparent',
    boxShadow: 'none',
    ':hover': {
      boxShadow: theme.shadows.sm,
    },
  },

  // Size variants with theme spacing
  sm: {
    paddingBlock: theme.spacing.xs,
    paddingInline: theme.spacing.sm,
    fontSize: theme.typography.fontSizeSm,
    lineHeight: '1.25',
    minHeight: '28px',
  },

  md: {
    paddingBlock: theme.spacing.sm,
    paddingInline: theme.spacing.md,
    fontSize: theme.typography.fontSizeMd,
    lineHeight: '1.2',
    minHeight: '36px',
  },

  lg: {
    paddingBlock: theme.spacing.md,
    paddingInline: theme.spacing.lg,
    fontSize: theme.typography.fontSizeLg,
    lineHeight: '1.25',
    minHeight: '44px',
  },

  // State styles
  disabled: {
    opacity: '0.5',
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },

  pressed: {
    opacity: '0.8',
    transform: 'scale(0.98)',
  },

  focused: {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: theme.colors.brand[500],
    outlineOffset: theme.spacing.xs,
  },
});

/**
 * Dynamic styles for runtime customization
 * Still uses css.create() - no other css.* methods
 */
export const dynamicStyles = css.create({
  customBackgroundColor: (color: string) => ({ backgroundColor: color }),
  customTextColor: (color: string) => ({ color: color }),
  customPadding: (padding: string) => ({ padding: padding }),
  customBorderRadius: (radius: string) => ({ borderRadius: radius }),
  withOpacity: (opacity: number) => ({ opacity: opacity }),
  withTransform: (transform: string) => ({ transform: transform }),
});

/**
 * Theme-aware dynamic styles
 */
export const createDynamicStyles = (theme: ThemeTokens) => css.create({
  customThemeColor: (colorKey: keyof ThemeTokens['colors']) => ({
    backgroundColor: theme.colors[colorKey]
  }),
  customThemeSpacing: (spacingKey: keyof ThemeTokens['spacing']) => ({
    padding: theme.spacing[spacingKey]
  }),
  customThemeRadius: (radiusKey: keyof ThemeTokens['radius']) => ({
    borderRadius: theme.radius[radiusKey]
  }),
  customThemeShadow: (shadowKey: keyof ThemeTokens['shadows']) => ({
    boxShadow: theme.shadows[shadowKey]
  }),
});
