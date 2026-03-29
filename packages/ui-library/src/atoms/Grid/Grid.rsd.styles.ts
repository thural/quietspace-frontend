/**
 * Grid RSD Styles
 *
 * React Strict DOM styles using css.create with library-agnostic tokens.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ColorTokens, TypographyTokens, SpacingTokens, RadiusTokens from core theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create RSD styles for Grid component
 */
export function createRsdStyles(theme: ThemeTokens = THEME_DEFAULTS) {
  return css.create({
    // Base grid styles
    base: {
      display: 'grid',
      transition: 'all 0.2s ease',
    },

    // Column variants
    columns1: {
      gridTemplateColumns: 'repeat(1, 1fr)',
    },

    columns2: {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },

    columns3: {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },

    columns4: {
      gridTemplateColumns: 'repeat(4, 1fr)',
    },

    columns5: {
      gridTemplateColumns: 'repeat(5, 1fr)',
    },

    columns6: {
      gridTemplateColumns: 'repeat(6, 1fr)',
    },

    columns7: {
      gridTemplateColumns: 'repeat(7, 1fr)',
    },

    columns8: {
      gridTemplateColumns: 'repeat(8, 1fr)',
    },

    columns9: {
      gridTemplateColumns: 'repeat(9, 1fr)',
    },

    columns10: {
      gridTemplateColumns: 'repeat(10, 1fr)',
    },

    columns11: {
      gridTemplateColumns: 'repeat(11, 1fr)',
    },

    columns12: {
      gridTemplateColumns: 'repeat(12, 1fr)',
    },

    // Direction variants
    directionRow: {
      flexDirection: 'row',
    },

    directionColumn: {
      flexDirection: 'column',
    },

    directionRowReverse: {
      flexDirection: 'row-reverse',
    },

    directionColumnReverse: {
      flexDirection: 'column-reverse',
    },

    // Align variants
    alignStart: {
      alignItems: 'flex-start',
    },

    alignCenter: {
      alignItems: 'center',
    },

    alignEnd: {
      alignItems: 'flex-end',
    },

    alignStretch: {
      alignItems: 'stretch',
    },

    // Justify variants
    justifyStart: {
      justifyContent: 'flex-start',
    },

    justifyCenter: {
      justifyContent: 'center',
    },

    justifyEnd: {
      justifyContent: 'flex-end',
    },

    justifyBetween: {
      justifyContent: 'space-between',
    },

    justifyAround: {
      justifyContent: 'space-around',
    },

    justifyEvenly: {
      justifyContent: 'space-evenly',
    },

    justifyStretch: {
      justifyContent: 'stretch',
    },

    // Wrap variants
    wrapNowrap: {
      flexWrap: 'nowrap',
    },

    wrapWrap: {
      flexWrap: 'wrap',
    },

    wrapWrapReverse: {
      flexWrap: 'wrap-reverse',
    },

    // Gap variants
    gapNone: {
      gap: '0',
    },

    gapXs: {
      gap: theme.spacing.xs,
    },

    gapSm: {
      gap: theme.spacing.sm,
    },

    gapMd: {
      gap: theme.spacing.md,
    },

    gapLg: {
      gap: theme.spacing.lg,
    },

    gapXl: {
      gap: theme.spacing.xl,
    },

    gapXxl: {
      gap: theme.spacing.xxl,
    },

    // Auto rows for minimum item height
    autoRows: {
      gridAutoRows: 'minmax(min-content, max-content)',
    },

    minItemHeight: {
      gridAutoRows: 'minmax(min-content, max-content)',
    },

    // Width variants
    widthFull: {
      width: '100%',
    },

    widthAuto: {
      width: 'auto',
    },

    // Max width
    maxWidth: {
      maxWidth: '1200px',
    },

    maxWidthSm: {
      maxWidth: '640px',
    },

    maxWidthMd: {
      maxWidth: '768px',
    },

    maxWidthLg: {
      maxWidth: '1024px',
    },

    maxWidthXl: {
      maxWidth: '1280px',
    },

    // Interactive states
    interactive: {
      cursor: 'pointer',
      transition: 'opacity 0.2s ease',
    },

    hover: {
      opacity: 0.9,
    },

    focus: {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: '2px',
      borderRadius: theme.radius.sm,
    },

    // Error state
    error: {
      backgroundColor: '#fee',
      border: `1px solid ${theme.colors.danger}`,
      borderRadius: theme.radius.sm,
      padding: theme.spacing.md,
    },

    // Responsive styles
    responsive: {
      '@media (max-width: 640px)': {
        gridTemplateColumns: 'repeat(1, 1fr)',
        gap: theme.spacing.sm,
      },
    },

    responsiveSm: {
      '@media (max-width: 768px)': {
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: theme.spacing.sm,
      },
    },

    responsiveMd: {
      '@media (max-width: 1024px)': {
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: theme.spacing.md,
      },
    },

    responsiveLg: {
      '@media (max-width: 1280px)': {
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: theme.spacing.md,
      },
    },

    // Layout utilities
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

    // Grid item utilities
    item: {
      display: 'contents',
    },

    itemSpan1: {
      gridColumn: 'span 1',
    },

    itemSpan2: {
      gridColumn: 'span 2',
    },

    itemSpan3: {
      gridColumn: 'span 3',
    },

    itemSpan4: {
      gridColumn: 'span 4',
    },

    itemSpan6: {
      gridColumn: 'span 6',
    },

    itemSpan12: {
      gridColumn: 'span 12',
    },

    itemRowSpan1: {
      gridRow: 'span 1',
    },

    itemRowSpan2: {
      gridRow: 'span 2',
    },

    itemRowSpan3: {
      gridRow: 'span 3',
    },

    // Grid area utilities
    area: {
      gridArea: 'auto',
    },

    areaStart: {
      gridArea: 'start',
    },

    areaCenter: {
      gridArea: 'center',
    },

    areaEnd: {
      gridArea: 'end',
    },

    // Grid template areas
    templateAreas: {
      gridTemplateAreas: 'none',
    },

    templateAreasAuto: {
      gridTemplateAreas: 'auto',
    },

    // Grid flow utilities
    flowRow: {
      gridAutoFlow: 'row',
    },

    flowColumn: {
      gridAutoFlow: 'column',
    },

    flowDense: {
      gridAutoFlow: 'dense',
    },

    flowRowDense: {
      gridAutoFlow: 'row dense',
    },

    flowColumnDense: {
      gridAutoFlow: 'column dense',
    },
  });
}

/**
 * Create dynamic styles for Grid component
 */
export function createRsdDynamicStyles() {
  return css.create({
    // Dynamic styles based on props
    dynamic: {
      // Will be used for dynamic style calculations
    },
  });
}
