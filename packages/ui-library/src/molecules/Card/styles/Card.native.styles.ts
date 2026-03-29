/**
 * Card Native Styles
 *
 * React Native + Unistyles styles for Card component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Card Native Styles
 * 
 * Comprehensive styling system for card components
 * using React Native + Unistyles for native performance.
 */
export const cardNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base card container styles
   */
  cardContainer: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  /**
   * Card container styles - elevated
   */
  cardElevated: {
    shadowColor: theme.colors.shadow.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },

  /**
   * Card container styles - outlined
   */
  cardOutlined: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.border.primary,
    shadowOpacity: 0,
    elevation: 0,
  },

  /**
   * Card container styles - filled
   */
  cardFilled: {
    backgroundColor: theme.colors.background.secondary,
    borderWidth: 0,
  },

  /**
   * Card container styles - hover state
   */
  cardHovered: {
    shadowColor: theme.colors.shadow.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
    transform: [{ translateY: -2 }],
  },

  /**
   * Card container styles - pressed state
   */
  cardPressed: {
    shadowColor: theme.colors.shadow.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    transform: [{ translateY: 1 }],
  },

  /**
   * Card container styles - selected state
   */
  cardSelected: {
    borderColor: theme.colors.primary.main,
    borderWidth: 2,
    backgroundColor: theme.colors.primary.surface,
  },

  /**
   * Card container styles - disabled state
   */
  cardDisabled: {
    backgroundColor: theme.colors.background.disabled,
    borderColor: theme.colors.border.disabled,
    opacity: 0.6,
    elevation: 0,
  },

  /**
   * Card container styles - loading state
   */
  cardLoading: {
    opacity: 0.7,
    pointerEvents: 'none' as any,
  },

  /**
   * Size variants - small
   */
  cardSm: {
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
  },

  /**
   * Size variants - medium (default)
   */
  cardMd: {
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
  },

  /**
   * Size variants - large
   */
  cardLg: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
  },

  /**
   * Size variants - extra large
   */
  cardXl: {
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
  },

  /**
   * Radius variants - none
   */
  radiusNone: {
    borderRadius: 0,
  },

  /**
   * Radius variants - small
   */
  radiusSm: {
    borderRadius: theme.borderRadius.sm,
  },

  /**
   * Radius variants - medium
   */
  radiusMd: {
    borderRadius: theme.borderRadius.md,
  },

  /**
   * Radius variants - large
   */
  radiusLg: {
    borderRadius: theme.borderRadius.lg,
  },

  /**
   * Radius variants - extra large
   */
  radiusXl: {
    borderRadius: theme.borderRadius.xl,
  },

  /**
   * Radius variants - full
   */
  radiusFull: {
    borderRadius: theme.borderRadius.full,
  },

  /**
   * Shadow variants - none
   */
  shadowNone: {
    shadowOpacity: 0,
    elevation: 0,
  },

  /**
   * Shadow variants - small
   */
  shadowSm: {
    shadowColor: theme.colors.shadow.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  /**
   * Shadow variants - medium
   */
  shadowMd: {
    shadowColor: theme.colors.shadow.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  /**
   * Shadow variants - large
   */
  shadowLg: {
    shadowColor: theme.colors.shadow.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },

  /**
   * Shadow variants - extra large
   */
  shadowXl: {
    shadowColor: theme.colors.shadow.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },

  /**
   * Border variants - none
   */
  borderNone: {
    borderWidth: 0,
  },

  /**
   * Border variants - thin
   */
  borderThin: {
    borderWidth: 1,
  },

  /**
   * Border variants - thick
   */
  borderThick: {
    borderWidth: 2,
  },

  /**
   * Padding variants - none
   */
  paddingNone: {
    padding: 0,
  },

  /**
   * Padding variants - small
   */
  paddingSm: {
    padding: theme.spacing.sm,
  },

  /**
   * Padding variants - medium
   */
  paddingMd: {
    padding: theme.spacing.md,
  },

  /**
   * Padding variants - large
   */
  paddingLg: {
    padding: theme.spacing.lg,
  },

  /**
   * Padding variants - extra large
   */
  paddingXl: {
    padding: theme.spacing.xl,
  },

  /**
   * Card header styles
   */
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },

  /**
   * Card title styles
   */
  cardTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },

  /**
   * Card subtitle styles
   */
  cardSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
  },

  /**
   * Card content styles
   */
  cardContent: {
    flex: 1,
  },

  /**
   * Card footer styles
   */
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.secondary,
  },

  /**
   * Card image styles
   */
  cardImage: {
    width: '100%',
    height: 200,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.background.secondary,
  },

  /**
   * Card image - top position
   */
  cardImageTop: {
    marginBottom: theme.spacing.md,
  },

  /**
   * Card image - bottom position
   */
  cardImageBottom: {
    marginTop: theme.spacing.md,
    marginBottom: 0,
  },

  /**
   * Card image - left position
   */
  cardImageLeft: {
    width: 80,
    height: 80,
    marginRight: theme.spacing.md,
    marginBottom: 0,
  },

  /**
   * Card image - right position
   */
  cardImageRight: {
    width: 80,
    height: 80,
    marginLeft: theme.spacing.md,
    marginBottom: 0,
  },

  /**
   * Card image - background position
   */
  cardImageBackground: {
    position: 'absolute' as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: theme.borderRadius.md,
    opacity: 0.1,
  },

  /**
   * Card actions styles
   */
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: theme.spacing.md,
    gap: theme.spacing.sm,
  },

  /**
   * Card action button styles
   */
  cardActionButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.primary.main,
  },

  /**
   * Card action text styles
   */
  cardActionText: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.primary.contrast,
  },

  /**
   * Loading overlay styles
   */
  loadingOverlay: {
    position: 'absolute' as any,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.background.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: theme.borderRadius.md,
  },

  /**
   * Loading indicator styles
   */
  loadingIndicator: {
    padding: theme.spacing.md,
  },

  /**
   * Full width styles
   */
  fullWidth: {
    width: '100%',
  },

  /**
   * Auto width styles
   */
  autoWidth: {
    width: 'auto',
  },

  /**
   * Fixed width styles
   */
  fixedWidth: (width: number) => ({
    width,
  }),

  /**
   * Full height styles
   */
  fullHeight: {
    height: '100%',
  },

  /**
   * Auto height styles
   */
  autoHeight: {
    height: 'auto',
  },

  /**
   * Fixed height styles
   */
  fixedHeight: (height: number) => ({
    height,
  }),

  /**
   * Responsive styles for different screen sizes
   */
  responsive: {
    small: {
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.sm,
    },
    medium: {
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
    },
    large: {
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
    },
  },

  /**
   * Animation styles
   */
  cardAnimation: {
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Fade in animation
   */
  fadeInAnimation: {
    animation: 'fadeIn 0.3s ease-in-out',
  },

  /**
   * Slide up animation
   */
  slideUpAnimation: {
    animation: 'slideUp 0.3s ease-out',
  },

  /**
   * Scale animation
   */
  scaleAnimation: {
    animation: 'scale 0.2s ease-in-out',
  },

  /**
   * Accessibility styles
   */
  highContrast: {
    borderWidth: 2,
    borderColor: theme.colors.text.primary,
  },

  /**
   * Dark mode styles
   */
  darkMode: {
    backgroundColor: theme.colors.background.primary,
    borderColor: theme.colors.border.primary,
    shadowColor: theme.colors.shadow.primary,
  },

  /**
   * Light mode styles
   */
  lightMode: {
    backgroundColor: theme.colors.background.primary,
    borderColor: theme.colors.border.primary,
    shadowColor: theme.colors.shadow.primary,
  },

  /**
   * Platform-specific styles - iOS
   */
  ios: {
    shadowColor: theme.colors.shadow.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  /**
   * Platform-specific styles - Android
   */
  android: {
    elevation: 2,
  },

  /**
   * Web-specific styles (for React Native Web)
   */
  web: {
    outline: 'none',
    transition: 'all 0.2s ease-in-out',
  },

  /**
   * Focus ring styles for web
   */
  focusRing: {
    ':focus': {
      outline: `2px solid ${theme.colors.primary.main}`,
      outlineOffset: 2,
    },
  },

  /**
   * Hover styles for web
   */
  hoverStyles: {
    ':hover': {
      shadowColor: theme.colors.shadow.primary,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.2,
      shadowRadius: 12,
      transform: [{ translateY: -2 }],
    },
  },

  /**
   * Active styles for web
   */
  activeStyles: {
    ':active': {
      transform: [{ scale: 0.98 }],
    },
  },

  /**
   * Disabled hover styles for web
   */
  disabledHover: {
    ':hover': {
      cursor: 'not-allowed',
      opacity: 0.6,
    },
  },

  /**
   * Card grid container
   */
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },

  /**
   * Card grid item
   */
  cardGridItem: {
    flexBasis: '48%',
  },

  /**
   * Card list container
   */
  cardList: {
    flexDirection: 'column',
    gap: theme.spacing.md,
  },

  /**
   * Card list item
   */
  cardListItem: {
    width: '100%',
  },

  /**
   * Card with avatar styles
   */
  cardWithAvatar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  /**
   * Card avatar styles
   */
  cardAvatar: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.background.secondary,
    marginRight: theme.spacing.md,
  },

  /**
   * Card with icon styles
   */
  cardWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  /**
   * Card icon styles
   */
  cardIcon: {
    width: 24,
    height: 24,
    marginRight: theme.spacing.sm,
    tintColor: theme.colors.primary.main,
  },

  /**
   * Card with stats styles
   */
  cardWithStats: {
    justifyContent: 'space-between',
  },

  /**
   * Card stats container
   */
  cardStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },

  /**
   * Card stat item
   */
  cardStatItem: {
    alignItems: 'center',
  },

  /**
   * Card stat value
   */
  cardStatValue: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
  },

  /**
   * Card stat label
   */
  cardStatLabel: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  },

  /**
   * RTL support styles
   */
  rtl: {
    flexDirection: 'row-reverse',
  },

  /**
   * RTL text alignment
   */
  rtlText: {
    textAlign: 'right',
  },

  /**
   * High contrast mode styles
   */
  highContrastMode: {
    borderWidth: 2,
    borderColor: theme.colors.text.primary,
    backgroundColor: theme.colors.background.primary,
    color: theme.colors.text.primary,
  },

  /**
   * Reduced motion styles
   */
  reducedMotion: {
    transition: 'none',
    animation: 'none',
  },

  /**
   * Large text styles
   */
  largeText: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
  },

  /**
   * Extra large text styles
   */
  extraLargeText: {
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
  },
}));

