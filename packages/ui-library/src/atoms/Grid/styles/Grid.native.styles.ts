/**
 * Grid Native Styles
 *
 * React Native + Unistyles styles for Grid component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Grid Native Styles
 *
 * Comprehensive styling system for grid components
 * using React Native + Unistyles for native performance.
 */
export const gridNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base grid container styles
   */
  gridContainer: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    flexWrap: 'wrap' as any,
    alignItems: 'stretch',
    justifyContent: 'flex-start' as any,
  },

  /**
   * Grid container with gap styles
   */
  gridContainerWithGap: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    flexWrap: 'wrap' as any,
    alignItems: 'stretch',
    justifyContent: 'flex-start' as any,
  },

  /**
   * Grid item styles
   */
  gridItem: {
    display: 'flex' as any,
    alignItems: 'stretch',
    justifyContent: 'flex-start' as any,
  },

  /**
   * Grid item with gap styles
   */
  gridItemWithGap: {
    display: 'flex' as any,
    alignItems: 'stretch',
    justifyContent: 'flex-start' as any,
  },

  /**
   * Horizontal direction styles
   */
  gridDirectionRow: {
    flexDirection: 'row' as any,
  },

  /**
   * Vertical direction styles
   */
  gridDirectionColumn: {
    flexDirection: 'column' as any,
  },

  /**
   * Row reverse direction styles
   */
  gridDirectionRowReverse: {
    flexDirection: 'row-reverse' as any,
  },

  /**
   * Column reverse direction styles
   */
  gridDirectionColumnReverse: {
    flexDirection: 'column-reverse' as any,
  },

  /**
   * Wrap enabled styles
   */
  gridWrap: {
    flexWrap: 'wrap' as any,
  },

  /**
   * Wrap reverse styles
   */
  gridWrapReverse: {
    flexWrap: 'wrap-reverse' as any,
  },

  /**
   * No wrap styles
   */
  gridNoWrap: {
    flexWrap: 'nowrap' as any,
  },

  /**
   * Align start styles
   */
  gridAlignStart: {
    alignItems: 'flex-start' as any,
  },

  /**
   * Align center styles
   */
  gridAlignCenter: {
    alignItems: 'center' as any,
  },

  /**
   * Align end styles
   */
  gridAlignEnd: {
    alignItems: 'flex-end' as any,
  },

  /**
   * Align stretch styles
   */
  gridAlignStretch: {
    alignItems: 'stretch' as any,
  },

  /**
   * Justify start styles
   */
  gridJustifyStart: {
    justifyContent: 'flex-start' as any,
  },

  /**
   * Justify center styles
   */
  gridJustifyCenter: {
    justifyContent: 'center' as any,
  },

  /**
   * Justify end styles
   */
  gridJustifyEnd: {
    justifyContent: 'flex-end' as any,
  },

  /**
   * Justify space between styles
   */
  gridJustifySpaceBetween: {
    justifyContent: 'space-between' as any,
  },

  /**
   * Justify space around styles
   */
  gridJustifySpaceAround: {
    justifyContent: 'space-around' as any,
  },

  /**
   * Justify space evenly styles
   */
  gridJustifySpaceEvenly: {
    justifyContent: 'space-evenly' as any,
  },

  /**
   * Gap none styles
   */
  gridGapNone: {
    gap: 0,
  },

  /**
   * Gap xs styles
   */
  gridGapXs: {
    gap: theme.spacing.xs,
  },

  /**
   * Gap sm styles
   */
  gridGapSm: {
    gap: theme.spacing.sm,
  },

  /**
   * Gap md styles
   */
  gridGapMd: {
    gap: theme.spacing.md,
  },

  /**
   * Gap lg styles
   */
  gridGapLg: {
    gap: theme.spacing.lg,
  },

  /**
   * Gap xl styles
   */
  gridGapXl: {
    gap: theme.spacing.xl,
  },

  /**
   * Gap xxl styles
   */
  gridGapXxl: {
    gap: theme.spacing.xxl,
  },

  /**
   * Interactive grid styles
   */
  gridInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hover state styles
   */
  gridHovered: {
    opacity: 0.9,
  },

  /**
   * Focused state styles
   */
  gridFocused: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
  },

  /**
   * Error state styles
   */
  gridError: {
    borderColor: theme.colors.error,
    borderWidth: 1,
  },

  /**
   * Disabled state styles
   */
  gridDisabled: {
    opacity: 0.5,
  },

  /**
   * Responsive grid styles
   */
  gridResponsive: {
    maxWidth: '100%',
  },

  /**
   * Full width styles
   */
  gridFullWidth: {
    width: '100%',
  },

  /**
   * Grid item min height styles
   */
  gridItemMinHeight: {
    minHeight: 'auto',
  },

  /**
   * Grid max width styles
   */
  gridMaxWidth: {
    maxWidth: '100%',
  },
});

