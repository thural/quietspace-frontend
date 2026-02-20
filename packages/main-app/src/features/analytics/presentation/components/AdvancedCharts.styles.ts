/**
 * AdvancedCharts Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for AdvancedCharts component following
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
 * Creates container styles for advanced charts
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
  display: flex;
  justify-content: space-between;
  align-items: center;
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
 * Creates toggle button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for toggle button styling
 */
export const createToggleButtonStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  background-color: ${theme.colors.text.secondary};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.text.tertiary};
  }
`;

/**
 * Creates active toggle button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for active toggle button styling
 */
export const createToggleButtonActiveStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.semantic.danger.border};

  &:hover {
    background-color: ${theme.colors.semantic.danger.hover};
  }
`;

/**
 * Creates controls section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for controls styling
 */
export const createControlsStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  gap: ${theme.spacing.lg};
  flex-wrap: wrap;
`;

/**
 * Creates control group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for control group styling
 */
export const createControlGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for label styling
 */
export const createLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates button group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button group styling
 */
export const createButtonGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates chart button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart button styling
 */
export const createChartButtonStyles = (theme: ThemeTokens): string => css`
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
 * Creates active chart button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for active chart button styling
 */
export const createChartButtonActiveStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border-color: ${theme.colors.brand[500]};

  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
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
 * Creates chart area styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart area styling
 */
export const createChartAreaStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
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
  overflow: hidden;
`;

/**
 * Creates chart header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart header styling
 */
export const createChartHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * Creates chart title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart title styling
 */
export const createChartTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates chart actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart actions styling
 */
export const createChartActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates action button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for action button styling
 */
export const createActionButtonStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.xs};
  font-size: ${theme.typography.fontSize.xs};
  cursor: pointer;
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.tertiary};
  }
`;

/**
 * Creates chart placeholder styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart placeholder styling
 */
export const createChartPlaceholderStyles = (theme: ThemeTokens): string => css`
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.background.secondary};
  padding: ${theme.spacing.md};
`;

/**
 * Creates mock chart styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for mock chart styling
 */
export const createMockChartStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  height: 100%;
`;

/**
 * Creates chart legend styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart legend styling
 */
export const createChartLegendStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.lg};
  text-align: center;
`;

/**
 * Creates line chart styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for line chart styling
 */
export const createLineChartStyles = (theme: ThemeTokens): string => css`
  width: 100%;
`;

/**
 * Creates data points styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for data points styling
 */
export const createDataPointsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
  justify-content: space-between;
  align-items: flex-end;
  height: 200px;
`;

/**
 * Creates data point styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for data point styling
 */
export const createDataPointStyles = (theme: ThemeTokens): string => css`
  width: 20px;
  height: 20px;
  background-color: ${theme.colors.brand[500]};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.text.inverse};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.bold};
`;

/**
 * Creates bar chart styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for bar chart styling
 */
export const createBarChartStyles = (theme: ThemeTokens): string => css`
  width: 100%;
`;

/**
 * Creates bar container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for bar container styling
 */
export const createBarContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.md};
  justify-content: space-around;
  align-items: flex-end;
  height: 200px;
`;

/**
 * Creates bar item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for bar item styling
 */
export const createBarItemStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates bar label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for bar label styling
 */
export const createBarLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
  text-align: center;
`;

/**
 * Creates bar value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for bar value styling
 */
export const createBarValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates pie chart styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for pie chart styling
 */
export const createPieChartStyles = (theme: ThemeTokens): string => css`
  width: 100%;
`;

/**
 * Creates pie container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for pie container styling
 */
export const createPieContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing.lg};
  height: 200px;
`;

/**
 * Creates pie slice styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for pie slice styling
 */
export const createPieSliceStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates pie segment styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for pie segment styling
 */
export const createPieSegmentStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
`;

/**
 * Creates pie label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for pie label styling
 */
export const createPieLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates statistics section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for statistics section styling
 */
export const createStatisticsStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section title styling
 */
export const createSectionTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.lg} 0;
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates stats grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stats grid styling
 */
export const createStatsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: ${theme.spacing.md};
`;

/**
 * Creates stat card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat card styling
 */
export const createStatCardStyles = (theme: ThemeTokens): string => css`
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
 * Creates stat label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat label styling
 */
export const createStatLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates stat value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat value styling
 */
export const createStatValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

// Legacy export for backward compatibility
/** @deprecated Use createContainerStyles instead */
export const styles = {
  container: 'legacy-container-style',
  header: 'legacy-header-style',
  headerLeft: 'legacy-header-left-style',
  title: 'legacy-title-style',
  subtitle: 'legacy-subtitle-style',
  headerRight: 'legacy-header-right-style',
  toggleButton: 'legacy-toggle-button-style',
  toggleButtonActive: 'legacy-toggle-button-active-style',
  controls: 'legacy-controls-style',
  controlGroup: 'legacy-control-group-style',
  label: 'legacy-label-style',
  buttonGroup: 'legacy-button-group-style',
  chartButton: 'legacy-chart-button-style',
  chartButtonActive: 'legacy-chart-button-active-style',
  timeframeButton: 'legacy-timeframe-button-style',
  timeframeButtonActive: 'legacy-timeframe-button-active-style',
  chartArea: 'legacy-chart-area-style',
  chartContainer: 'legacy-chart-container-style',
  chartHeader: 'legacy-chart-header-style',
  chartTitle: 'legacy-chart-title-style',
  chartActions: 'legacy-chart-actions-style',
  actionButton: 'legacy-action-button-style',
  chartPlaceholder: 'legacy-chart-placeholder-style',
  mockChart: 'legacy-mock-chart-style',
  chartLegend: 'legacy-chart-legend-style',
  lineChart: 'legacy-line-chart-style',
  dataPoints: 'legacy-data-points-style',
  dataPoint: 'legacy-data-point-style',
  barChart: 'legacy-bar-chart-style',
  barContainer: 'legacy-bar-container-style',
  barItem: 'legacy-bar-item-style',
  barLabel: 'legacy-bar-label-style',
  barValue: 'legacy-bar-value-style',
  pieChart: 'legacy-pie-chart-style',
  pieContainer: 'legacy-pie-container-style',
  pieSlice: 'legacy-pie-slice-style',
  pieSegment: 'legacy-pie-segment-style',
  pieLabel: 'legacy-pie-label-style',
  statistics: 'legacy-statistics-style',
  sectionTitle: 'legacy-section-title-style',
  statsGrid: 'legacy-stats-grid-style',
  statCard: 'legacy-stat-card-style',
  statLabel: 'legacy-stat-label-style',
  statValue: 'legacy-stat-value-style'
};
