/**
 * CrossFeatureAnalytics Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for CrossFeatureAnalytics component following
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
 * Creates container styles for cross-feature analytics
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
  overflow: hidden;
  max-width: 1400px;
  margin: 0 auto;
`;

/**
 * Creates header section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.xs} 0;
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
 * Creates real-time section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for real-time section styling
 */
export const createRealTimeSectionStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates stats grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stats grid styling
 */
export const createStatsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${theme.spacing.lg};
`;

/**
 * Creates stat card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat card styling
 */
export const createStatCardStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.lg};
  transition: box-shadow ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates stat header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat header styling
 */
export const createStatHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates stat title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat title styling
 */
export const createStatTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates stat icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat icon styling
 */
export const createStatIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xl};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates stat value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat value styling
 */
export const createStatValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates stat change styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat change styling
 */
export const createStatChangeStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.semantic.success.text};
  font-weight: ${theme.typography.fontWeight.medium};
`;

/**
 * Creates integration section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for integration section styling
 */
export const createIntegrationSectionStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates matrix grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for matrix grid styling
 */
export const createMatrixGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: ${theme.spacing.md};
`;

/**
 * Creates matrix card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for matrix card styling
 */
export const createMatrixCardStyles = (theme: ThemeTokens): string => css`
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
 * Creates matrix header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for matrix header styling
 */
export const createMatrixHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.xs};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates matrix icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for matrix icon styling
 */
export const createMatrixIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates matrix title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for matrix title styling
 */
export const createMatrixTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates matrix value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for matrix value styling
 */
export const createMatrixValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.brand[500]};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates matrix description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for matrix description styling
 */
export const createMatrixDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates metrics section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metrics section styling
 */
export const createMetricsSectionStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates metrics grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metrics grid styling
 */
export const createMetricsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.md};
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
  padding: ${theme.spacing.md};
  text-align: center;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates metric title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric title styling
 */
export const createMetricTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates metric value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric value styling
 */
export const createMetricValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates metric description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for metric description styling
 */
export const createMetricDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates health section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for health section styling
 */
export const createHealthSectionStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates health grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for health grid styling
 */
export const createHealthGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${theme.spacing.lg};
`;

/**
 * Creates health card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for health card styling
 */
export const createHealthCardStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.md} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.md};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates health header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for health header styling
 */
export const createHealthHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates health title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for health title styling
 */
export const createHealthTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates health status styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for health status styling
 */
export const createHealthStatusStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.radius.xs};
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates health metrics styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for health metrics styling
 */
export const createHealthMetricsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates insights section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insights section styling
 */
export const createInsightsSectionStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
`;

/**
 * Creates insights list styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insights list styling
 */
export const createInsightsListStyles = (theme: ThemeTokens): string => css`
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
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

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
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.radius.xs};
  background-color: ${theme.colors.background.secondary};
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
 * Creates insight recommendation styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for insight recommendation styling
 */
export const createInsightRecommendationStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.brand[500]};
  font-style: italic;
  padding: ${theme.spacing.sm};
  background-color: ${theme.colors.semantic.info.background};
  border-radius: ${theme.radius.xs};
  border-left: ${theme.border.md} solid ${theme.colors.brand[500]};
`;

// Legacy export for backward compatibility
/** @deprecated Use createContainerStyles instead */
export const styles = {
  container: 'legacy-container-style',
  header: 'legacy-header-style',
  title: 'legacy-title-style',
  subtitle: 'legacy-subtitle-style',
  sectionTitle: 'legacy-section-title-style',
  realTimeSection: 'legacy-real-time-section-style',
  statsGrid: 'legacy-stats-grid-style',
  statCard: 'legacy-stat-card-style',
  statHeader: 'legacy-stat-header-style',
  statTitle: 'legacy-stat-title-style',
  statIcon: 'legacy-stat-icon-style',
  statValue: 'legacy-stat-value-style',
  statChange: 'legacy-stat-change-style',
  integrationSection: 'legacy-integration-section-style',
  matrixGrid: 'legacy-matrix-grid-style',
  matrixCard: 'legacy-matrix-card-style',
  matrixHeader: 'legacy-matrix-header-style',
  matrixIcon: 'legacy-matrix-icon-style',
  matrixTitle: 'legacy-matrix-title-style',
  matrixValue: 'legacy-matrix-value-style',
  matrixDescription: 'legacy-matrix-description-style',
  metricsSection: 'legacy-metrics-section-style',
  metricsGrid: 'legacy-metrics-grid-style',
  metricCard: 'legacy-metric-card-style',
  metricTitle: 'legacy-metric-title-style',
  metricValue: 'legacy-metric-value-style',
  metricDescription: 'legacy-metric-description-style',
  healthSection: 'legacy-health-section-style',
  healthGrid: 'legacy-health-grid-style',
  healthCard: 'legacy-health-card-style',
  healthHeader: 'legacy-health-header-style',
  healthTitle: 'legacy-health-title-style',
  healthStatus: 'legacy-health-status-style',
  healthMetrics: 'legacy-health-metrics-style',
  insightsSection: 'legacy-insights-section-style',
  insightsList: 'legacy-insights-list-style',
  insightCard: 'legacy-insight-card-style',
  insightHeader: 'legacy-insight-header-style',
  insightTitle: 'legacy-insight-title-style',
  insightImpact: 'legacy-insight-impact-style',
  insightDescription: 'legacy-insight-description-style',
  insightRecommendation: 'legacy-insight-recommendation-style'
};
