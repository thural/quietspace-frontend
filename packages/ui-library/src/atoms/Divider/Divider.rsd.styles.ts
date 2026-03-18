/**
 * Divider RSD Styles
 *
 * React Strict DOM styles using css.create with library-agnostic tokens.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ColorTokens, TypographyTokens, SpacingTokens, RadiusTokens from core theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import {
  ColorTokens,
  TypographyTokens,
  SpacingTokens,
  RadiusTokens
} from '../../shared/themes/tokens';

/**
 * Create RSD styles for Divider component
 */
export function createRsdStyles() {
  return css.create({
    // Base divider styles
    base: {
      backgroundColor: 'transparent',
      outline: 'none',
      flexShrink: 0,
      transition: 'all 0.2s ease',
    },

    // Orientation variants
    horizontal: {
      width: '100%',
      height: 0,
      borderTopWidth: '1px',
      borderBottomWidth: '0',
      borderLeftWidth: '0',
      borderRightWidth: '0',
    },

    vertical: {
      width: 0,
      height: '100%',
      borderTopWidth: '0',
      borderBottomWidth: '0',
      borderLeftWidth: '1px',
      borderRightWidth: '0',
    },

    // Variant styles
    solid: {
      borderStyle: 'solid',
    },

    dashed: {
      borderStyle: 'dashed',
    },

    dotted: {
      borderStyle: 'dotted',
    },

    double: {
      borderStyle: 'double',
    },

    // Size variants
    sizeSm: {
      margin: SpacingTokens.sm,
    },

    sizeMd: {
      margin: SpacingTokens.md,
    },

    sizeLg: {
      margin: SpacingTokens.lg,
    },

    // Thickness variants
    thickness1: {
      borderWidth: '1px',
    },

    thickness2: {
      borderWidth: '2px',
    },

    thickness3: {
      borderWidth: '3px',
    },

    thickness4: {
      borderWidth: '4px',
    },

    // Color variants
    primary: {
      borderColor: ColorTokens.primary,
    },

    secondary: {
      borderColor: ColorTokens.secondary,
    },

    success: {
      borderColor: ColorTokens.success,
    },

    warning: {
      borderColor: ColorTokens.warning,
    },

    info: {
      borderColor: ColorTokens.info,
    },

    light: {
      borderColor: ColorTokens.border,
    },

    medium: {
      borderColor: ColorTokens.border,
    },

    dark: {
      borderColor: ColorTokens.border,
    },

    // Container styles
    container: {
      display: 'flex',
      alignItems: 'center',
    },

    containerHorizontal: {
      width: '100%',
      height: 'auto',
    },

    containerVertical: {
      width: 'auto',
      height: '100%',
    },

    // Label container styles
    labelContainer: {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
    },

    labelContainerHorizontal: {
      flexDirection: 'row',
    },

    labelContainerVertical: {
      flexDirection: 'column',
      height: '100%',
    },

    // Label positioning
    labelLeft: {
      justifyContent: 'flex-start',
    },

    labelCenter: {
      justifyContent: 'center',
    },

    labelRight: {
      justifyContent: 'flex-end',
    },

    labelTop: {
      justifyContent: 'flex-start',
    },

    labelBottom: {
      justifyContent: 'flex-end',
    },

    // Label styles
    label: {
      padding: SpacingTokens.sm,
      backgroundColor: ColorTokens.background,
      zIndex: 1,
      fontSize: TypographyTokens.fontSizeSm,
      color: ColorTokens.textSecondary,
      fontWeight: TypographyTokens.fontWeightMedium,
      whiteSpace: 'nowrap',
    },

    labelHorizontal: {
      padding: `0 ${SpacingTokens.md}`,
    },

    labelVertical: {
      padding: `${SpacingTokens.md} 0`,
      writingMode: 'vertical-rl',
    },

    // Line styles
    line: {
      flex: 1,
    },

    lineWithLabel: {
      flex: 1,
    },

    lineLeft: {
      marginLeft: 0,
    },

    lineRight: {
      marginRight: 0,
    },

    lineTop: {
      marginTop: 0,
    },

    lineBottom: {
      marginBottom: 0,
    },

    // Interactive states
    interactive: {
      cursor: 'pointer',
      transition: 'opacity 0.2s ease',
    },

    hover: {
      opacity: 0.8,
    },

    focus: {
      outline: `2px solid ${ColorTokens.primary}`,
      outlineOffset: '2px',
      borderRadius: RadiusTokens.sm,
    },

    // Error state
    errorState: {
      backgroundColor: '#fee',
      border: `1px solid ${ColorTokens.danger}`,
      borderRadius: RadiusTokens.sm,
      padding: SpacingTokens.md,
    },

    // Responsive styles
    responsive: {
      '@media (max-width: 640px)': {
        margin: SpacingTokens.sm,
        borderWidth: '1px',
      },
    },

    // Length utilities
    lengthAuto: {
      width: 'auto',
      height: 'auto',
    },

    lengthFull: {
      width: '100%',
      height: '100%',
    },

    lengthScreen: {
      width: '100vw',
      height: '100vh',
    },

    length50: {
      width: '50%',
      height: '50%',
    },

    length33: {
      width: '33.333%',
      height: '33.333%',
    },

    length25: {
      width: '25%',
      height: '25%',
    },

    // Spacing utilities
    spacingNone: {
      margin: '0',
      padding: '0',
    },

    spacingXs: {
      margin: SpacingTokens.xs,
      padding: SpacingTokens.xs,
    },

    spacingSm: {
      margin: SpacingTokens.sm,
      padding: SpacingTokens.sm,
    },

    spacingMd: {
      margin: SpacingTokens.md,
      padding: SpacingTokens.md,
    },

    spacingLg: {
      margin: SpacingTokens.lg,
      padding: SpacingTokens.lg,
    },

    spacingXl: {
      margin: SpacingTokens.xl,
      padding: SpacingTokens.xl,
    },

    // Border utilities
    borderNone: {
      border: 'none',
    },

    borderLight: {
      borderWidth: '1px',
      borderColor: ColorTokens.border,
    },

    borderMedium: {
      borderWidth: '1px',
      borderColor: ColorTokens.border,
    },

    borderDark: {
      borderWidth: '1px',
      borderColor: ColorTokens.border,
    },

    borderDashed: {
      borderStyle: 'dashed',
    },

    borderDotted: {
      borderStyle: 'dotted',
    },

    borderDouble: {
      borderStyle: 'double',
    },

    // Background utilities
    backgroundTransparent: {
      backgroundColor: 'transparent',
    },

    backgroundWhite: {
      backgroundColor: ColorTokens.background,
    },

    backgroundPrimary: {
      backgroundColor: ColorTokens.primary,
    },

    backgroundSecondary: {
      backgroundColor: ColorTokens.secondary,
    },

    backgroundLight: {
      backgroundColor: ColorTokens.surface,
    },

    backgroundDark: {
      backgroundColor: ColorTokens.surfaceDark,
    },

    // Text utilities
    textLeft: {
      textAlign: 'left',
    },

    textCenter: {
      textAlign: 'center',
    },

    textRight: {
      textAlign: 'right',
    },

    textJustify: {
      textAlign: 'justify',
    },

    // Display utilities
    block: {
      display: 'block',
    },

    inline: {
      display: 'inline',
    },

    inlineBlock: {
      display: 'inline-block',
    },

    flex: {
      display: 'flex',
    },

    inlineFlex: {
      display: 'inline-flex',
    },

    hidden: {
      display: 'none',
    },

    // Position utilities
    relative: {
      position: 'relative',
    },

    absolute: {
      position: 'absolute',
    },

    fixed: {
      position: 'fixed',
    },

    sticky: {
      position: 'sticky',
    },

    static: {
      position: 'static',
    },

    // Overflow utilities
    overflowVisible: {
      overflow: 'visible',
    },

    overflowHidden: {
      overflow: 'hidden',
    },

    overflowScroll: {
      overflow: 'scroll',
    },

    overflowAuto: {
      overflow: 'auto',
    },

    // Opacity utilities
    opacity0: {
      opacity: 0,
    },

    opacity25: {
      opacity: 0.25,
    },

    opacity50: {
      opacity: 0.5,
    },

    opacity75: {
      opacity: 0.75,
    },

    opacity100: {
      opacity: 1,
    },

    // Z-index utilities
    zIndexAuto: {
      zIndex: 'auto',
    },

    zIndex1: {
      zIndex: 1,
    },

    zIndex10: {
      zIndex: 10,
    },

    zIndex100: {
      zIndex: 100,
    },

    zIndex1000: {
      zIndex: 1000,
    },
  });
}

/**
 * Create dynamic styles for Divider component
 */
export function createRsdDynamicStyles() {
  return css.create({
    // Dynamic styles based on props
    dynamic: {
      // Will be used for dynamic style calculations
    },
  });
}
