/**
 * Settings Container Component Styles - Enterprise Emotion CSS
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
 * Creates panel styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for panel styling
 */
export const createPanelStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  margin: 0 ${theme.spacing.xl};
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  
  @media (max-width: ${theme.breakpoints.md}) {
    margin: 0 ${theme.spacing.md};
    padding: ${theme.spacing.sm};
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    margin: 0 ${theme.spacing.sm};
    padding: ${theme.spacing.xs};
  }
`;

/**
 * Creates tabs styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for tabs styling
 */
export const createTabsStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  display: flex;
  gap: ${theme.spacing.sm};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border};
  padding-bottom: ${theme.spacing.sm};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-wrap: wrap;
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Creates tab item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isActive - Whether tab is active
 * @returns {string} CSS string for tab item styling
 */
export const createTabItemStyles = (theme: ThemeTokens, isActive: boolean = false): string => css`
  background: none;
  border: none;
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${isActive ? theme.typography.fontWeight.bold : theme.typography.fontWeight.normal};
  color: ${isActive ? theme.colors.brand[600] : theme.colors.text.secondary};
  cursor: pointer;
  border-radius: ${theme.radius.md} ${theme.radius.md} 0 0;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  position: relative;
  
  &:hover {
    color: ${theme.colors.brand[500]};
    background-color: ${theme.colors.background.secondary};
  }
  
  ${isActive && css`
    &::after {
      content: '';
      position: absolute;
      bottom: -${theme.spacing.sm};
      left: 0;
      right: 0;
      height: 2px;
      background-color: ${theme.colors.brand[600]};
      border-radius: ${theme.radius.sm} ${theme.radius.sm} 0 0;
    }
  `}
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * Creates settings content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for settings content styling
 */
export const createSettingsContentStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md} 0;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm} 0;
  }
`;

/**
 * Creates settings section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for settings section styling
 */
export const createSettingsSectionStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
  
  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * Creates section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section title styling
 */
export const createSectionTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0 0 ${theme.spacing.md} 0;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.base};
    margin: 0 0 ${theme.spacing.sm} 0;
  }
`;

/**
 * Creates section description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section description styling
 */
export const createSectionDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin: 0 0 ${theme.spacing.md} 0;
  line-height: 1.5;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.xs};
    margin: 0 0 ${theme.spacing.sm} 0;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createPanelStyles instead */
export const Panel = 'legacy-panel-style';

/** @deprecated Use createTabsStyles instead */
export const Tabs = 'legacy-tabs-style';

/** @deprecated Use createTabItemStyles instead */
export const TabItem = 'legacy-tab-item-style';

/** @deprecated Use createSettingsContentStyles instead */
export const SettingsContent = 'legacy-settings-content-style';

/** @deprecated Use createSettingsSectionStyles instead */
export const SettingsSection = 'legacy-settings-section-style';

/** @deprecated Use createSectionTitleStyles instead */
export const SectionTitle = 'legacy-section-title-style';

/** @deprecated Use createSectionDescriptionStyles instead */
export const SectionDescription = 'legacy-section-description-style';

export const SettingContainerStyles = {
  panel: Panel,
  tabs: Tabs,
  tabItem: TabItem,
  content: SettingsContent,
  section: SettingsSection,
  title: SectionTitle,
  description: SectionDescription,
};

export default SettingContainerStyles;