/**
 * Direct Theme Access Example
 * 
 * This example demonstrates the clean pattern for accessing theme values
 * without fallbacks, since theme object is always guaranteed.
 */
import type { ThemeTokens } from '../public/tokens';

// BEFORE (Old pattern with fallbacks - DEPRECATED)
export const OldComponentStyles = (theme?: ThemeTokens) => ({
  // Spacing - with fallbacks
  padding: theme?.spacing?.md || '12px',
  margin: theme?.spacing?.lg || '16px',
  gap: theme?.spacing?.sm || '8px',

  // Colors - with fallbacks
  color: theme?.colors?.text?.primary || '#000000',
  backgroundColor: theme?.colors?.background?.primary || '#ffffff',
  borderColor: theme?.colors?.border?.medium || '#cccccc'
});

// AFTER (Direct Access Pattern - NEW STANDARD)
export const ComponentStyles = (theme: ThemeTokens) => ({
  // Spacing - direct access, no fallbacks
  padding: theme.spacing.md,
  margin: theme.spacing.lg,
  gap: theme.spacing.sm,

  // Colors - direct access, no fallbacks
  color: theme.colors.text.primary,
  backgroundColor: theme.colors.background.primary,
  borderColor: theme.colors.border.medium,

  // Typography - direct access, no fallbacks
  fontSize: theme.typography.fontSize.base,
  fontWeight: theme.typography.fontWeight.medium,
  fontFamily: theme.typography.fontFamily.sans.join(','),

  // Radius - direct access, no fallbacks
  borderRadius: theme.radius.md,

  // Border - direct access, no fallbacks
  border: `${theme.border.sm} solid ${theme.colors.border.medium}`,

  // Shadows - direct access, no fallbacks
  boxShadow: theme.shadows.md,

  // Breakpoints - direct access, no fallbacks
  [`@media (max-width: ${theme.breakpoints.md})`]: {
    padding: theme.spacing.sm,
    fontSize: theme.typography.fontSize.sm
  },

  // Animation - direct access, no fallbacks
  transition: `all ${theme.animation.duration.normal} ${theme.animation.easing.ease}`,

  // Semantic colors - direct access, no fallbacks
  '&:hover': {
    backgroundColor: theme.colors.background.secondary
  },

  '&:focus': {
    outline: `2px solid ${theme.colors.brand[500]}`,
    outlineOffset: '2px'
  },

  '&:disabled': {
    opacity: 0.6,
    cursor: 'not-allowed',
    color: theme.colors.text.tertiary
  }
});

// Component usage example
export const createButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' = 'primary') => {
  const variantStyles = {
    primary: {
      backgroundColor: theme.colors.brand[500],
      color: theme.colors.text.inverse,

      '&:hover': {
        backgroundColor: theme.colors.brand[600]
      }
    },
    secondary: {
      backgroundColor: theme.colors.background.secondary,
      color: theme.colors.text.primary,
      border: `1px solid ${theme.colors.border.medium}`,

      '&:hover': {
        backgroundColor: theme.colors.background.tertiary
      }
    }
  };

  return {
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    borderRadius: theme.radius.md,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.medium,
    cursor: 'pointer',
    transition: `all ${theme.animation.duration.normal} ${theme.animation.easing.ease}`,

    ...variantStyles[variant]
  };
};
