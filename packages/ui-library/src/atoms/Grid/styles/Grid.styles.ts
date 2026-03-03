/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  GridColumnSpan, 
  GridBreakpoint, 
  GridGap, 
  GridAlignment, 
  GridJustification, 
  GridDirection, 
  GridWrap,
  GridResponsiveColumns 
} from '../interfaces/Grid.types';

/**
 * Creates base grid styles with theme integration
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Grid configuration options
 * @returns {string} CSS class name
 */
export const createGridStyles = (
  theme: ThemeTokens,
  options: {
    columns?: GridColumnSpan;
    gap?: GridGap;
    align?: GridAlignment;
    justify?: GridJustification;
    direction?: GridDirection;
    wrap?: GridWrap;
    minItemHeight?: string;
    maxWidth?: string;
    fullWidth?: boolean;
  } = {}
): string => css`
  /* Grid container base styles */
  display: grid;
  width: ${options.fullWidth ? '100%' : 'auto'};
  max-width: ${options.maxWidth || 'none'};
  
  /* Grid template columns */
  grid-template-columns: ${options.columns ? `repeat(${options.columns}, 1fr)` : 'repeat(12, 1fr)'};
  
  /* Grid gap */
  gap: ${getGridGap(theme, options.gap || 'md')};
  
  /* Grid alignment */
  align-items: ${options.align || 'stretch'};
  justify-items: ${options.justify || 'stretch'};
  
  /* Grid direction */
  grid-direction: ${options.direction || 'row'};
  
  /* Grid wrap */
  grid-auto-flow: ${options.wrap === 'nowrap' ? 'row' : options.wrap === 'wrap-reverse' ? 'row dense' : 'row'};
  
  /* Minimum item height */
  ${options.minItemHeight && css`
    min-height: ${options.minItemHeight};
  `}
  
  /* Responsive grid behavior */
  ${theme.breakpoints.xs && css`
    @media (max-width: ${theme.breakpoints.xs}) {
      grid-template-columns: 1fr;
      gap: ${getGridGap(theme, 'sm')};
    }
  `}
  
  ${theme.breakpoints.sm && css`
    @media (max-width: ${theme.breakpoints.sm}) {
      gap: ${getGridGap(theme, 'sm')};
    }
  `}
  
  ${theme.breakpoints.md && css`
    @media (max-width: ${theme.breakpoints.md}) {
      gap: ${getGridGap(theme, 'md')};
    }
  `}
`;

/**
 * Creates responsive grid styles with breakpoint-specific configurations
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {GridColumnSpan} columns - Base column count
 * @param {GridResponsiveColumns} responsive - Responsive configuration
 * @returns {string} CSS class name
 */
export const createResponsiveGridStyles = (
  theme: ThemeTokens,
  columns: GridColumnSpan = 12,
  responsive?: GridResponsiveColumns
): string => css`
  /* Base grid configuration */
  display: grid;
  grid-template-columns: repeat(${columns}, 1fr);
  gap: ${getGridGap(theme, 'md')};
  
  /* Responsive breakpoints */
  ${responsive?.xs && css`
    @media (max-width: ${theme.breakpoints.xs}) {
      grid-template-columns: repeat(${responsive.xs}, 1fr);
    }
  `}
  
  ${responsive?.sm && css`
    @media (max-width: ${theme.breakpoints.sm}) {
      grid-template-columns: repeat(${responsive.sm}, 1fr);
    }
  `}
  
  ${responsive?.md && css`
    @media (max-width: ${theme.breakpoints.md}) {
      grid-template-columns: repeat(${responsive.md}, 1fr);
    }
  `}
  
  ${responsive?.lg && css`
    @media (max-width: ${theme.breakpoints.lg}) {
      grid-template-columns: repeat(${responsive.lg}, 1fr);
    }
  `}
  
  ${responsive?.xl && css`
    @media (max-width: ${theme.breakpoints.xl}) {
      grid-template-columns: repeat(${responsive.xl}, 1fr);
    }
  `}
  
  ${responsive?.xxl && css`
    @media (max-width: ${theme.breakpoints.xxl}) {
      grid-template-columns: repeat(${responsive.xxl}, 1fr);
    }
  `}
`;

/**
 * Creates grid column styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Column configuration options
 * @returns {string} CSS class name
 */
export const createGridColumnStyles = (
  theme: ThemeTokens,
  options: {
    span?: GridColumnSpan;
    offset?: GridColumnSpan;
    order?: number;
  } = {}
): string => css`
  /* Column span */
  grid-column: ${options.span ? `span ${options.span}` : 'span 1'};
  
  /* Column offset */
  ${options.offset && css`
    grid-column-start: ${options.offset + 1};
  `}
  
  /* Column order */
  ${options.order !== undefined && css`
    order: ${options.order};
  `}
  
  /* Responsive column behavior */
  ${theme.breakpoints.xs && css`
    @media (max-width: ${theme.breakpoints.xs}) {
      grid-column: span 12;
    }
  `}
`;

