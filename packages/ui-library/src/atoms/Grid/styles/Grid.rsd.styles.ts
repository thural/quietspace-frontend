/**
 * Grid Consolidated RSD Styles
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
 * Create consolidated RSD styles for Grid component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base grid container styles (consolidated from native + RSD)
  gridContainer: {
    display: 'grid',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    transition: 'all 0.2s ease',
  },

  // Grid container with gap styles (consolidated from native + RSD)
  gridContainerWithGap: {
    display: 'grid',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    gap: theme.spacing.md,
  },

  // Grid item styles (consolidated from native + RSD)
  gridItem: {
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },

  // Grid item with gap styles (consolidated from native + RSD)
  gridItemWithGap: {
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },

  // Column variants (consolidated from native + RSD)
  gridColumns1: {
    gridTemplateColumns: 'repeat(1, 1fr)',
  },

  gridColumns2: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },

  gridColumns3: {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },

  gridColumns4: {
    gridTemplateColumns: 'repeat(4, 1fr)',
  },

  gridColumns5: {
    gridTemplateColumns: 'repeat(5, 1fr)',
  },

  gridColumns6: {
    gridTemplateColumns: 'repeat(6, 1fr)',
  },

  gridColumns7: {
    gridTemplateColumns: 'repeat(7, 1fr)',
  },

  gridColumns8: {
    gridTemplateColumns: 'repeat(8, 1fr)',
  },

  gridColumns9: {
    gridTemplateColumns: 'repeat(9, 1fr)',
  },

  gridColumns10: {
    gridTemplateColumns: 'repeat(10, 1fr)',
  },

  gridColumns11: {
    gridTemplateColumns: 'repeat(11, 1fr)',
  },

  gridColumns12: {
    gridTemplateColumns: 'repeat(12, 1fr)',
  },

  // Direction variants (consolidated from native + RSD)
  gridDirectionRow: {
    flexDirection: 'row',
  },

  gridDirectionColumn: {
    flexDirection: 'column',
  },

  gridDirectionRowReverse: {
    flexDirection: 'row-reverse',
  },

  gridDirectionColumnReverse: {
    flexDirection: 'column-reverse',
  },

  // Wrap variants (consolidated from native + RSD)
  gridWrap: {
    flexWrap: 'wrap',
  },

  gridWrapReverse: {
    flexWrap: 'wrap-reverse',
  },

  gridNoWrap: {
    flexWrap: 'nowrap',
  },

  // Align variants (consolidated from native + RSD)
  gridAlignStart: {
    alignItems: 'flex-start',
  },

  gridAlignCenter: {
    alignItems: 'center',
  },

  gridAlignEnd: {
    alignItems: 'flex-end',
  },

  gridAlignStretch: {
    alignItems: 'stretch',
  },

  // Justify variants (consolidated from native + RSD)
  gridJustifyStart: {
    justifyContent: 'flex-start',
  },

  gridJustifyCenter: {
    justifyContent: 'center',
  },

  gridJustifyEnd: {
    justifyContent: 'flex-end',
  },

  gridJustifySpaceBetween: {
    justifyContent: 'space-between',
  },

  gridJustifySpaceAround: {
    justifyContent: 'space-around',
  },

  gridJustifySpaceEvenly: {
    justifyContent: 'space-evenly',
  },

  // Gap variants (consolidated from native + RSD)
  gridGapNone: {
    gap: '0',
  },

  gridGapXs: {
    gap: theme.spacing.xs,
  },

  gridGapSm: {
    gap: theme.spacing.sm,
  },

  gridGapMd: {
    gap: theme.spacing.md,
  },

  gridGapLg: {
    gap: theme.spacing.lg,
  },

  gridGapXl: {
    gap: theme.spacing.xl,
  },

  gridGapXxl: {
    gap: theme.spacing.xxl,
  },

  // Interactive states (consolidated from native + RSD)
  gridInteractive: {
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },

  gridHovered: {
    opacity: '0.9',
  },

  gridFocused: {
    outline: '2px solid ' + theme.colors.primary,
    outlineOffset: '2px',
    borderRadius: theme.radius.sm + "px",
  },

  gridError: {
    backgroundColor: '#fee',
    border: '1px solid ' + theme.colors.error,
    borderRadius: theme.radius.sm + "px",
    padding: theme.spacing.md + "px",
  },

  gridDisabled: {
    opacity: '0.5',
  },

  // Responsive styles (consolidated from native + RSD)
  gridResponsive: {
    maxWidth: '100%',
    '@media (max-width: 640px)': {
      gridTemplateColumns: 'repeat(1, 1fr)',
      gap: theme.spacing.sm,
    },
  },

  gridResponsiveSm: {
    '@media (max-width: 768px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: theme.spacing.sm,
    },
  },

  gridResponsiveMd: {
    '@media (max-width: 1024px)': {
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: theme.spacing.md,
    },
  },

  gridResponsiveLg: {
    '@media (max-width: 1280px)': {
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: theme.spacing.md,
    },
  },

  // Width variants (consolidated from native + RSD)
  gridFullWidth: {
    width: '100%',
  },

  gridMaxWidth: {
    maxWidth: '100%',
  },

  gridMaxWidthSm: {
    maxWidth: '640px',
  },

  gridMaxWidthMd: {
    maxWidth: '768px',
  },

  gridMaxWidthLg: {
    maxWidth: '1024px',
  },

  gridMaxWidthXl: {
    maxWidth: '1280px',
  },

  // Grid item utilities (consolidated from native + RSD)
  gridItemMinHeight: {
    minHeight: 'auto',
  },

  // Grid item span utilities (consolidated from native + RSD)
  gridItemSpan1: {
    gridColumn: 'span 1',
  },

  gridItemSpan2: {
    gridColumn: 'span 2',
  },

  gridItemSpan3: {
    gridColumn: 'span 3',
  },

  gridItemSpan4: {
    gridColumn: 'span 4',
  },

  gridItemSpan6: {
    gridColumn: 'span 6',
  },

  gridItemSpan12: {
    gridColumn: 'span 12',
  },

  // Grid item row span utilities (consolidated from native + RSD)
  gridItemRowSpan1: {
    gridRow: 'span 1',
  },

  gridItemRowSpan2: {
    gridRow: 'span 2',
  },

  gridItemRowSpan3: {
    gridRow: 'span 3',
  },

  // Grid area utilities (consolidated from native + RSD)
  gridArea: {
    gridArea: 'auto',
  },

  gridAreaStart: {
    gridArea: 'start',
  },

  gridAreaCenter: {
    gridArea: 'center',
  },

  gridAreaEnd: {
    gridArea: 'end',
  },

  // Grid template areas (consolidated from native + RSD)
  gridTemplateAreas: {
    gridTemplateAreas: 'none',
  },

  gridTemplateAreasAuto: {
    gridTemplateAreas: 'auto',
  },

  // Grid flow utilities (consolidated from native + RSD)
  gridFlowRow: {
    gridAutoFlow: 'row',
  },

  gridFlowColumn: {
    gridAutoFlow: 'column',
  },

  gridFlowDense: {
    gridAutoFlow: 'dense',
  },

  gridFlowRowDense: {
    gridAutoFlow: 'row dense',
  },

  gridFlowColumnDense: {
    gridAutoFlow: 'column dense',
  },

  // Grid auto rows (consolidated from native + RSD)
  gridAutoRows: {
    gridAutoRows: 'minmax(min-content, max-content)',
  },

  // Layout utilities (consolidated from native + RSD)
  gridBlock: {
    display: 'block',
  },

  gridInline: {
    display: 'inline',
  },

  gridInlineBlock: {
    display: 'inline-block',
  },

  gridFlex: {
    display: 'flex',
  },

  gridInlineFlex: {
    display: 'inline-flex',
  },

  gridHidden: {
    display: 'none',
  },

  // Position utilities (consolidated from native + RSD)
  gridRelative: {
    position: 'relative',
  },

  gridAbsolute: {
    position: 'absolute',
  },

  gridFixed: {
    position: 'fixed',
  },

  gridSticky: {
    position: 'sticky',
  },

  gridStatic: {
    position: 'static',
  },

  // Overflow utilities (consolidated from native + RSD)
  gridOverflowVisible: {
    overflow: 'visible',
  },

  gridOverflowHidden: {
    overflow: 'hidden',
  },

  gridOverflowScroll: {
    overflow: 'scroll',
  },

  gridOverflowAuto: {
    overflow: 'auto',
  },

  // Opacity utilities (consolidated from native + RSD)
  gridOpacity0: {
    opacity: '0',
  },

  gridOpacity25: {
    opacity: '0.25',
  },

  gridOpacity50: {
    opacity: '0.5',
  },

  gridOpacity75: {
    opacity: '0.75',
  },

  gridOpacity100: {
    opacity: '1',
  },

  // Z-index utilities (consolidated from native + RSD)
  gridZIndexAuto: {
    zIndex: 'auto',
  },

  gridZIndex1: {
    zIndex: '1',
  },

  gridZIndex10: {
    zIndex: '10',
  },

  gridZIndex100: {
    zIndex: '100',
  },

  gridZIndex1000: {
    zIndex: '1000',
  },

  // Dark mode support (consolidated from native + RSD)
  gridDarkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      color: theme.colors.textPrimary,
    },
  },
});

/**
 * Create dynamic styles for Grid component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Custom grid columns
  withColumns: (columns: number) => ({
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
  }),

  // Custom gap
  withGap: (gap: string | number) => ({
    gap: typeof gap === 'number' ? `${gap}px` : gap,
  }),

  // Custom direction
  withDirection: (direction: 'row' | 'column' | 'row-reverse' | 'column-reverse' = 'row') => ({
    flexDirection: direction,
  }),

  // Custom wrap
  withWrap: (wrap: 'nowrap' | 'wrap' | 'wrap-reverse' = 'wrap') => ({
    flexWrap: wrap,
  }),

  // Custom align
  withAlign: (align: 'start' | 'center' | 'end' | 'stretch' = 'stretch') => ({
    alignItems: align === 'start' ? 'flex-start' : align === 'end' ? 'flex-end' : align,
  }),

  // Custom justify
  withJustify: (justify: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly' = 'start') => ({
    justifyContent: justify === 'start' ? 'flex-start' : justify === 'end' ? 'flex-end' : justify,
  }),

  // Custom item span
  withItemSpan: (span: number) => ({
    gridColumn: `span ${span}`,
  }),

  // Custom item row span
  withItemRowSpan: (span: number) => ({
    gridRow: `span ${span}`,
  }),

  // Custom area
  withArea: (area: string) => ({
    gridArea: area,
  }),

  // Custom template areas
  withTemplateAreas: (areas: string) => ({
    gridTemplateAreas: areas,
  }),

  // Custom auto flow
  withAutoFlow: (flow: 'row' | 'column' | 'dense' | 'row dense' | 'column dense' = 'row') => ({
    gridAutoFlow: flow,
  }),

  // Custom auto rows
  withAutoRows: (rows: string) => ({
    gridAutoRows: rows,
  }),

  // Custom min item height
  withMinItemHeight: (height: string | number) => ({
    minHeight: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom max width
  withMaxWidth: (width: string | number) => ({
    maxWidth: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom width
  withWidth: (width: string | number) => ({
    width: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom height
  withHeight: (height: string | number) => ({
    height: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex.toString(),
  }),

  // Custom opacity
  withOpacity: (opacity: number) => ({
    opacity: opacity.toString(),
  }),

  // Custom position
  withPosition: (position: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky') => ({
    position: position,
  }),

  // Custom overflow
  withOverflow: (overflow: 'visible' | 'hidden' | 'scroll' | 'auto') => ({
    overflow: overflow,
  }),

  // Custom display
  withDisplay: (display: 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'none' | 'grid') => ({
    display: display,
  }),

  // Responsive breakpoint styles
  withResponsiveBreakpoints: (breakpoints: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  }) => {
    const responsiveStyles: any = {};

    if (breakpoints.xs !== undefined) {
      responsiveStyles['@media (max-width: 480px)'] = {
        gridTemplateColumns: `repeat(${breakpoints.xs}, 1fr)`,
      };
    }

    if (breakpoints.sm !== undefined) {
      responsiveStyles['@media (max-width: 768px)'] = {
        gridTemplateColumns: `repeat(${breakpoints.sm}, 1fr)`,
      };
    }

    if (breakpoints.md !== undefined) {
      responsiveStyles['@media (max-width: 1024px)'] = {
        gridTemplateColumns: `repeat(${breakpoints.md}, 1fr)`,
      };
    }

    if (breakpoints.lg !== undefined) {
      responsiveStyles['@media (max-width: 1280px)'] = {
        gridTemplateColumns: `repeat(${breakpoints.lg}, 1fr)`,
      };
    }

    if (breakpoints.xl !== undefined) {
      responsiveStyles['@media (min-width: 1281px)'] = {
        gridTemplateColumns: `repeat(${breakpoints.xl}, 1fr)`,
      };
    }

    return responsiveStyles;
  },

  // Custom state styles
  withState: (state: 'hover' | 'focus' | 'error' | 'disabled') => {
    switch (state) {
      case 'hover':
        return {
          opacity: '0.9',
        };
      case 'focus':
        return {
          outline: '2px solid ' + theme.colors.primary,
          outlineOffset: '2px',
          borderRadius: theme.radius.sm + "px",
        };
      case 'error':
        return {
          backgroundColor: '#fee',
          border: '1px solid ' + theme.colors.error,
          borderRadius: theme.radius.sm + "px",
          padding: theme.spacing.md + "px",
        };
      case 'disabled':
        return {
          opacity: '0.5',
        };
      default:
        return {};
    }
  },

  // Custom item width calculation
  withItemWidth: (columns: number, gap: number = 0) => ({
    width: `calc(${100 / columns}% - ${gap}px)`,
  }),

  // Custom grid item styles
  withItemStyles: (itemIndex: number = 0, gap: number = 0) => ({
    marginLeft: itemIndex > 0 ? `${gap}px` : '0',
    marginBottom: `${gap}px`,
  }),
});
