/**
 * Performance Monitor Component Styles - Enterprise Emotion CSS
 * 
 * Converted from CSS-in-JS to @emotion/css with theme integration
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates shadow utility with theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} size - Shadow size (sm, md, lg)
 * @returns {string} Shadow value
 */
const getShadow = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg'): string => {
  const shadows = {
    sm: theme.shadows.sm,
    md: theme.shadows.md,
    lg: theme.shadows.lg
  };
  return shadows[size] || theme.shadows.md;
};

/**
 * Creates brand color utility with opacity
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} opacity - Opacity value (0-1)
 * @returns {string} RGBA color value
 */
const getBrandColorWithOpacity = (theme: ThemeTokens, opacity: number): string => {
  // Convert hex to rgba for opacity
  const hex = theme.colors.brand[500].replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

/**
 * Creates performance monitor container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createPerformanceMonitorContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  box-shadow: ${getShadow(theme, 'sm')};
  overflow: hidden;
  max-width: 1400px;
  margin: 0 auto;
`;

/**
 * Creates performance monitor header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createPerformanceMonitorHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * Creates performance monitor header left section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header left styling
 */
export const createPerformanceMonitorHeaderLeftStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates performance monitor title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createPerformanceMonitorTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize['2xl']};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates performance monitor subtitle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for subtitle styling
 */
export const createPerformanceMonitorSubtitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-weight: 500;
`;

/**
 * Creates performance monitor timeframe selector styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for timeframe selector styling
 */
export const createPerformanceMonitorTimeframeSelectorStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
  background: ${theme.colors.background.secondary};
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
`;

/**
 * Creates performance monitor timeframe button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether button is active
 * @returns {string} CSS string for timeframe button styling
 */
export const createPerformanceMonitorTimeframeButtonStyles = (theme: ThemeTokens, active: boolean = false): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  border: none;
  background: ${active ? theme.colors.brand[500] : 'transparent'};
  color: ${active ? theme.colors.text.inverse : theme.colors.text.secondary};
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  font-weight: 500;
  
  &:hover {
    background: ${active ? theme.colors.brand[600] : theme.colors.background.tertiary};
    color: ${active ? theme.colors.text.inverse : theme.colors.text.primary};
  }
  
  ${active && css`
    box-shadow: ${getBrandColorWithOpacity(theme, 0.3)};
  `}
`;

/**
 * Creates performance monitor auto refresh toggle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for auto refresh toggle styling
 */
export const createPerformanceMonitorAutoRefreshToggleStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  cursor: pointer;
  font-weight: 500;
  color: ${theme.colors.text.primary};
`;

/**
 * Creates performance monitor metrics grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metrics grid styling
 */
export const createPerformanceMonitorMetricsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.xl};
`;

/**
 * Creates performance monitor metric card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Variant type for different metric types
 * @returns {string} CSS string for metric card styling
 */
export const createPerformanceMonitorMetricCardStyles = (theme: ThemeTokens, variant?: string): string => css`
  background: ${theme.colors.background.primary};
  padding: ${theme.spacing.lg};
  border-radius: ${theme.radius.lg};
  box-shadow: ${getShadow(theme, 'sm')};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  border-left: 4px solid transparent;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${getShadow(theme, 'md')};
  }
  
  ${variant === 'threat-level' && css`
    border-left-color: ${theme.colors.semantic.error};
  `}
  
  ${variant === 'health-score' && css`
    border-left-color: ${theme.colors.semantic.success};
  `}
  
  ${variant === 'blocked-ips' && css`
    border-left-color: ${theme.colors.semantic.warning};
  `}
  
  ${variant === 'failed-attempts' && css`
    border-left-color: ${theme.colors.semantic.error};
  `}
  
  ${variant === 'security-events' && css`
    border-left-color: ${theme.colors.semantic.info};
  `}
  
  ${variant === 'rate-limits' && css`
    border-left-color: ${theme.colors.brand[600]};
  `}
`;

/**
 * Creates performance monitor metric header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric header styling
 */
export const createPerformanceMonitorMetricHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.sm};
  
  h3 {
    margin: 0;
    color: ${theme.colors.text.primary};
    font-size: ${theme.typography.fontSize['2xl']};
    font-weight: 600;
  }
`;

/**
 * Creates performance monitor metric icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric icon styling
 */
export const createPerformanceMonitorMetricIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  opacity: 0.7;
`;

/**
 * Creates performance monitor metric value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric value styling
 */
export const createPerformanceMonitorMetricValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: 700;
  margin-bottom: ${theme.spacing.xs};
  line-height: 1;
`;

/**
 * Creates performance monitor metric description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric description styling
 */
export const createPerformanceMonitorMetricDescriptionStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 500;
`;
