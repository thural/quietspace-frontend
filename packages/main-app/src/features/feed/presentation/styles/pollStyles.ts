/**
 * Poll Component Styles - Enterprise Emotion CSS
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
 * Creates poll container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll container styling
 */
export const createPollContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-flow: column nowrap;
  gap: ${theme.spacing.sm};
  margin: ${theme.spacing.md} 0;
`;

/**
 * Creates progress container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for progress container styling
 */
export const createProgressContainerStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  height: ${theme.spacing.lg};
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  overflow: hidden;
  position: relative;
`;

/**
 * Creates progress bar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} percentage - Progress percentage
 * @returns {string} CSS string for progress bar styling
 */
export const createProgressBarStyles = (theme: ThemeTokens, percentage: number): string => css`
  height: 100%;
  background: linear-gradient(90deg, ${theme.colors.brand[500]}, ${theme.colors.brand[600]});
  border-radius: ${theme.radius.md};
  transition: width 0.3s ease;
  width: ${percentage}%;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    animation: shimmer 2s infinite;
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

/**
 * Creates poll option styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isSelected - Whether option is selected
 * @param {boolean} isDisabled - Whether option is disabled
 * @returns {string} CSS string for poll option styling
 */
export const createPollOptionStyles = (theme: ThemeTokens, isSelected: boolean = false, isDisabled: boolean = false): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  background-color: ${isSelected ? theme.colors.brand[500] + '10' : theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${isSelected ? theme.colors.brand[500] : theme.colors.border.light};
  cursor: ${isDisabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  position: relative;
  
  &:hover {
    background-color: ${isDisabled ? theme.colors.background.secondary : isSelected ? theme.colors.brand[500] + '20' : theme.colors.background.primary};
    border-color: ${isDisabled ? theme.colors.border.light : isSelected ? theme.colors.brand[600] : theme.colors.border.base};
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

/**
 * Creates poll option text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isSelected - Whether option is selected
 * @returns {string} CSS string for poll option text styling
 */
export const createPollOptionTextStyles = (theme: ThemeTokens, isSelected: boolean = false): string => css`
  flex: 1;
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${isSelected ? theme.typography.fontWeight.bold : theme.typography.fontWeight.normal};
  color: ${isSelected ? theme.colors.brand[600] : theme.colors.text.primary};
  transition: all 0.2s ease;
`;

/**
 * Creates poll option percentage styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isSelected - Whether option is selected
 * @returns {string} CSS string for poll option percentage styling
 */
export const createPollOptionPercentageStyles = (theme: ThemeTokens, isSelected: boolean = false): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${isSelected ? theme.typography.fontWeight.bold : theme.typography.fontWeight.normal};
  color: ${isSelected ? theme.colors.brand[600] : theme.colors.text.secondary};
  min-width: 40px;
  text-align: right;
  transition: all 0.2s ease;
`;

/**
 * Creates poll option radio styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isSelected - Whether option is selected
 * @returns {string} CSS string for poll option radio styling
 */
export const createPollOptionRadioStyles = (theme: ThemeTokens, isSelected: boolean = false): string => css`
  width: ${theme.spacing.lg};
  height: ${theme.spacing.lg};
  border-radius: ${theme.radius.full};
  border: ${theme.border.sm} solid ${isSelected ? theme.colors.brand[500] : theme.colors.border.light};
  background-color: ${isSelected ? theme.colors.brand[500] : theme.colors.background.primary};
  position: relative;
  transition: all 0.2s ease;
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(${isSelected ? 1 : 0});
    width: ${theme.spacing.sm};
    height: ${theme.spacing.sm};
    border-radius: ${theme.radius.full};
    background-color: ${isSelected ? theme.colors.text.primary : theme.colors.background.primary};
    transition: transform 0.2s ease;
  }
`;

/**
 * Creates poll footer styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll footer styling
 */
export const createPollFooterStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates poll total votes styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll total votes styling
 */
export const createPollTotalVotesStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-weight: ${theme.typography.fontWeight.normal};
`;

/**
 * Creates poll actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for poll actions styling
 */
export const createPollActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createPollContainerStyles instead */
export const PollContainer = 'legacy-poll-container-style';

/** @deprecated Use createProgressContainerStyles instead */
export const ProgressContainer = 'legacy-progress-container-style';

/** @deprecated Use createProgressBarStyles instead */
export const ProgressBar = 'legacy-progress-bar-style';

/** @deprecated Use createPollOptionStyles instead */
export const PollOption = 'legacy-poll-option-style';

/** @deprecated Use createPollOptionTextStyles instead */
export const PollOptionText = 'legacy-poll-option-text-style';

/** @deprecated Use createPollOptionPercentageStyles instead */
export const PollOptionPercentage = 'legacy-poll-option-percentage-style';

/** @deprecated Use createPollOptionRadioStyles instead */
export const PollOptionRadio = 'legacy-poll-option-radio-style';

/** @deprecated Use createPollFooterStyles instead */
export const PollFooter = 'legacy-poll-footer-style';

/** @deprecated Use createPollTotalVotesStyles instead */
export const PollTotalVotes = 'legacy-poll-total-votes-style';

/** @deprecated Use createPollActionsStyles instead */
export const PollActions = 'legacy-poll-actions-style';

export const PollStyles = {
  container: PollContainer,
  progressContainer: ProgressContainer,
  progressBar: ProgressBar,
  option: PollOption,
  optionText: PollOptionText,
  optionPercentage: PollOptionPercentage,
  optionRadio: PollOptionRadio,
  footer: PollFooter,
  totalVotes: PollTotalVotes,
  actions: PollActions,
};

export default PollStyles;
