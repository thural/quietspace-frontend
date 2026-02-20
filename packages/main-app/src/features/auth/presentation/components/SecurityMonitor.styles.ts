/**
 * Security Monitor Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates security analytics dashboard styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for dashboard styling
 */
export const createSecurityAnalyticsDashboardStyles = (theme: ThemeTokens): string => css`
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  background: linear-gradient(135deg, ${theme.colors.background.primary} 0%, ${theme.colors.background.secondary} 100%);
  min-height: 100vh;
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.lg};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates loading state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading state styling
 */
export const createLoadingStateStyles = (): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
`;

/**
 * Creates loading spinner styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading spinner styling
 */
export const createLoadingSpinnerStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border: 4px solid ${theme.colors.background.secondary};
  border-top: 4px solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: ${theme.spacing.md};
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Creates error state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error state styling
 */
export const createErrorStateStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
`;

/**
 * Creates error message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error message styling
 */
export const createErrorMessageStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  padding: ${theme.spacing.md};
  background: ${theme.colors.semantic.error.background};
  border: ${theme.border.sm} solid ${theme.colors.semantic.error.border};
  border-radius: ${theme.radius.md};
  color: ${theme.colors.semantic.error.text};
`;

/**
 * Creates retry button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for retry button styling
 */
export const createRetryButtonStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  background: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.brand[600]};
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

/**
 * Creates dashboard header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for dashboard header styling
 */
export const createDashboardHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xl};
  padding: ${theme.spacing.md};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }
`;

/**
 * Creates header left section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header left styling
 */
export const createHeaderLeftStyles = (theme: ThemeTokens): string => css`
  h2 {
    margin: 0 0 ${theme.spacing.xs} 0;
    color: ${theme.colors.text.primary};
    font-size: ${theme.typography.fontSize.xl};
    font-weight: 600;
  }
  
  p {
    margin: 0;
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.base};
  }
`;

/**
 * Creates header controls styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header controls styling
 */
export const createHeaderControlsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates timeframe selector styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for timeframe selector styling
 */
export const createTimeframeSelectorStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
  background: ${theme.colors.background.secondary};
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
`;

/**
 * Creates timeframe button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether the button is active
 * @returns {string} CSS string for timeframe button styling
 */
export const createTimeframeButtonStyles = (theme: ThemeTokens, active: boolean = false): string => css`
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
  
  ${active && `
    box-shadow: 0 2px 8px rgba(52, 152, 219, 0.3);
  `}
`;

/**
 * Creates auto refresh toggle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for auto refresh toggle styling
 */
export const createAutoRefreshToggleStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  cursor: pointer;
  font-weight: 500;
  color: ${theme.colors.text.primary};
  
  input[type="checkbox"] {
    width: 18px;
    height: 18px;
    cursor: pointer;
  }
`;

/**
 * Creates details toggle button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for details toggle styling
 */
export const createDetailsToggleStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  background: ${theme.colors.text.secondary};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  font-weight: 500;
  
  &:hover {
    background: ${theme.colors.text.primary};
    transform: translateY(-2px);
  }
`;

/**
 * Creates security metrics grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metrics grid styling
 */
export const createSecurityMetricsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.xl};
`;

/**
 * Creates metric card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Variant type for different metric types
 * @returns {string} CSS string for metric card styling
 */
export const createMetricCardStyles = (theme: ThemeTokens, variant?: string): string => css`
  background: ${theme.colors.background.primary};
  padding: ${theme.spacing.lg};
  border-radius: ${theme.radius.lg};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  border-left: 4px solid transparent;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
  
  ${variant === 'threat-level' && `
    border-left-color: ${theme.colors.semantic.danger.border};
  `}
  
  ${variant === 'health-score' && `
    border-left-color: ${theme.colors.semantic.success.border};
  `}
  
  ${variant === 'blocked-ips' && `
    border-left-color: ${theme.colors.semantic.warning.border};
  `}
  
  ${variant === 'failed-attempts' && `
    border-left-color: ${theme.colors.semantic.danger.border};
  `}
  
  ${variant === 'security-events' && `
    border-left-color: ${theme.colors.semantic.info.border};
  `}
  
  ${variant === 'rate-limits' && `
    border-left-color: ${theme.colors.brand[600]};
  `}
