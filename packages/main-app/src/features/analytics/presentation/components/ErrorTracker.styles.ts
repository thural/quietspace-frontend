/**
 * Error Tracker Component Styles - Enterprise Emotion CSS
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
 * Creates error tracker container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createErrorTrackerContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  box-shadow: ${getShadow(theme, 'sm')};
  overflow: hidden;
  max-width: 1400px;
  margin: 0 auto;
`;

/**
 * Creates error tracker header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createErrorTrackerHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * Creates error tracker header left section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header left styling
 */
export const createErrorTrackerHeaderLeftStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates error tracker title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createErrorTrackerTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize['2xl']};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates error tracker subtitle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for subtitle styling
 */
export const createErrorTrackerSubtitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-weight: 500;
`;

/**
 * Creates error tracker controls styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for controls styling
 */
export const createErrorTrackerControlsStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates error tracker control group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for control group styling
 */
export const createErrorTrackerControlGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates error tracker label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for label styling
 */
export const createErrorTrackerLabelStyles = (theme: ThemeTokens): string => css`
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Creates error tracker button group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button group styling
 */
export const createErrorTrackerButtonGroupStyles = (theme: ThemeTokens): string => css`
  gap: ${theme.spacing.xs};
`;

/**
 * Creates error tracker button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant (primary, secondary, danger)
 * @returns {string} CSS string for button styling
 */
export const createErrorTrackerButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' | 'danger' = 'primary'): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  background: ${variant === 'primary' ? theme.colors.brand[500] : variant === 'danger' ? theme.colors.semantic.error : theme.colors.background.tertiary};
  color: ${variant === 'primary' || variant === 'danger' ? theme.colors.text.inverse : theme.colors.text.secondary};
  border: ${variant === 'primary' || variant === 'danger' ? 'none' : `${theme.border.sm} solid ${theme.colors.border.light}`};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 500;
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  ${variant === 'primary' && css`
    border-color: ${theme.colors.brand[500]};
  `}
  
  ${variant === 'danger' && css`
    background: ${theme.colors.semantic.error};
  `}
`;

/**
 * Creates error tracker error list styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error list styling
 */
export const createErrorTrackerErrorListStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
`;

/**
 * Creates error tracker error grid styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error grid styling
 */
export const createErrorTrackerErrorGridStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${theme.spacing.md};
`;

/**
 * Creates error tracker error card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error card styling
 */
export const createErrorTrackerErrorCardStyles = (theme: ThemeTokens): string => css`
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates error tracker error header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error header styling
 */
export const createErrorTrackerErrorHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates error tracker error title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error title styling
 */
export const createErrorTrackerErrorTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Creates error tracker error description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error description styling
 */
export const createErrorTrackerErrorDescriptionStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  line-height: 1.4;
`;

/**
 * Creates error tracker error meta styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error meta styling
 */
export const createErrorTrackerErrorMetaStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  text-align: right;
`;

/**
 * Creates error tracker error timestamp styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error timestamp styling
 */
export const createErrorTrackerErrorTimestampStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.xs};
`;

/**
 * Creates error tracker error details styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error details styling
 */
export const createErrorTrackerErrorDetailsStyles = (theme: ThemeTokens): string => css`
  background: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.md};
  margin-top: ${theme.spacing.sm};
`;

/**
 * Creates error tracker error stack trace styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error stack trace styling
 */
export const createErrorTrackerErrorStackTraceStyles = (theme: ThemeTokens): string => css`
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.primary};
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.md};
  margin-top: ${theme.spacing.sm};
  max-height: 200px;
  overflow-y: auto;
`;

/**
 * Creates error tracker error actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error actions styling
 */
export const createErrorTrackerErrorActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
  justify-content: flex-end;
  margin-top: ${theme.spacing.md};
`;

/**
 * Creates error tracker error action styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error action styling
 */
export const createErrorTrackerErrorActionStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background: ${theme.colors.background.tertiary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: 500;
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.background.quaternary};
  }
`;

/**
 * Creates error tracker pagination styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for pagination styling
 */
export const createErrorTrackerPaginationStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates error tracker pagination button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} active - Whether button is active
 * @returns {string} CSS string for pagination button styling
 */
export const createErrorTrackerPaginationButtonStyles = (theme: ThemeTokens, active: boolean = false): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background: ${active ? theme.colors.brand[500] : theme.colors.background.primary};
  color: ${active ? theme.colors.text.inverse : theme.colors.text.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${active ? theme.colors.brand[600] : theme.colors.background.tertiary};
  }
  
  ${active && css`
    border-color: ${theme.colors.brand[500]};
  `}
`;

/**
 * Creates error tracker pagination info styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for pagination info styling
 */
export const createErrorTrackerPaginationInfoStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Creates error tracker empty state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state styling
 */
export const createErrorTrackerEmptyStateStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  padding: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates error tracker empty state icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state icon styling
 */
export const createErrorTrackerEmptyStateIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['3xl']};
  margin-bottom: ${theme.spacing.md};
  opacity: 0.5;
`;

/**
 * Creates error tracker empty state title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state title styling
 */
export const createErrorTrackerEmptyStateTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: 600;
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates error tracker empty state description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state description styling
 */
export const createErrorTrackerEmptyStateDescriptionStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  line-height: 1.5;
`;
