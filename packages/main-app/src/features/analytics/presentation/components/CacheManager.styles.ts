/**
 * CacheManager Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for CacheManager component following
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
 * Creates container styles for cache manager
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
  background-color: ${theme.colors.brand[500]};

  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
`;

/**
 * Creates cache selection styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for cache selection styling
 */
export const createCacheSelectionStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates cache tabs styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for cache tabs styling
 */
export const createCacheTabsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates cache tab styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for cache tab styling
 */
export const createCacheTabStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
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
 * Creates active cache tab styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for active cache tab styling
 */
export const createCacheTabActiveStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border-color: ${theme.colors.brand[500]};

  &:hover {
    background-color: ${theme.colors.brand[600]};
  }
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
 * Creates stats section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stats section styling
 */
export const createStatsSectionStyles = (theme: ThemeTokens): string => css`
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
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.md};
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
  padding: ${theme.spacing.md};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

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
 * Creates stat label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat label styling
 */
export const createStatLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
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
 * Creates stat description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stat description styling
 */
export const createStatDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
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
  cacheSelection: 'legacy-cache-selection-style',
  cacheTabs: 'legacy-cache-tabs-style',
  cacheTab: 'legacy-cache-tab-style',
  cacheTabActive: 'legacy-cache-tab-active-style',
  sectionTitle: 'legacy-section-title-style',
  statsSection: 'legacy-stats-section-style',
  statsGrid: 'legacy-stats-grid-style',
  statCard: 'legacy-stat-card-style',
  statHeader: 'legacy-stat-header-style',
  statLabel: 'legacy-stat-label-style',
  statIcon: 'legacy-stat-icon-style',
  statValue: 'legacy-stat-value-style',
  statDescription: 'legacy-stat-description-style'
};
