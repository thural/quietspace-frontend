/**
 * AnalyticsDashboard Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for AnalyticsDashboard component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates container styles for analytics dashboard
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
  overflow: hidden;
  max-width: 1200px;
  margin: 0 auto;
`;

/**
 * Creates loading state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading styling
 */
export const createLoadingStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xl};
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.lg};
`;

/**
 * Creates spinner animation styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for spinner styling
 */
export const createSpinnerStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border: ${theme.border.md} solid ${theme.colors.border.light};
  border-top: ${theme.border.md} solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
`;

/**
 * Creates error state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createErrorStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.semantic.error.background};
  border: ${theme.border.sm} solid ${theme.colors.semantic.error.border};
  border-radius: ${theme.radius.sm};
  margin: ${theme.spacing.md};
  color: ${theme.colors.semantic.error.text};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * Creates retry button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for retry button styling
 */
export const createRetryButtonStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.semantic.error.border};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.xs};
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.semantic.error.hover};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(1px);
  }
`;

/**
 * Creates header section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates header left section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header left styling
 */
export const createHeaderLeftStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates subtitle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for subtitle styling
 */
export const createSubtitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates header right section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header right styling
 */
export const createHeaderRightStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
`;

/**
 * Creates switch control styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for switch styling
 */
export const createSwitchStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    color: ${theme.colors.text.primary};
  }
`;

/**
 * Creates timeframe selector styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for timeframe selector styling
 */
export const createTimeframeSelectorStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates timeframe buttons container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for timeframe buttons styling
 */
export const createTimeframeButtonsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates timeframe button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for timeframe button styling
 */
export const createTimeframeButtonStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    border-color: ${theme.colors.brand[500]};
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates active timeframe button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for active timeframe button styling
 */
export const createTimeframeButtonActiveStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border-color: ${theme.colors.brand[500]};

  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
`;

/**
 * Creates metrics grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metrics grid styling
 */
export const createMetricsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${theme.spacing.lg};
  padding: ${theme.spacing.lg};
`;

/**
 * Creates metric card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric card styling
 */
export const createMetricCardStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.lg};
  transition: box-shadow ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-2px);
  }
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
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates metric title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric title styling
 */
export const createMetricTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates metric icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric icon styling
 */
export const createMetricIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xl};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates metric value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric value styling
 */
export const createMetricValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['3xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates metric change styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric change styling
 */
export const createMetricChangeStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.semantic.success.text};
  font-weight: ${theme.typography.fontWeight.medium};
`;

/**
 * Creates charts section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for charts section styling
 */
export const createChartsSectionStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: ${theme.spacing.lg};
  padding: 0 ${theme.spacing.lg} ${theme.spacing.lg};
`;

/**
 * Creates chart container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart container styling
 */
export const createChartContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.lg};
`;

/**
 * Creates chart title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart title styling
 */
export const createChartTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.md} 0;
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates chart placeholder styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart placeholder styling
 */
export const createChartPlaceholderStyles = (theme: ThemeTokens): string => css`
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.xs};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  border: ${theme.border.sm} dashed ${theme.colors.border.light};
`;

/**
 * Creates insights section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insights section styling
 */
export const createInsightsSectionStyles = (theme: ThemeTokens): string => css`
  padding: 0 ${theme.spacing.lg} ${theme.spacing.lg};
`;

/**
 * Creates section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section title styling
 */
export const createSectionTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.lg} 0;
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates insights grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insights grid styling
 */
export const createInsightsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: ${theme.spacing.md};
`;

/**
 * Creates insight card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight card styling
 */
export const createInsightCardStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.md};
  transition: box-shadow ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates insight header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight header styling
 */
export const createInsightHeaderStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates insight title row styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight title row styling
 */
export const createInsightTitleRowStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates insight title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight title styling
 */
export const createInsightTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates insight impact styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight impact styling
 */
export const createInsightImpactStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  text-transform: uppercase;
  color: ${theme.colors.text.tertiary};
`;

/**
 * Creates insight meta styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight meta styling
 */
export const createInsightMetaStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates insight description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight description styling
 */
export const createInsightDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  line-height: 1.4;
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates insight recommendations styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight recommendations styling
 */
export const createInsightRecommendationsStyles = (theme: ThemeTokens): string => css`
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  padding-top: ${theme.spacing.xs};
`;

/**
 * Creates recommendations title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for recommendations title styling
 */
export const createRecommendationsTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates recommendations list styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for recommendations list styling
 */
export const createRecommendationsListStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  padding-left: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
  line-height: 1.4;
`;

/**
 * Creates performance section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for performance section styling
 */
export const createPerformanceSectionStyles = (theme: ThemeTokens): string => css`
  padding: 0 ${theme.spacing.lg} ${theme.spacing.lg};
`;

/**
 * Creates performance grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for performance grid styling
 */
export const createPerformanceGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.md};
`;

/**
 * Creates performance card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for performance card styling
 */
export const createPerformanceCardStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.md};
  text-align: center;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.primary};
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates performance title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for performance title styling
 */
export const createPerformanceTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates performance value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for performance value styling
 */
export const createPerformanceValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

// Legacy export for backward compatibility
/** @deprecated Use createContainerStyles instead */
export const styles = {
  container: 'legacy-container-style',
  loading: 'legacy-loading-style',
  spinner: 'legacy-spinner-style',
  error: 'legacy-error-style',
  retryButton: 'legacy-retry-button-style',
  header: 'legacy-header-style',
  headerLeft: 'legacy-header-left-style',
  title: 'legacy-title-style',
  subtitle: 'legacy-subtitle-style',
  headerRight: 'legacy-header-right-style',
  switch: 'legacy-switch-style',
  timeframeSelector: 'legacy-timeframe-selector-style',
  timeframeButtons: 'legacy-timeframe-buttons-style',
  timeframeButton: 'legacy-timeframe-button-style',
  timeframeButtonActive: 'legacy-timeframe-button-active-style',
  metricsGrid: 'legacy-metrics-grid-style',
  metricCard: 'legacy-metric-card-style',
  metricHeader: 'legacy-metric-header-style',
  metricTitle: 'legacy-metric-title-style',
  metricIcon: 'legacy-metric-icon-style',
  metricValue: 'legacy-metric-value-style',
  metricChange: 'legacy-metric-change-style',
  chartsSection: 'legacy-charts-section-style',
  chartContainer: 'legacy-chart-container-style',
  chartTitle: 'legacy-chart-title-style',
  chartPlaceholder: 'legacy-chart-placeholder-style',
  insightsSection: 'legacy-insights-section-style',
  sectionTitle: 'legacy-section-title-style',
  insightsGrid: 'legacy-insights-grid-style',
  insightCard: 'legacy-insight-card-style',
  insightHeader: 'legacy-insight-header-style',
  insightTitleRow: 'legacy-insight-title-row-style',
  insightTitle: 'legacy-insight-title-style',
  insightImpact: 'legacy-insight-impact-style',
  insightMeta: 'legacy-insight-meta-style',
  insightDescription: 'legacy-insight-description-style',
  insightRecommendations: 'legacy-insight-recommendations-style',
  recommendationsTitle: 'legacy-recommendations-title-style',
  recommendationsList: 'legacy-recommendations-list-style',
  performanceSection: 'legacy-performance-section-style',
  performanceGrid: 'legacy-performance-grid-style',
  performanceCard: 'legacy-performance-card-style',
  performanceTitle: 'legacy-performance-title-style',
  performanceValue: 'legacy-performance-value-style'
};
