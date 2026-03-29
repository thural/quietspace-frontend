/**
 * Skeleton RSD Styles
 *
 * React Strict DOM styles for Skeleton component using css.create.
 * Provides comprehensive styling for all skeleton variants and animations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Skeleton RSD Styles
 * 
 * Comprehensive styling system for skeleton components
 * using React Strict DOM css.create for universal compatibility.
 */
/**
 * Create skeleton styles with theme support
 */
export const createSkeletonStyles = (theme: ThemeTokens = THEME_DEFAULTS) => ({
  /**
   * Base skeleton container styles
   */
  skeletonContainer: css.create({
    display: 'inline-block',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: theme.colors.neutral,
    borderRadius: theme.radius.sm,
  }),

  /**
   * Skeleton container styles - text shape
   */
  skeletonText: css.create({
    height: '1em',
    width: '100%',
    marginBottom: '0.5em',
    borderRadius: theme.radius.sm,
  }),

  /**
   * Skeleton container styles - circular shape
   */
  skeletonCircular: css.create({
    borderRadius: theme.radius.full,
    flexShrink: 0,
  }),

  /**
   * Skeleton container styles - rectangular shape
   */
  skeletonRectangular: css.create({
    borderRadius: theme.radius.sm,
  }),

  /**
   * Skeleton container styles - rounded shape
   */
  skeletonRounded: css.create({
    borderRadius: '8px',
  }),

  /**
   * Skeleton container styles - square shape
   */
  skeletonSquare: css.create({
    borderRadius: '0',
  }),

  /**
   * Skeleton container styles - pill shape
   */
  skeletonPill: css.create({
    borderRadius: '9999px',
  }),

  /**
   * Skeleton container styles - avatar shape
   */
  skeletonAvatar: css.create({
    borderRadius: theme.radius.full,
    width: '40px',
    height: '40px',
    flexShrink: 0,
  }),

  /**
   * Skeleton container styles - image shape
   */
  skeletonImage: css.create({
    borderRadius: theme.radius.sm,
    aspectRatio: '16/9',
  }),

  /**
   * Skeleton container styles - button shape
   */
  skeletonButton: css.create({
    borderRadius: '6px',
    height: '40px',
    width: '120px',
  }),

  /**
   * Skeleton container styles - input shape
   */
  skeletonInput: css.create({
    borderRadius: theme.radius.sm,
    height: '40px',
    width: '100%',
  }),

  /**
   * Skeleton container styles - card shape
   */
  skeletonCard: css.create({
    borderRadius: '8px',
    padding: '16px',
    width: '100%',
  }),

  /**
   * Skeleton container styles - list shape
   */
  skeletonList: css.create({
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  }),

  /**
   * Skeleton container styles - table shape
   */
  skeletonTable: css.create({
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  }),

  /**
   * Skeleton container styles - circle shape (alias for circular)
   */
  skeletonCircle: css.create({
    borderRadius: theme.radius.full,
    flexShrink: 0,
  }),

  /**
   * Skeleton container styles - rect shape (alias for rectangular)
   */
  skeletonRect: css.create({
    borderRadius: theme.radius.sm,
  }),

  /**
   * Size variants
   */
  skeletonXs: css.create({
    width: '20px',
    height: '20px',
  }),

  skeletonSm: css.create({
    width: '32px',
    height: '32px',
  }),

  skeletonMd: css.create({
    width: '48px',
    height: '48px',
  }),

  skeletonLg: css.create({
    width: '64px',
    height: '64px',
  }),

  skeletonXl: css.create({
    width: '80px',
    height: '80px',
  }),

  /**
   * Text size variants
   */
  skeletonTextXs: css.create({
    height: '0.75em',
  }),

  skeletonTextSm: css.create({
    height: '0.875em',
  }),

  skeletonTextMd: css.create({
    height: '1em',
  }),

  skeletonTextLg: css.create({
    height: '1.125em',
  }),

  skeletonTextXl: css.create({
    height: '1.25em',
  }),

  /**
   * Animation styles - pulse
   */
  skeletonPulse: css.create({
    animation: 'skeletonPulse 1.5s ease-in-out infinite',
  }),

  /**
   * Animation styles - wave
   */
  skeletonWave: css.create({
    animation: 'skeletonWave 1.6s linear infinite',
  }),

  /**
   * Animation styles - fade
   */
  skeletonFade: css.create({
    animation: 'skeletonFade 1.5s ease-in-out infinite',
  }),

  /**
   * Animation styles - shimmer
   */
  skeletonShimmer: css.create({
    animation: 'skeletonShimmer 2s linear infinite',
  }),

  /**
   * Animation styles - blink
   */
  skeletonBlink: css.create({
    animation: 'skeletonBlink 1.5s ease-in-out infinite',
  }),

  /**
   * Animation styles - slide
   */
  skeletonSlide: css.create({
    animation: 'skeletonSlide 1.5s ease-in-out infinite',
  }),

  /**
   * Animation styles - rotate
   */
  skeletonRotate: css.create({
    animation: 'skeletonRotate 2s linear infinite',
  }),

  /**
   * Animation styles - scale
   */
  skeletonScale: css.create({
    animation: 'skeletonScale 1.5s ease-in-out infinite',
  }),

  /**
   * Animation styles - none
   */
  skeletonNone: css.create({
    animation: 'none',
  }),

  /**
   * Variant styles - default
   */
  skeletonDefault: css.create({
    backgroundColor: '#f0f0f0',
  }),

  /**
   * Variant styles - primary
   */
  skeletonPrimary: css.create({
    backgroundColor: '#e3f2fd',
  }),

  /**
   * Variant styles - secondary
   */
  skeletonSecondary: css.create({
    backgroundColor: '#f5f5f5',
  }),

  /**
   * Variant styles - success
   */
  skeletonSuccess: css.create({
    backgroundColor: '#e8f5e8',
  }),

  /**
   * Variant styles - warning
   */
  skeletonWarning: css.create({
    backgroundColor: '#fff3e0',
  }),

  /**
   * Variant styles - error
   */
  skeletonError: css.create({
    backgroundColor: '#ffebee',
  }),

  /**
   * Variant styles - info
   */
  skeletonInfo: css.create({
    backgroundColor: '#e0f2f1',
  }),

  /**
   * Paragraph skeleton container
   */
  skeletonParagraph: css.create({
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5em',
  }),

  /**
   * Paragraph line skeleton
   */
  skeletonParagraphLine: css.create({
    height: '1em',
    backgroundColor: '#f0f0f0',
    borderRadius: theme.radius.sm,
  }),

  /**
   * Paragraph line - last line (shorter)
   */
  skeletonParagraphLineLast: css.create({
    width: '60%',
  }),

  /**
   * Title skeleton
   */
  skeletonTitle: css.create({
    height: '1.25em',
    width: '40%',
    backgroundColor: '#f0f0f0',
    borderRadius: theme.radius.sm,
    marginBottom: '0.75em',
  }),

  /**
   * Avatar with text container
   */
  skeletonAvatarWithText: css.create({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
  }),

  /**
   * Avatar text content
   */
  skeletonAvatarText: css.create({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5em',
  }),

  /**
   * Card skeleton header
   */
  skeletonCardHeader: css.create({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  }),

  /**
   * Card skeleton content
   */
  skeletonCardContent: css.create({
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75em',
  }),

  /**
   * List skeleton item
   */
  skeletonListItem: css.create({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 0',
  }),

  /**
   * Table skeleton row
   */
  skeletonTableRow: css.create({
    display: 'flex',
    gap: '16px',
    padding: '8px 0',
    borderBottom: '1px solid #f0f0f0',
  }),

  /**
   * Table skeleton cell
   */
  skeletonTableCell: css.create({
    flex: 1,
    height: '1em',
    backgroundColor: '#f0f0f0',
    borderRadius: theme.radius.sm,
  }),

  /**
   * Loading state styles
   */
  skeletonLoading: css.create({
    opacity: 1,
    transition: 'opacity 0.3s ease',
  }),

  /**
   * Ready state styles
   */
  skeletonReady: css.create({
    opacity: 0,
    pointerEvents: 'none',
  }),

  /**
   * Error state styles
   */
  skeletonError: css.create({
    backgroundColor: '#ffebee',
    border: '1px solid #ffcdd2',
  }),

  /**
   * Success state styles
   */
  skeletonSuccess: css.create({
    backgroundColor: '#e8f5e8',
    border: '1px solid #c8e6c9',
  }),

  /**
   * Shimmer overlay
   */
  skeletonShimmerOverlay: css.create({
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
    transform: 'translateX(-100%)',
  }),

  /**
   * Mobile responsive styles
   */
  skeletonMobile: css.create({
    minWidth: '44px',
    minHeight: '44px',
  }),

  /**
   * Screen reader only styles
   */
  skeletonSrOnly: css.create({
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
  skeletonFocusIndicator: css.create({
    position: 'absolute',
    top: '-2px',
    left: '-2px',
    right: '-2px',
    bottom: '-2px',
    border: '2px solid #007acc',
    borderRadius: '8px',
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  }),

  /**
   * Focus indicator styles - visible state
   */
  skeletonFocusIndicatorVisible: css.create({
    opacity: 1,
  }),

  /**
   * Animation keyframes
   */
  skeletonPulseKeyframes: css.keyframes({
    '0%': {
      opacity: 1,
    },
    '50%': {
      opacity: 0.4,
    },
    '100%': {
      opacity: 1,
    },
  }),

  skeletonWaveKeyframes: css.keyframes({
    '0%': {
      transform: 'translateX(-100%)',
    },
    '100%': {
      transform: 'translateX(100%)',
    },
  }),

  skeletonFadeKeyframes: css.keyframes({
    '0%': {
      opacity: 0.3,
    },
    '50%': {
      opacity: 0.8,
    },
    '100%': {
      opacity: 0.3,
    },
  }),

  skeletonShimmerKeyframes: css.keyframes({
    '0%': {
      transform: 'translateX(-100%)',
    },
    '100%': {
      transform: 'translateX(100%)',
    },
  }),

  skeletonBlinkKeyframes: css.keyframes({
    '0%': {
      opacity: 1,
    },
    '50%': {
      opacity: 0.2,
    },
    '100%': {
      opacity: 1,
    },
  }),

  skeletonSlideKeyframes: css.keyframes({
    '0%': {
      transform: 'translateY(0)',
    },
    '50%': {
      transform: 'translateY(-4px)',
    },
    '100%': {
      transform: 'translateY(0)',
    },
  }),

  skeletonRotateKeyframes: css.keyframes({
    '0%': {
      transform: 'rotate(0deg)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  }),

  skeletonScaleKeyframes: css.keyframes({
    '0%': {
      transform: 'scale(1)',
    },
    '50%': {
      transform: 'scale(1.05)',
    },
    '100%': {
      transform: 'scale(1)',
    },
  }),
};
