/**
 * Post Interaction Component Styles - Enterprise Emotion CSS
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
 * Creates stats section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stats section styling
 */
export const createStatsSectionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  height: ${theme.spacing.md};
  gap: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.base};
  margin: ${theme.spacing.md} 0;
  color: ${theme.colors.text.secondary};
  transition: all 0.2s ease;

  &:hover {
    color: ${theme.colors.text.primary};
  }
`;

/**
 * Creates interaction button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant ('default' | 'primary' | 'danger')
 * @returns {string} CSS string for interaction button styling
 */
export const createInteractionButtonStyles = (theme: ThemeTokens, variant: 'default' | 'primary' | 'danger' = 'default'): string => css`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  color: ${variant === 'primary' ? theme.colors.brand[500] : variant === 'danger' ? '#dc2626' : theme.colors.text.secondary};
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    color: ${variant === 'primary' ? theme.colors.brand[500] : variant === 'danger' ? '#dc2626' : theme.colors.text.primary};
    background-color: ${theme.colors.background.secondary};
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    color: ${theme.colors.text.secondary};
  }

  svg {
    font-size: ${theme.typography.fontSize.base};
    transition: all 0.2s ease;
  }

  .count {
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.normal};
    min-width: 16px;
    text-align: center;
  }

  .tooltip {
    position: absolute;
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%);
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.sm};
    white-space: nowrap;
    opacity: 0;
    visibility: hidden;
    transition: all 0.2s ease;
    margin-bottom: ${theme.spacing.xs};
    box-shadow: ${theme.shadows.md};
    z-index: 1000;

    &::after {
      content: '';
      position: absolute;
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
      border: 4px solid transparent;
      border-top-color: ${theme.colors.background.secondary};
      border-radius: ${theme.radius.sm} ${theme.radius.sm} 0 0;
    }
  }

  &:hover .tooltip {
    opacity: 1;
    visibility: visible;
  }
`;

/**
 * Creates interaction group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for interaction group styling
 */
export const createInteractionGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates interaction separator styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for interaction separator styling
 */
export const createInteractionSeparatorStyles = (theme: ThemeTokens): string => css`
  width: 1px;
  height: ${theme.spacing.lg};
  background-color: ${theme.colors.border.light};
  margin: 0 ${theme.spacing.xs};
`;

/**
 * Creates share menu styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOpen - Whether share menu is open
 * @returns {string} CSS string for share menu styling
 */
export const createShareMenuStyles = (theme: ThemeTokens, isOpen: boolean = false): string => css`
  position: relative;
  display: flex;
  align-items: center;

  .share-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    background-color: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
    box-shadow: ${theme.shadows.md};
    z-index: 1000;
    min-width: ${theme.spacing.xl};
    opacity: ${isOpen ? 1 : 0};
    visibility: ${isOpen ? 'visible' : 'hidden'};
    transform: ${isOpen ? 'translateY(0)' : 'translateY(-10px)'};
    transition: all 0.3s ease;
    margin-top: ${theme.spacing.xs};

    .share-option {
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      color: ${theme.colors.text.primary};

      &:hover {
        background-color: ${theme.colors.background.secondary};
        color: ${theme.colors.brand[500]};
      }

      svg {
        font-size: ${theme.typography.fontSize.base};
      }
    }
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createStatsSectionStyles instead */
export const StatsSection = 'legacy-stats-section-style';

/** @deprecated Use createInteractionButtonStyles instead */
export const InteractionButton = 'legacy-interaction-button-style';

/** @deprecated Use createInteractionGroupStyles instead */
export const InteractionGroup = 'legacy-interaction-group-style';

/** @deprecated Use createInteractionSeparatorStyles instead */
export const InteractionSeparator = 'legacy-interaction-separator-style';

/** @deprecated Use createShareMenuStyles instead */
export const ShareMenu = 'legacy-share-menu-style';

export const PostInteractionStyles = {
  statsSection: StatsSection,
  interactionButton: InteractionButton,
  interactionGroup: InteractionGroup,
  separator: InteractionSeparator,
  shareMenu: ShareMenu,
};

export default PostInteractionStyles;