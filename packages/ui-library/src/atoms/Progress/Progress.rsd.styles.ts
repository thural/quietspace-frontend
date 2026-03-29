/**
 * Progress Consolidated RSD Styles
 *
 * Consolidated React Strict DOM styles using css.create with library-agnostic tokens.
 * Merges universal styles from both native and RSD implementations.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ThemeTokens from core theming for universal styling.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create consolidated RSD styles for Progress component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base progress container styles (consolidated from native + RSD)
  progressContainer: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm + "px",
    width: '100%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },

  // Progress wrapper styles (from RSD)
  progressWrapper: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm + "px",
  },

  // Progress bar container styles (consolidated from native + RSD)
  progressBarContainer: {
    position: 'relative',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
    width: '100%',
    height: '8px',
  },

  // Progress bar size variants (consolidated from native + RSD)
  progressBarContainerXs: {
    height: '4px',
  },

  progressBarContainerSm: {
    height: '6px',
  },

  progressBarContainerLg: {
    height: '12px',
  },

  progressBarContainerXl: {
    height: '16px',
  },

  // Progress bar styles (consolidated from native + RSD)
  progressBar: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    transition: 'width 0.3s ease-in-out',
    minWidth: '2px',
  },

  // Progress bar size variants (from RSD)
  progressBarXs: {
    height: '4px',
  },

  progressBarSm: {
    height: '6px',
  },

  progressBarLg: {
    height: '12px',
  },

  progressBarXl: {
    height: '16px',
  },

  // Progress bar variants (consolidated from native + RSD)
  progressBarSuccess: {
    backgroundColor: theme.colors.success,
  },

  progressBarError: {
    backgroundColor: theme.colors.error,
  },

  progressBarWarning: {
    backgroundColor: theme.colors.warning,
  },

  progressBarInfo: {
    backgroundColor: theme.colors.info,
  },

  progressBarSecondary: {
    backgroundColor: theme.colors.textSecondary,
  },

  // Progress bar patterns (consolidated from native + RSD)
  progressBarStriped: {
    backgroundImage: 'linear-gradient(45deg, rgba(255, 255, 255, 0.15) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.15) 75%, transparent 75%, transparent)',
    backgroundSize: '1rem 1rem',
  },

  progressBarAnimated: {
    animation: 'progressStriped 1s linear infinite',
  },

  progressBarIndeterminate: {
    animation: 'progressIndeterminate 1.5s ease-in-out infinite',
  },

  // Progress shape variants (from native + RSD)
  progressSquare: {
    borderRadius: '0',
  },

  progressRound: {
    borderRadius: theme.radius.md,
  },

  // Progress text styles (consolidated from native + RSD)
  progressText: {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    marginTop: theme.spacing.xs + "px",
    textAlign: 'center',
  },

  progressTextXs: {
    fontSize: theme.typography.fontSizeXs,
  },

  progressTextSm: {
    fontSize: theme.typography.fontSizeSm,
  },

  progressTextLg: {
    fontSize: theme.typography.fontSizeLg,
  },

  progressTextXl: {
    fontSize: theme.typography.fontSizeXl,
  },

  // Progress label styles (from native + RSD)
  progressLabel: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs + "px",
  },

  progressDescription: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs + "px",
  },

  // Circular progress styles (from RSD)
  progressCircularContainer: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressCircularSvg: {
    transform: 'rotate(-90deg)',
  },

  progressCircularCircle: {
    transition: 'stroke-dashoffset 0.3s ease',
  },

  progressCircularTrail: {
    stroke: theme.colors.surface,
    fill: 'none',
  },

  progressCircularText: {
    position: 'absolute',
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textPrimary,
  },

  // Dashboard progress styles (from RSD)
  progressDashboardContainer: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressDashboardText: {
    position: 'absolute',
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },

  // Semicircle progress styles (from RSD)
  progressSemicircleContainer: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Steps progress styles (from RSD)
  progressStepsContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm + "px",
    width: '100%',
  },

  progressStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing.xs + "px",
    flex: '1',
  },

  progressStepCircle: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: theme.colors.surface,
    border: `2px solid ${theme.colors.border}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textPrimary,
    transition: 'all 0.3s ease',
  },

  progressStepCircleActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    color: '#ffffff',
  },

  progressStepCircleCompleted: {
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.success,
    color: '#ffffff',
  },

  progressStepLine: {
    flex: '1',
    height: '2px',
    backgroundColor: theme.colors.border,
    transition: 'all 0.3s ease',
  },

  progressStepLineCompleted: {
    backgroundColor: theme.colors.success,
  },

  progressStepLabel: {
    fontSize: theme.typography.fontSizeXs,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginTop: theme.spacing.xs + "px",
  },

  // Progress icon styles (from RSD)
  progressIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '16px',
    height: '16px',
  },

  progressSuccessIcon: {
    color: theme.colors.success,
  },

  progressErrorIcon: {
    color: theme.colors.error,
  },

  progressWarningIcon: {
    color: theme.colors.warning,
  },

  progressInfoIcon: {
    color: theme.colors.info,
  },

  progressActiveIcon: {
    color: theme.colors.primary,
    animation: 'progressPulse 1.5s ease-in-out infinite',
  },

  // Loading state styles (from RSD)
  progressLoading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '40px',
  },

  progressLoadingPlaceholder: {
    width: '100%',
    height: '8px',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.sm,
    position: 'relative',
    overflow: 'hidden',
  },

  // Vertical progress styles (from RSD)
  progressVerticalContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: '200px',
    width: '8px',
    position: 'relative',
  },

  progressVerticalBar: {
    position: 'absolute',
    bottom: '0',
    left: '0',
    width: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    transition: 'height 0.3s ease',
    minHeight: '2px',
  },

  // Gradient progress styles (from RSD)
  progressGradient: {
    background: `linear-gradient(90deg, ${theme.colors.primary} 0%, ${theme.colors.primary}dd 100%)`,
  },

  // Animation keyframes (from RSD)
  progressStriped: css.keyframes({
    '0%': {
      backgroundPosition: '0 0',
    },
    '100%': {
      backgroundPosition: '1rem 0',
    },
  }),

  progressIndeterminate: css.keyframes({
    '0%': {
      left: '-35%',
      right: '100%',
    },
    '60%': {
      left: '100%',
      right: '-90%',
    },
    '100%': {
      left: '100%',
      right: '-90%',
    },
  }),

  progressPulse: css.keyframes({
    '0%': {
      opacity: 1,
    },
    '50%': {
      opacity: 0.5,
    },
    '100%': {
      opacity: 1,
    },
  }),

  progressCircularRotate: css.keyframes({
    '0%': {
      transform: 'rotate(0deg)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  }),

  // Animation styles (from RSD)
  progressAnimated: {
    animation: 'progressAnimated 0.2s ease-out',
  },

  // Mobile responsive styles (from RSD)
  progressMobile: {
    minHeight: '44px',
  },

  progressTextMobile: {
    fontSize: theme.typography.fontSizeMd,
  },

  // Accessibility styles (from RSD)
  progressSrOnly: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: '0',
  },

  progressFocusIndicator: {
    position: 'absolute',
    top: '-2px',
    left: '-2px',
    right: '-2px',
    bottom: '-2px',
    border: `2px solid ${theme.colors.primary}`,
    borderRadius: theme.radius.sm,
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  },

  progressFocusIndicatorVisible: {
    opacity: 1,
  },

  // Dark mode support (from RSD)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
    },
  },
});