/**
 * Dynamic style generator for card sizes
 */
export const getCardSizeStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' | 'xl') => {
  const styles = cardNativeStyles(theme);
  switch (size) {
    case 'sm':
      return {
        container: styles.cardSm,
        title: { fontSize: 16 },
      };
    case 'md':
      return {
        container: styles.cardMd,
        title: { fontSize: 18 },
      };
    case 'lg':
      return {
        container: styles.cardLg,
        title: { fontSize: 20 },
      };
    case 'xl':
      return {
        container: styles.cardXl,
        title: { fontSize: 22 },
      };
    default:
      return {
        container: styles.cardMd,
        title: { fontSize: 18 },
      };
  }
};

/**
 * Dynamic style generator for card variants
 */
export const getCardVariantStyles = (theme: ThemeTokens, variant: 'default' | 'outlined' | 'filled' | 'elevated') => {
  const styles = cardNativeStyles(theme);
  switch (variant) {
    case 'outlined':
      return styles.cardOutlined;
    case 'filled':
      return cardNativeStyles.cardFilled;
    case 'elevated':
      return cardNativeStyles.cardElevated;
    default:
      return {};
  }
};

/**
 * Dynamic style generator for card states
 */
export const getCardStateStyles = (theme: ThemeTokens, state: 'default' | 'hovered' | 'pressed' | 'selected' | 'disabled' | 'loading') => {
  const styles = cardNativeStyles(theme);
  switch (state) {
    case 'hovered':
      return styles.cardHovered;
    case 'pressed':
      return cardNativeStyles.cardPressed;
    case 'selected':
      return cardNativeStyles.cardSelected;
    case 'disabled':
      return cardNativeStyles.cardDisabled;
    case 'loading':
      return cardNativeStyles.cardLoading;
    default:
      return {};
  }
};

/**
 * Platform-specific style adjustments
 */
export const getPlatformSpecificStyles = () => {
  const { select } = UnistylesRuntime;

  if (select('web')) {
    return {
      card: cardNativeStyles.web,
      focusRing: cardNativeStyles.focusRing,
      hover: cardNativeStyles.hoverStyles,
      active: cardNativeStyles.activeStyles,
    };
  }

  if (select('ios')) {
    return {
      card: cardNativeStyles.ios,
    };
  }

  if (select('android')) {
    return {
      card: cardNativeStyles.android,
    };
  }

  return {};
};

/**
 * Accessibility style generator
 */
export const getAccessibilityStyles = (highContrast: boolean, largeText: boolean) => {
  const styles: any = {};

  if (highContrast) {
    Object.assign(styles, cardNativeStyles.highContrastMode);
  }

  if (largeText) {
    Object.assign(styles, cardNativeStyles.largeText);
  }

  return styles;
};

export default cardNativeStyles;
