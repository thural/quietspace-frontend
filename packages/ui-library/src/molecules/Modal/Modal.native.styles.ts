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
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Modal Native Styles
 *
 * Comprehensive styling system for modal components
 * using React Native + Unistyles for native performance.
 */
export const modalNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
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
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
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
    borderRadius: theme.radius.lg,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    padding: theme.spacing.lg,
    maxHeight: '80%',
  },

  /**
   * Modal container styles - popover
   */
  modalContainerPopover: {
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    maxWidth: 300,
    minWidth: 200,
  },

  /**
   * Modal container styles - tooltip
   */
  modalContainerTooltip: {
    borderRadius: theme.radius.sm,
    padding: theme.spacing.sm,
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
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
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
    fontSize: theme.typography.fontSizeLg,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },

  /**
   * Modal subtitle styles
   */
  modalSubtitle: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },

  /**
   * Modal content styles
   */
  modalContent: {
    flex: 1,
    marginBottom: theme.spacing.md,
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
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },

  /**
   * Close button styles
   */
  closeButton: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 32,
    minHeight: 32,
  },

  /**
   * Close button text styles
   */
  closeButtonText: {
    fontSize: theme.typography.fontSizeXl,
    color: theme.colors.textSecondary,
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
    borderRadius: theme.radius.lg,
    zIndex: 1,
  },

  /**
   * Loading indicator styles
   */
  loadingIndicator: {
    marginBottom: theme.spacing.sm,
  },

  /**
   * Loading text styles
   */
  loadingText: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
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
    borderRadius: theme.radius.lg,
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
    shadowColor: theme.colors.primary,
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
    borderColor: theme.colors.primary,
  },

  modalDisabled: {
    opacity: 0.6,
  },

  modalError: {
    borderWidth: 1,
    borderColor: theme.colors.danger,
  },

  modalSuccess: {
    borderWidth: 1,
    borderColor: theme.colors.success,
  },

  modalWarning: {
    borderWidth: 1,
    borderColor: theme.colors.warning,
  },

  modalInfo: {
    borderWidth: 1,
    borderColor: theme.colors.info,
  },
});

/**
 * Dynamic style generators for responsive modal styling
 * Get modal size styles
 */
export const getModalSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'fullscreen' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        maxWidth: '80%',
        maxHeight: '80%',
        padding: theme.spacing.md,
      };
    case 'sm':
      return {
        maxWidth: '85%',
        maxHeight: '85%',
        padding: theme.spacing.lg,
      };
    case 'md':
      return {
        maxWidth: '90%',
        maxHeight: '90%',
        padding: theme.spacing.lg,
      };
    case 'lg':
      return {
        maxWidth: '95%',
        maxHeight: '95%',
        padding: theme.spacing.xl,
      };
    case 'xl':
      return {
        maxWidth: '98%',
        maxHeight: '98%',
        padding: theme.spacing.xl,
      };
    case 'fullscreen':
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
export const getModalVariantStyles = (theme: ThemeTokens, variant: 'default' | 'drawer' | 'popover' | 'tooltip' = 'default') => {
  switch (variant) {
    case 'default':
      return {
        backgroundColor: theme.colors.background,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.lg,
        maxWidth: '90%',
        maxHeight: '90%',
        minWidth: 280,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
      };
    case 'drawer':
      return {
        position: 'absolute' as any,
        bottom: 0,
        left: 0,
        right: 0,
        borderRadius: theme.radius.lg,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        padding: theme.spacing.lg,
        maxHeight: '80%',
      };
    case 'popover':
      return {
        borderRadius: theme.radius.md,
        padding: theme.spacing.md,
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
        borderRadius: theme.radius.sm,
        padding: theme.spacing.sm,
        maxWidth: 250,
        minWidth: 150,
        backgroundColor: theme.colors.textPrimary,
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
export const getModalStateStyles = (theme: ThemeTokens, state: 'default' | 'loading' | 'disabled' | 'error' | 'success' | 'warning' | 'info' = 'default') => {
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
        borderColor: theme.colors.danger,
      };
    case 'success':
      return {
        borderWidth: 1,
        borderColor: theme.colors.success,
      };
    case 'warning':
      return {
        borderWidth: 1,
        borderColor: theme.colors.warning,
      };
    case 'info':
      return {
        borderWidth: 1,
        borderColor: theme.colors.info,
      };
    default:
      return {};
  }
};

/**
 * Get modal position styles
 */
export const getModalPositionStyles = (theme: ThemeTokens, position: 'center' | 'top' | 'bottom' | 'left' | 'right' = 'center') => {
  switch (position) {
    case 'top':
      return {
        position: 'absolute' as any,
        top: theme.spacing.lg,
        left: theme.spacing.lg,
        right: theme.spacing.lg,
      };
    case 'bottom':
      return {
        position: 'absolute' as any,
        bottom: theme.spacing.lg,
        left: theme.spacing.lg,
        right: theme.spacing.lg,
      };
    case 'left':
      return {
        position: 'absolute' as any,
        left: theme.spacing.lg,
        top: theme.spacing.lg,
        bottom: theme.spacing.lg,
      };
    case 'right':
      return {
        position: 'absolute' as any,
        right: theme.spacing.lg,
        top: theme.spacing.lg,
        bottom: theme.spacing.lg,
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
