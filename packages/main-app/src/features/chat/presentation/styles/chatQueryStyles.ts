/**
 * Chat Query Component Styles - Enterprise Emotion CSS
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
 * Creates search container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for search container styling
 */
export const createSearchContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: ${theme.colors.background.primary};
`;

/**
 * Creates contacts panel styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for contacts panel styling
 */
export const createContactsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  grid-column: 1/2;
  position: relative;
  border-right: ${theme.border.sm} solid ${theme.colors.border.light};
  flex-flow: column nowrap;
  background-color: ${theme.colors.background.primary};
`;

/**
 * Creates search section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for search section styling
 */
export const createSearchSectionStyles = (): string => css`
  z-index: 1000;
  position: relative;
`;

/**
 * Creates result container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for result container styling
 */
export const createResultContainerStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  display: none;
  min-height: 16rem;
  position: absolute;
  box-sizing: border-box;
  flex-direction: column;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  background-color: ${theme.colors.background.primary};
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.xs};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  
  &.visible {
    display: flex;
  }
`;

/**
 * Creates recent queries styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for recent queries styling
 */
export const createRecentQueriesStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  align-items: center;
  box-sizing: border-box;
  justify-content: space-between;
  padding: 0 ${theme.spacing.sm};
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Creates query card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for query card styling
 */
export const createQueryCardStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  display: flex;
  align-items: center;
  padding: ${theme.spacing.sm} 0;
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: pointer;
  
  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createSearchContainerStyles instead */
export const SearchContainer = 'legacy-search-container-style';

/** @deprecated Use createContactsStyles instead */
export const Contacts = 'legacy-contacts-style';

/** @deprecated Use createSearchSectionStyles instead */
export const SearchSection = 'legacy-search-section-style';

/** @deprecated Use createResultContainerStyles instead */
export const ResultContainer = 'legacy-result-container-style';

/** @deprecated Use createRecentQueriesStyles instead */
export const RecentQueries = 'legacy-recent-queries-style';

/** @deprecated Use createQueryCardStyles instead */
export const QueryCard = 'legacy-query-card-style';

export const chatQueryStyles = {
  searchContainer: SearchContainer,
  contacts: Contacts,
  searchSection: SearchSection,
  resultContainer: ResultContainer,
  recentQueries: RecentQueries,
  queryCard: QueryCard,
};

export default chatQueryStyles;
