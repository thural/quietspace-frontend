/**
 * Modal Native Styles
 *
 * React Native + Unistyles styles for Modal component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Modal Native Styles
 *
 * Comprehensive styling system for modal components
 * using React Native + Unistyles for native performance.
 */
export const modalNativeStyles = StyleSheet.create({
  /**
   * Modal overlay styles
   */
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },

  /**
   * Modal overlay styles - fullscreen
   */
  modalOverlayFullscreen: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },

  /**
   * Modal container styles
   */
  modalContainer: {
    backgroundColor: ColorTokens.background,
    borderRadius: RadiusTokens.lg,
    padding: SpacingTokens.lg,
    maxWidth: '90%',
    maxHeight: '90%',
    minWidth: 280,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },

  /**
   * Modal container styles - small
   */
  modalContainerSm: {
    maxWidth: 320,
    minWidth: 280,
  },

  /**
   * Modal container styles - medium
   */
  modalContainerMd: {
    maxWidth: 480,
    minWidth: 320,
  },

  /**
   * Modal container styles - large
   */
  modalContainerLg: {
    maxWidth: 640,
    minWidth: 480,
  },

  /**
   * Modal container styles - extra large
   */
  modalContainerXl: {
    maxWidth: 800,
    minWidth: 640,
  },

  /**
   * Modal container styles - fullscreen
   */
  modalContainerFullscreen: {
    width: '100%',
    height: '100%',
    maxWidth: '100%',
    maxHeight: '100%',
    borderRadius: 0,
    padding: 0,
  },

  /**
   * Modal container styles - drawer
   */
  modalContainerDrawer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: RadiusTokens.lg,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    padding: SpacingTokens.lg,
    maxHeight: '80%',
  },

  /**
   * Modal container styles - popover
   */
  modalContainerPopover: {
    borderRadius: RadiusTokens.md,
    padding: SpacingTokens.md,
    maxWidth: 300,
    minWidth: 200,
  },

  /**
   * Modal container styles - tooltip
   */
  modalContainerTooltip: {
    borderRadius: RadiusTokens.sm,
    padding: SpacingTokens.sm,
    maxWidth: 250,
    minWidth: 150,
  },

  /**
   * Modal header styles
   */
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SpacingTokens.md,
    paddingBottom: SpacingTokens.md,
    borderBottomWidth: 1,
    borderBottomColor: ColorTokens.border,
  },

  /**
   * Modal header content styles
   */
  modalHeaderContent: {
    flex: 1,
  },

  /**
   * Modal title styles
   */
  modalTitle: {
    fontSize: TypographyTokens.fontSizeLg,
    fontWeight: '600',
    color: ColorTokens.textPrimary,
    marginBottom: SpacingTokens.xs,
  },

  /**
   * Modal subtitle styles
   */
  modalSubtitle: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    lineHeight: 20,
  },

  /**
   * Modal content styles
   */
  modalContent: {
    flex: 1,
    marginBottom: SpacingTokens.md,
  },

  /**
   * Modal content styles - scrollable
   */
  modalContentScrollable: {
    maxHeight: 400,
  },

  /**
   * Modal footer styles
   */
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: SpacingTokens.md,
    borderTopWidth: 1,
    borderTopColor: ColorTokens.border,
  },

  /**
   * Close button styles
   */
  closeButton: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: SpacingTokens.sm,
    borderRadius: RadiusTokens.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 32,
    minHeight: 32,
  },

  /**
   * Close button text styles
   */
  closeButtonText: {
    fontSize: TypographyTokens.fontSizeXl,
    color: ColorTokens.textSecondary,
    fontWeight: '300',
    lineHeight: 20,
  },

  /**
   * Loading overlay styles
   */
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: RadiusTokens.lg,
    zIndex: 1,
  },

  /**
   * Loading indicator styles
   */
  loadingIndicator: {
    marginBottom: SpacingTokens.sm,
  },

  /**
   * Loading text styles
   */
  loadingText: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    textAlign: 'center',
  },

  /**
   * Disabled overlay styles
   */
  disabledOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: RadiusTokens.lg,
    zIndex: 1,
  },

  /**
   * Animation styles
   */
  fadeIn: {
    opacity: 1,
  },

  fadeOut: {
    opacity: 0,
  },

  slideUp: {
    transform: [{ translateY: 0 }],
  },

  slideDown: {
    transform: [{ translateY: 100 }],
  },

  scaleIn: {
    transform: [{ scale: 1 }],
  },

  scaleOut: {
    transform: [{ scale: 0.8 }],
  },

  /**
   * State styles
   */
  modalHovered: {
    shadowColor: ColorTokens.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 12,
  },

  modalPressed: {
    transform: [{ scale: 0.98 }],
  },

  modalFocused: {
    borderWidth: 2,
    borderColor: ColorTokens.primary,
  },

  modalDisabled: {
    opacity: 0.6,
  },

  modalError: {
    borderWidth: 1,
    borderColor: ColorTokens.danger,
  },

  modalSuccess: {
    borderWidth: 1,
    borderColor: ColorTokens.success,
  },

  modalWarning: {
    borderWidth: 1,
    borderColor: ColorTokens.warning,
  },

  modalInfo: {
    borderWidth: 1,
    borderColor: ColorTokens.info,
  },
});