/**
 * Dynamic style generators for responsive grid styling
 */

/**
 * Get direction styles
 */
export const getGridDirectionStyles = (direction: 'row' | 'column' | 'row-reverse' | 'column-reverse' = 'row') => {
  switch (direction) {
    case 'row':
      return {
        flexDirection: 'row' as any,
      };
    case 'column':
      return {
        flexDirection: 'column' as any,
      };
    case 'row-reverse':
      return {
        flexDirection: 'row-reverse' as any,
      };
    case 'column-reverse':
      return {
        flexDirection: 'column-reverse' as any,
      };
    default:
      return {};
  }
};

/**
 * Get wrap styles
 */
export const getGridWrapStyles = (wrap: 'nowrap' | 'wrap' | 'wrap-reverse' = 'wrap') => {
  switch (wrap) {
    case 'nowrap':
      return {
        flexWrap: 'nowrap' as any,
      };
    case 'wrap':
      return {
        flexWrap: 'wrap' as any,
      };
    case 'wrap-reverse':
      return {
        flexWrap: 'wrap-reverse' as any,
      };
    default:
      return {};
  }
};

/**
 * Get align styles
 */
export const getGridAlignStyles = (align: 'start' | 'center' | 'end' | 'stretch' = 'stretch') => {
  switch (align) {
    case 'start':
      return {
        alignItems: 'flex-start' as any,
      };
    case 'center':
      return {
        alignItems: 'center' as any,
      };
    case 'end':
      return {
        alignItems: 'flex-end' as any,
      };
    case 'stretch':
      return {
        alignItems: 'stretch' as any,
      };
    default:
      return {};
  }
};

/**
 * Get justify styles
 */
export const getGridJustifyStyles = (justify: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly' = 'start') => {
  switch (justify) {
    case 'start':
      return {
        justifyContent: 'flex-start' as any,
      };
    case 'center':
      return {
        justifyContent: 'center' as any,
      };
    case 'end':
      return {
        justifyContent: 'flex-end' as any,
      };
    case 'space-between':
      return {
        justifyContent: 'space-between' as any,
      };
    case 'space-around':
      return {
        justifyContent: 'space-around' as any,
      };
    case 'space-evenly':
      return {
        justifyContent: 'space-evenly' as any,
      };
    default:
      return {};
  }
};

/**
 * Get gap styles
 */
export const getGridGapStyles = (theme: ThemeTokens, gap: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' = 'md') => {
  switch (gap) {
    case 'none':
      return {
        gap: 0,
      };
    case 'xs':
      return {
        gap: theme.spacing.xs,
      };
    case 'sm':
      return {
        gap: theme.spacing.sm,
      };
    case 'md':
      return {
        gap: theme.spacing.md,
      };
    case 'lg':
      return {
        gap: theme.spacing.lg,
      };
    case 'xl':
      return {
        gap: theme.spacing.xl,
      };
    case 'xxl':
      return {
        gap: theme.spacing.xxl,
      };
    default:
      return {};
  }
};

/**
 * Get responsive columns styles
 */
export const getResponsiveColumnsStyles = (columns: number = 12, screenWidth: number = 375) => {
  // Calculate responsive columns based on screen width
  let responsiveColumns = columns;

  if (screenWidth < 480) { // xs
    responsiveColumns = Math.min(columns, 2);
  } else if (screenWidth < 768) { // sm
    responsiveColumns = Math.min(columns, 4);
  } else if (screenWidth < 1024) { // md
    responsiveColumns = Math.min(columns, 8);
  } else if (screenWidth < 1280) { // lg
    responsiveColumns = Math.min(columns, 10);
  }

  return {
    flexDirection: 'row' as any,
    flexWrap: 'wrap' as any,
    // Calculate item width based on responsive columns
    // This is a simplified approach - in practice you'd use more sophisticated logic
  };
};