`;

/**
 * Creates metric header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric header styling
 */
export const createMetricHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.sm};
  
  h3 {
    margin: 0;
    color: ${theme.colors.text.primary};
    font-size: ${theme.typography.fontSize.base};
    font-weight: 600;
  }
`;

/**
 * Creates metric icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric icon styling
 */
export const createMetricIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  opacity: 0.7;
`;

/**
 * Creates metric value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric value styling
 */
export const createMetricValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: 700;
  margin-bottom: ${theme.spacing.xs};
  line-height: 1;
`;

/**
 * Creates metric description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric description styling
 */
export const createMetricDescriptionStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 500;
`;

// Legacy export for backward compatibility
/** @deprecated Use createSecurityAnalyticsDashboardStyles instead */
export const SecurityAnalyticsDashboard = 'legacy-security-analytics-dashboard';

/** @deprecated Use createLoadingStateStyles instead */
export const LoadingState = 'legacy-loading-state';

/** @deprecated Use createLoadingSpinnerStyles instead */
export const LoadingSpinner = 'legacy-loading-spinner';

/** @deprecated Use createErrorStateStyles instead */
export const ErrorState = 'legacy-error-state';

/** @deprecated Use createErrorMessageStyles instead */
export const ErrorMessage = 'legacy-error-message';

/** @deprecated Use createRetryButtonStyles instead */
export const RetryButton = 'legacy-retry-button';

/** @deprecated Use createDashboardHeaderStyles instead */
export const DashboardHeader = 'legacy-dashboard-header';

/** @deprecated Use createHeaderLeftStyles instead */
export const HeaderLeft = 'legacy-header-left';

/** @deprecated Use createHeaderControlsStyles instead */
export const HeaderControls = 'legacy-header-controls';

/** @deprecated Use createTimeframeSelectorStyles instead */
export const TimeframeSelector = 'legacy-timeframe-selector';

/** @deprecated Use createTimeframeButtonStyles instead */
export const TimeframeButton = 'legacy-timeframe-button';

/** @deprecated Use createAutoRefreshToggleStyles instead */
export const AutoRefreshToggle = 'legacy-auto-refresh-toggle';

/** @deprecated Use createDetailsToggleStyles instead */
export const DetailsToggle = 'legacy-details-toggle';

/** @deprecated Use createSecurityMetricsGridStyles instead */
export const SecurityMetricsGrid = 'legacy-security-metrics-grid';

/** @deprecated Use createMetricCardStyles instead */
export const MetricCard = 'legacy-metric-card';

/** @deprecated Use createMetricHeaderStyles instead */
export const MetricHeader = 'legacy-metric-header';

/** @deprecated Use createMetricIconStyles instead */
export const MetricIcon = 'legacy-metric-icon';

/** @deprecated Use createMetricValueStyles instead */
export const MetricValue = 'legacy-metric-value';

/** @deprecated Use createMetricDescriptionStyles instead */
export const MetricDescription = 'legacy-metric-description';

// Modern export for backward compatibility during migration
export const SecurityMonitorStyles = {
  securityAnalyticsDashboard: 'legacy-security-analytics-dashboard',
  loading: 'legacy-loading-state',
  loadingSpinner: 'legacy-loading-spinner',
  error: 'legacy-error-state',
  errorMessage: 'legacy-error-message',
  retryBtn: 'legacy-retry-button',
  dashboardHeader: 'legacy-dashboard-header',
  headerLeft: 'legacy-header-left',
  headerControls: 'legacy-header-controls',
  timeframeSelector: 'legacy-timeframe-selector',
  timeframeBtn: 'legacy-timeframe-button',
  autoRefreshToggle: 'legacy-auto-refresh-toggle',
  detailsToggle: 'legacy-details-toggle',
  securityMetricsGrid: 'legacy-security-metrics-grid',
  metricCard: 'legacy-metric-card',
  metricHeader: 'legacy-metric-header',
  metricIcon: 'legacy-metric-icon',
  metricValue: 'legacy-metric-value',
  metricDescription: 'legacy-metric-description',
};

export default SecurityMonitorStyles;
