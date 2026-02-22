/**
 * Predictive Analytics Component Styles - Enterprise Emotion CSS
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
 * Creates predictive analytics container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createPredictiveAnalyticsContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  box-shadow: ${getShadow(theme, 'sm')};
  overflow: hidden;
  max-width: 1400px;
  margin: 0 auto;
`;

/**
 * Creates predictive analytics header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createPredictiveAnalyticsHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates predictive analytics header left section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header left styling
 */
export const createPredictiveAnalyticsHeaderLeftStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates predictive analytics title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createPredictiveAnalyticsTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Creates predictive analytics subtitle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for subtitle styling
 */
export const createPredictiveAnalyticsSubtitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-weight: 500;
`;

/**
 * Creates predictive analytics controls styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for controls styling
 */
export const createPredictiveAnalyticsControlsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.md};
`;

/**
 * Creates predictive analytics button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant (primary, secondary)
 * @returns {string} CSS string for button styling
 */
export const createPredictiveAnalyticsButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' = 'primary'): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background: ${variant === 'primary' ? theme.colors.brand[500] : theme.colors.background.tertiary};
  color: ${variant === 'primary' ? theme.colors.text.inverse : theme.colors.text.secondary};
  border: none;
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 500;
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${variant === 'primary' ? theme.colors.brand[600] : theme.colors.background.tertiary};
  }
`;

/**
 * Creates predictive analytics content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createPredictiveAnalyticsContentStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
`;

/**
 * Creates predictive analytics predictions grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for predictions grid styling
 */
export const createPredictiveAnalyticsPredictionsGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${theme.spacing.md};
`;

/**
 * Creates predictive analytics prediction card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for prediction card styling
 */
export const createPredictiveAnalyticsPredictionCardStyles = (theme: ThemeTokens): string => css`
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${getShadow(theme, 'md')};
  }
`;

/**
 * Creates predictive analytics prediction header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for prediction header styling
 */
export const createPredictiveAnalyticsPredictionHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates predictive analytics prediction title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for prediction title styling
 */
export const createPredictiveAnalyticsPredictionTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Creates predictive analytics prediction confidence styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for prediction confidence styling
 */
export const createPredictiveAnalyticsPredictionConfidenceStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates predictive analytics confidence label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for confidence label styling
 */
export const createPredictiveAnalyticsConfidenceLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates predictive analytics confidence value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} confidence - Confidence percentage (0-100)
 * @returns {string} CSS string for confidence value styling
 */
export const createPredictiveAnalyticsConfidenceValueStyles = (theme: ThemeTokens, confidence: number): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 600;
  padding: 2px 8px;
  border-radius: ${theme.radius.sm};
  background: ${confidence >= 80 ? theme.colors.semantic.success : confidence >= 60 ? theme.colors.semantic.warning : theme.colors.semantic.error};
  color: ${theme.colors.text.inverse};
`;

/**
 * Creates predictive analytics prediction details styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for prediction details styling
 */
export const createPredictiveAnalyticsPredictionDetailsStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates predictive analytics prediction item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for prediction item styling
 */
export const createPredictiveAnalyticsPredictionItemStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.sm} 0;
`;

/**
 * Creates predictive analytics prediction label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for prediction label styling
 */
export const createPredictiveAnalyticsPredictionLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates predictive analytics prediction value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for prediction value styling
 */
export const createPredictiveAnalyticsPredictionValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Creates predictive analytics chart container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart container styling
 */
export const createPredictiveAnalyticsChartContainerStyles = (theme: ThemeTokens): string => css`
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
  margin-top: ${theme.spacing.md};
`;

/**
 * Creates predictive analytics chart styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for chart styling
 */
export const createPredictiveAnalyticsChartStyles = (theme: ThemeTokens): string => css`
  height: 200px;
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.md};
`;

/**
 * Creates predictive analytics loading styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading styling
 */
export const createPredictiveAnalyticsLoadingStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates predictive analytics loading spinner styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading spinner styling
 */
export const createPredictiveAnalyticsLoadingSpinnerStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border: 4px solid ${theme.colors.border.light};
  border-top: 4px solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Creates predictive analytics empty state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state styling
 */
export const createPredictiveAnalyticsEmptyStateStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  padding: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates predictive analytics empty state icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state icon styling
 */
export const createPredictiveAnalyticsEmptyStateIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['3xl']};
  margin-bottom: ${theme.spacing.md};
  opacity: 0.5;
`;

/**
 * Creates predictive analytics empty state title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state title styling
 */
export const createPredictiveAnalyticsEmptyStateTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: 600;
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates predictive analytics empty state description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state description styling
 */
export const createPredictiveAnalyticsEmptyStateDescriptionStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  line-height: 1.5;
`;
