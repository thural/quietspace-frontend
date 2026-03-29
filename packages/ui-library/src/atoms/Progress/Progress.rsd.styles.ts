/**
 * Progress RSD Styles
 *
 * React Strict DOM styles for Progress component using css.create.
 * Provides comprehensive styling for all progress variants and states.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming'

/**
 * Progress RSD Styles
 * 
 * Comprehensive styling system for progress components
 * using React Strict DOM css.create for universal compatibility.
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS) => ({
  /**
   * Base progress container styles
   */
  progressContainer: css.create({
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%',
  }),

  /**
   * Progress wrapper styles
   */
  progressWrapper: css.create({
    position: 'relative',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  }),

  /**
   * Progress bar container styles
   */
  progressBarContainer: css.create({
    position: 'relative',
    width: '100%',
    height: '8px',
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.sm,
    overflow: 'hidden',
  }),

  /**
   * Progress bar styles
   */
  progressBar: css.create({
    position: 'relative',
    height: '100%',
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.sm,
    transition: 'width 0.3s ease',
    minWidth: '2px',
  }),

  /**
   * Progress bar styles - success state
   */
  progressBarSuccess: css.create({
    backgroundColor: theme.colors.background,
  }),

  /**
   * Progress bar styles - error state
   */
  progressBarError: css.create({
    backgroundColor: theme.colors.background,
  }),

  /**
   * Progress bar styles - warning state
   */
  progressBarWarning: css.create({
    backgroundColor: theme.colors.background,
  }),

  /**
   * Progress bar styles - info state
   */
  progressBarInfo: css.create({
    backgroundColor: theme.colors.background,
  }),

  /**
   * Progress bar styles - secondary state
   */
  progressBarSecondary: css.create({
    backgroundColor: theme.colors.background,
  }),

  /**
   * Progress bar styles - striped
   */
  progressBarStriped: css.create({
    backgroundImage: 'linear-gradient(45deg, rgba(255, 255, 255, 0.15) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.15) 75%, transparent 75%, transparent)',
    backgroundSize: '1rem 1rem',
  }),

  /**
   * Progress bar styles - animated striped
   */
  progressBarAnimated: css.create({
    animation: 'progressStriped 1s linear infinite',
  }),

  /**
   * Progress bar styles - indeterminate
   */
  progressBarIndeterminate: css.create({
    animation: 'progressIndeterminate 1.5s ease-in-out infinite',
  }),

  /**
   * Small size variants
   */
  progressBarContainerSm: css.create({
    height: '6px',
  }),

  progressBarSm: css.create({
    height: '6px',
  }),

  /**
   * Large size variants
   */
  progressBarContainerLg: css.create({
    height: '12px',
  }),

  progressBarLg: css.create({
    height: '12px',
  }),

  /**
   * Extra small size variants
   */
  progressBarContainerXs: css.create({
    height: '4px',
  }),

  progressBarXs: css.create({
    height: '4px',
  }),

  /**
   * Extra large size variants
   */
  progressBarContainerXl: css.create({
    height: '16px',
  }),

  progressBarXl: css.create({
    height: '16px',
  }),

  /**
   * Circular progress container styles
   */
  progressCircularContainer: css.create({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),

  /**
   * Circular progress SVG styles
   */
  progressCircularSvg: css.create({
    transform: 'rotate(-90deg)',
  }),

  /**
   * Circular progress circle styles
   */
  progressCircularCircle: css.create({
    transition: 'stroke-dashoffset 0.3s ease',
  }),

  /**
   * Circular progress trail styles
   */
  progressCircularTrail: css.create({
    stroke: '#f0f0f0',
    fill: 'none',
  }),

  /**
   * Circular progress text styles
   */
  progressCircularText: css.create({
    position: 'absolute',
    fontSize: '14px',
    fontWeight: '600',
    color: theme.colors.textPrimary,
  }),

  /**
   * Dashboard progress styles
   */
  progressDashboardContainer: css.create({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),

  /**
   * Dashboard progress text styles
   */
  progressDashboardText: css.create({
    position: 'absolute',
    fontSize: '16px',
    fontWeight: '600',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  }),

  /**
   * Semicircle progress styles
   */
  progressSemicircleContainer: css.create({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),

  /**
   * Steps progress container styles
   */
  progressStepsContainer: css.create({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
  }),

  /**
   * Step indicator styles
   */
  progressStep: css.create({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    flex: 1,
  }),

  /**
   * Step indicator circle styles
   */
  progressStepCircle: css.create({
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: theme.colors.background,
    border: '2px solid #e0e0e0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: '600',
    color: theme.colors.textPrimary,
    transition: 'all 0.3s ease',
  }),

  /**
   * Step indicator circle styles - active state
   */
  progressStepCircleActive: css.create({
    backgroundColor: theme.colors.background,
    borderColor: '#007acc',
    color: theme.colors.textPrimary,
  }),

  /**
   * Step indicator circle styles - completed state
   */
  progressStepCircleCompleted: css.create({
    backgroundColor: theme.colors.background,
    borderColor: '#28a745',
    color: theme.colors.textPrimary,
  }),

  /**
   * Step indicator line styles
   */
  progressStepLine: css.create({
    flex: 1,
    height: '2px',
    backgroundColor: theme.colors.background,
    transition: 'all 0.3s ease',
  }),

  /**
   * Step indicator line styles - completed state
   */
  progressStepLineCompleted: css.create({
    backgroundColor: theme.colors.background,
  }),

  /**
   * Step label styles
   */
  progressStepLabel: css.create({
    fontSize: '12px',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginTop: '4px',
  }),

  /**
   * Progress text styles
   */
  progressText: css.create({
    fontSize: '14px',
    fontWeight: '500',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  }),

  /**
   * Progress text styles - small
   */
  progressTextSm: css.create({
    fontSize: '12px',
  }),

  /**
   * Progress text styles - large
   */
  progressTextLg: css.create({
    fontSize: '16px',
  }),

  /**
   * Progress text styles - extra small
   */
  progressTextXs: css.create({
    fontSize: '11px',
  }),

  /**
   * Progress text styles - extra large
   */
  progressTextXl: css.create({
    fontSize: '18px',
  }),

  /**
   * Progress label styles
   */
  progressLabel: css.create({
    fontSize: '14px',
    fontWeight: '500',
    color: theme.colors.textPrimary,
    marginBottom: '4px',
  }),

  /**
   * Progress description styles
   */
  progressDescription: css.create({
    fontSize: '12px',
    color: theme.colors.textPrimary,
    marginTop: '4px',
  }),

  /**
   * Progress icon styles
   */
  progressIcon: css.create({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '16px',
    height: '16px',
  }),

  /**
   * Success icon styles
   */
  progressSuccessIcon: css.create({
    color: theme.colors.textPrimary,
  }),

  /**
   * Error icon styles
   */
  progressErrorIcon: css.create({
    color: theme.colors.textPrimary,
  }),

  /**
   * Warning icon styles
   */
  progressWarningIcon: css.create({
    color: theme.colors.textPrimary,
  }),

  /**
   * Info icon styles
   */
  progressInfoIcon: css.create({
    color: theme.colors.textPrimary,
  }),

  /**
   * Active icon styles
   */
  progressActiveIcon: css.create({
    color: theme.colors.textPrimary,
    animation: 'progressPulse 1.5s ease-in-out infinite',
  }),

  /**
   * Loading state styles
   */
  progressLoading: css.create({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '40px',
  }),

  progressLoadingPlaceholder: css.create({
    width: '100%',
    height: '8px',
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.sm,
    position: 'relative',
    overflow: 'hidden',
  }),

  /**
   * Vertical progress styles
   */
  progressVerticalContainer: css.create({
    display: 'flex',
    flexDirection: 'column',
    height: '200px',
    width: '8px',
    position: 'relative',
  }),

  progressVerticalBar: css.create({
    position: 'absolute',
    bottom: '0',
    left: '0',
    width: '100%',
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.sm,
    transition: 'height 0.3s ease',
    minHeight: '2px',
  }),

  /**
   * Gradient progress styles
   */
  progressGradient: css.create({
    background: 'linear-gradient(90deg, #007acc 0%, #0056b3 100%)',
  }),

  /**
   * Square shape styles
   */
  progressSquare: css.create({
    borderRadius: '0',
  }),

  /**
   * Round shape styles
   */
  progressRound: css.create({
    borderRadius: theme.radius.sm,
  }),

  /**
   * Animation keyframes
   */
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

  /**
   * Animation styles
   */
  progressAnimated: css.create({
    animation: 'progressAnimated 0.2s ease-out',
  }),

  /**
   * Mobile responsive styles
   */
  progressMobile: css.create({
    minHeight: '44px',
  }),

  progressTextMobile: css.create({
    fontSize: '16px',
  }),

  /**
   * Screen reader only styles
   */
  progressSrOnly: css.create({
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: 0,
  }),

  /**
   * Focus indicator styles
   */
  progressFocusIndicator: css.create({
    position: 'absolute',
    top: '-2px',
    left: '-2px',
    right: '-2px',
    bottom: '-2px',
    border: '2px solid #007acc',
    borderRadius: theme.radius.sm,
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  }),

  /**
   * Focus indicator styles - visible state
   */
  progressFocusIndicatorVisible: css.create({
    opacity: 1,
  }),
};