/**
 * Dynamic style generators for responsive modal styling
 */

/**
 * Get modal size styles
 */
export const getModalSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        maxWidth: 240,
        minWidth: 200,
      };
    case 'sm':
      return {
        maxWidth: 320,
        minWidth: 280,
      };
    case 'md':
      return {
        maxWidth: 480,
        minWidth: 320,
      };
    case 'lg':
      return {
        maxWidth: 640,
        minWidth: 480,
      };
    case 'xl':
      return {
        maxWidth: 800,
        minWidth: 640,
      };
    case 'full':
      return {
        width: '100%',
        height: '100%',
        maxWidth: '100%',
        maxHeight: '100%',
        borderRadius: 0,
        padding: 0,
      };
    default:
      return {};
  }
};

/**
 * Get modal variant styles
 */
export const getModalVariantStyles = (variant: 'default' | 'fullscreen' | 'drawer' | 'popover' | 'tooltip' = 'default') => {
  switch (variant) {
    case 'fullscreen':
      return {
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        borderRadius: 0,
        padding: 0,
      };
    case 'drawer':
      return {
        position: 'absolute' as any,
        bottom: 0,
        left: 0,
        right: 0,
        borderRadius: RadiusTokens.lg,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        padding: SpacingTokens.lg,
        maxHeight: '80%',
      };
    case 'popover':
      return {
        borderRadius: RadiusTokens.md,
        padding: SpacingTokens.md,
        maxWidth: 300,
        minWidth: 200,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
      };
    case 'tooltip':
      return {
        borderRadius: RadiusTokens.sm,
        padding: SpacingTokens.sm,
        maxWidth: 250,
        minWidth: 150,
        backgroundColor: ColorTokens.textPrimary,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
      };
    default:
      return {};
  }
};

/**
 * Get modal state styles
 */
export const getModalStateStyles = (state: 'default' | 'loading' | 'disabled' | 'error' | 'success' | 'warning' | 'info' = 'default') => {
  switch (state) {
    case 'loading':
      return {
        opacity: 0.8,
      };
    case 'disabled':
      return {
        opacity: 0.6,
      };
    case 'error':
      return {
        borderWidth: 1,
        borderColor: ColorTokens.danger,
      };
    case 'success':
      return {
        borderWidth: 1,
        borderColor: ColorTokens.success,
      };
    case 'warning':
      return {
        borderWidth: 1,
        borderColor: ColorTokens.warning,
      };
    case 'info':
      return {
        borderWidth: 1,
        borderColor: ColorTokens.info,
      };
    default:
      return {};
  }
};

/**
 * Get modal position styles
 */
export const getModalPositionStyles = (position: 'center' | 'top' | 'bottom' | 'left' | 'right' = 'center') => {
  switch (position) {
    case 'top':
      return {
        position: 'absolute' as any,
        top: SpacingTokens.lg,
        left: SpacingTokens.lg,
        right: SpacingTokens.lg,
      };
    case 'bottom':
      return {
        position: 'absolute' as any,
        bottom: SpacingTokens.lg,
        left: SpacingTokens.lg,
        right: SpacingTokens.lg,
      };
    case 'left':
      return {
        position: 'absolute' as any,
        left: SpacingTokens.lg,
        top: SpacingTokens.lg,
        bottom: SpacingTokens.lg,
      };
    case 'right':
      return {
        position: 'absolute' as any,
        right: SpacingTokens.lg,
        top: SpacingTokens.lg,
        bottom: SpacingTokens.lg,
      };
    default:
      return {
        justifyContent: 'center',
        alignItems: 'center',
      };
  }
};

/**
 * Get modal animation styles
 */
export const getModalAnimationStyles = (animation: 'fadeIn' | 'fadeOut' | 'slideUp' | 'slideDown' | 'scaleIn' | 'scaleOut' = 'fadeIn') => {
  switch (animation) {
    case 'fadeIn':
      return {
        opacity: 1,
      };
    case 'fadeOut':
      return {
        opacity: 0,
      };
    case 'slideUp':
      return {
        transform: [{ translateY: 0 }],
      };
    case 'slideDown':
      return {
        transform: [{ translateY: 100 }],
      };
    case 'scaleIn':
      return {
        transform: [{ scale: 1 }],
      };
    case 'scaleOut':
      return {
        transform: [{ scale: 0.8 }],
      };
    default:
      return {};
  }
};

/**
 * Get modal dimension styles
 */
export const getModalDimensionStyles = (width?: string | number, height?: string | number) => {
  const styles: any = {};
  
  if (width) {
    if (typeof width === 'number') {
      styles.width = width;
    } else {
      // Convert string width to number if possible
      const numericWidth = parseFloat(width);
      if (!isNaN(numericWidth)) {
        styles.width = numericWidth;
      }
    }
  }
  
  if (height) {
    if (typeof height === 'number') {
      styles.height = height;
    } else {
      // Convert string height to number if possible
      const numericHeight = parseFloat(height);
      if (!isNaN(numericHeight)) {
        styles.height = numericHeight;
      }
    }
  }
  
  return styles;
};

/**
 * Get modal z-index styles
 */
export const getModalZIndexStyles = (zIndex?: number) => {
  if (zIndex) {
    return {
      zIndex,
    };
  }
  return {};
};