/**
 * Get container styles
 */
export const getGridContainerStyles = (
  columns: number = 12,
  gap: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' = 'md',
  align: 'start' | 'center' | 'end' | 'stretch' = 'stretch',
  justify: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly' = 'start',
  direction: 'row' | 'column' | 'row-reverse' | 'column-reverse' = 'row',
  wrap: 'nowrap' | 'wrap' | 'wrap-reverse' = 'wrap',
  minItemHeight?: string,
  maxWidth?: string,
  fullWidth: boolean = false
) => {
  const directionStyles = getGridDirectionStyles(direction);
  const wrapStyles = getGridWrapStyles(wrap);
  const alignStyles = getGridAlignStyles(align);
  const justifyStyles = getGridJustifyStyles(justify);
  const gapStyles = getGridGapStyles(gap);

  const styles: any = {
    display: 'flex' as any,
    ...directionStyles,
    ...wrapStyles,
    ...alignStyles,
    ...justifyStyles,
    ...gapStyles,
  };

  // Min item height
  if (minItemHeight) {
    styles.minHeight = minItemHeight;
  }

  // Max width
  if (maxWidth) {
    styles.maxWidth = maxWidth;
  }

  // Full width
  if (fullWidth) {
    styles.width = '100%';
  }

  return styles;
};

/**
 * Get grid item styles
 */
export const getGridItemStyles = (
  theme: ThemeTokens,
  columns: number = 12,
  itemIndex: number = 0,
  gap: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' = 'md'
) => {
  const gapValue = gap === 'none' ? 0 : theme.spacing[gap as keyof typeof theme.spacing] || theme.spacing.md;

  // Calculate item width based on columns (simplified flexbox approach)
  const itemWidth = `calc(${100 / columns}% - ${gapValue}px)`;

  return {
    display: 'flex' as any,
    alignItems: 'stretch',
    justifyContent: 'flex-start' as any,
    width: itemWidth,
    // Add margin for gap (except first item)
    marginLeft: itemIndex > 0 ? gapValue : 0,
    marginBottom: gapValue,
  };
};

/**
 * Get state styles
 */
export const getGridStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.9;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = theme.colors.primary;
    styles.borderRadius = theme.radius.sm;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 1;
  }

  return styles;
};

/**
 * Get responsive grid styles
 */
export const getResponsiveGridStyles = (theme: ThemeTokens, screenWidth: number, responsive: any = null) => {
  if (!responsive) return {};

  // Get responsive configuration
  const responsiveConfig = typeof responsive === 'object' ? responsive : {};

  // Determine current breakpoint
  let currentBreakpoint = 'md';
  if (screenWidth < 480) currentBreakpoint = 'xs';
  else if (screenWidth < 768) currentBreakpoint = 'sm';
  else if (screenWidth < 1024) currentBreakpoint = 'md';
  else if (screenWidth < 1280) currentBreakpoint = 'lg';
  else currentBreakpoint = 'xl';

  // Get columns for current breakpoint
  const breakpointColumns = responsiveConfig[currentBreakpoint as keyof typeof responsiveConfig] || 12;

  return {
    // Use responsive columns
    flexDirection: 'row' as any,
    flexWrap: 'wrap' as any,
    // Calculate item width based on responsive columns
  };
};

/**
 * Get breakpoint from screen width
 */
export const getGridBreakpoint = (width: number): 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' => {
  if (width <= 480) return 'xs';
  if (width <= 768) return 'sm';
  if (width <= 1024) return 'md';
  if (width <= 1280) return 'lg';
  if (width <= 1536) return 'xl';
  return 'xxl';
};

/**
 * Get grid item width calculation
 */
export const getGridItemWidth = (columns: number, gap: number = 0): string => {
  const gapTotal = gap * (columns - 1);
  const availableWidth = `100% - ${gapTotal}px`;
  return `calc(${availableWidth} / ${columns})`;
};
