/**
 * Report Builder Component Styles - Enterprise Emotion CSS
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
 * Creates report builder container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createReportBuilderContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  box-shadow: ${getShadow(theme, 'sm')};
  overflow: hidden;
  max-width: 1400px;
  margin: 0 auto;
`;

/**
 * Creates report builder header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createReportBuilderHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

/**
 * Creates report builder header left section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header left styling
 */
export const createReportBuilderHeaderLeftStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates report builder title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createReportBuilderTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize['2xl']};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates report builder subtitle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for subtitle styling
 */
export const createReportBuilderSubtitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-weight: 500;
`;

/**
 * Creates report builder controls styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for controls styling
 */
export const createReportBuilderControlsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.md};
`;

/**
 * Creates report builder button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant (primary, secondary)
 * @returns {string} CSS string for button styling
 */
export const createReportBuilderButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' = 'primary'): string => css`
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
 * Creates report builder content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createReportBuilderContentStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  display: flex;
  gap: ${theme.spacing.lg};
`;

/**
 * Creates report builder sidebar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sidebar styling
 */
export const createReportBuilderSidebarStyles = (theme: ThemeTokens): string => css`
  width: 300px;
  flex-shrink: 0;
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
`;

/**
 * Creates report builder main content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for main content styling
 */
export const createReportBuilderMainContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

/**
 * Creates report builder section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section styling
 */
export const createReportBuilderSectionStyles = (theme: ThemeTokens): string => css`
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates report builder section header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section header styling
 */
export const createReportBuilderSectionHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates report builder section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section title styling
 */
export const createReportBuilderSectionTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Creates report builder form styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form styling
 */
export const createReportBuilderFormStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

/**
 * Creates report builder form group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form group styling
 */
export const createReportBuilderFormGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates report builder label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for label styling
 */
export const createReportBuilderLabelStyles = (theme: ThemeTokens): string => css`
  font-weight: 500;
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates report builder input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for input styling
 */
export const createReportBuilderInputStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Creates report builder select styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for select styling
 */
export const createReportBuilderSelectStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  background: ${theme.colors.background.primary};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Creates report builder textarea styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for textarea styling
 */
export const createReportBuilderTextareaStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-family: inherit;
  resize: vertical;
  min-height: 100px;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Creates report builder checkbox styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for checkbox styling
 */
export const createReportBuilderCheckboxStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  cursor: pointer;
`;

/**
 * Creates report builder checkbox input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for checkbox input styling
 */
export const createReportBuilderCheckboxInputStyles = (theme: ThemeTokens): string => css`
  width: 16px;
  height: 16px;
  margin: 0;
  cursor: pointer;
`;

/**
 * Creates report builder checkbox label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for checkbox label styling
 */
export const createReportBuilderCheckboxLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.primary};
  cursor: pointer;
`;

/**
 * Creates report builder date range styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for date range styling
 */
export const createReportBuilderDateRangeStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  align-items: center;
`;

/**
 * Creates report builder date picker styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for date picker styling
 */
export const createReportBuilderDatePickerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Creates report builder actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createReportBuilderActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  justify-content: flex-end;
  margin-top: ${theme.spacing.lg};
  padding-top: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates report builder preview styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview styling
 */
export const createReportBuilderPreviewStyles = (theme: ThemeTokens): string => css`
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates report builder preview header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview header styling
 */
export const createReportBuilderPreviewHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.md};
  padding-bottom: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates report builder preview title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview title styling
 */
export const createReportBuilderPreviewTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: 600;
  color: ${theme.colors.text.primary};
`;

/**
 * Creates report builder preview content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for preview content styling
 */
export const createReportBuilderPreviewContentStyles = (theme: ThemeTokens): string => css`
  min-height: 200px;
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.md};
`;