/**
 * Creates responsive grid column styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {GridColumnSpan} span - Base column span
 * @param {GridResponsiveColumns} responsive - Responsive configuration
 * @returns {string} CSS class name
 */
export const createResponsiveColumnStyles = (
  theme: ThemeTokens,
  span: GridColumnSpan = 1,
  responsive?: GridResponsiveColumns
): string => css`
  /* Base column span */
  grid-column: span ${span};
  
  /* Responsive breakpoints */
  ${responsive?.xs && css`
    @media (max-width: ${theme.breakpoints.xs}) {
      grid-column: span ${responsive.xs};
    }
  `}
  
  ${responsive?.sm && css`
    @media (max-width: ${theme.breakpoints.sm}) {
      grid-column: span ${responsive.sm};
    }
  `}
  
  ${responsive?.md && css`
    @media (max-width: ${theme.breakpoints.md}) {
      grid-column: span ${responsive.md};
    }
  `}
  
  ${responsive?.lg && css`
    @media (max-width: ${theme.breakpoints.lg}) {
      grid-column: span ${responsive.lg};
    }
  `}
  
  ${responsive?.xl && css`
    @media (max-width: ${theme.breakpoints.xl}) {
      grid-column: span ${responsive.xl};
    }
  `}
  
  ${responsive?.xxl && css`
    @media (max-width: ${theme.breakpoints.xxl}) {
      grid-column: span ${responsive.xxl};
    }
  `}
`;

/**
 * Creates grid container styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Container configuration options
 * @returns {string} CSS class name
 */
export const createGridContainerStyles = (
  theme: ThemeTokens,
  options: {
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full' | string;
    centered?: boolean;
    padding?: GridGap;
  } = {}
): string => css`
  /* Container base styles */
  width: 100%;
  box-sizing: border-box;
  
  /* Container max width */
  max-width: ${getContainerMaxWidth(theme, options.maxWidth || 'xl')};
  
  /* Container centering */
  ${options.centered !== false && css`
    margin-left: auto;
    margin-right: auto;
  `}
  
  /* Container padding */
  padding-left: ${getGridGap(theme, options.padding || 'md')};
  padding-right: ${getGridGap(theme, options.padding || 'md')};
  
  /* Responsive container padding */
  ${theme.breakpoints.sm && css`
    @media (max-width: ${theme.breakpoints.sm}) {
      padding-left: ${getGridGap(theme, 'sm')};
      padding-right: ${getGridGap(theme, 'sm')};
    }
  `}
`;

/**
 * Utility function to get grid gap size from theme
 * 
 * @param {ThemeTokens} theme - Theme tokens
 * @param {GridGap} gap - Gap size
 * @returns {string} CSS gap value
 */
const getGridGap = (theme: ThemeTokens, gap: GridGap): string => {
  const gapMap: Record<GridGap, string> = {
    none: '0',
    xs: theme.spacing.xs || '4px',
    sm: theme.spacing.sm || '8px',
    md: theme.spacing.md || '16px',
    lg: theme.spacing.lg || '24px',
    xl: theme.spacing.xl || '32px',
    xxl: theme.spacing.xxl || '48px'
  };
  
  return gapMap[gap] || gapMap.md;
};

/**
 * Utility function to get container max width from theme
 * 
 * @param {ThemeTokens} theme - Theme tokens
 * @param {string} maxWidth - Max width size
 * @returns {string} CSS max-width value
 */
const getContainerMaxWidth = (theme: ThemeTokens, maxWidth: string): string => {
  const widthMap: Record<string, string> = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    xxl: '1536px',
    full: '100%'
  };
  
  // Check if it's a predefined size
  if (widthMap[maxWidth]) {
    return widthMap[maxWidth];
  }
  
  // Check if it's a theme value
  if (theme.containers?.[maxWidth]) {
    return theme.containers[maxWidth];
  }
  
  // Return as-is if it's a custom value
  return maxWidth;
};

/**
 * Creates grid utility classes for common patterns
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {Record<string, string>} Utility class map
 */
export const createGridUtilities = (theme: ThemeTokens): Record<string, string> => {
  const utilities: Record<string, string> = {};
  
  // Gap utilities
  (Object.keys(getGridGap(theme, 'md')) as GridGap[]).forEach(gap => {
    utilities[`grid-gap-${gap}`] = css`gap: ${getGridGap(theme, gap)};`;
  });
  
  // Column span utilities
  for (let i = 1; i <= 12; i++) {
    utilities[`grid-col-${i}`] = css`grid-column: span ${i};`;
    utilities[`grid-cols-${i}`] = css`grid-template-columns: repeat(${i}, 1fr);`;
  }
  
  // Alignment utilities
  const alignments: GridAlignment[] = ['start', 'center', 'end', 'stretch'];
  alignments.forEach(align => {
    utilities[`grid-align-${align}`] = css`align-items: ${align};`;
  });
  
  // Justification utilities
  const justifications: GridJustification[] = ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'];
  justifications.forEach(justify => {
    utilities[`grid-justify-${justify}`] = css`justify-items: ${justify};`;
  });
  
  return utilities;
};
