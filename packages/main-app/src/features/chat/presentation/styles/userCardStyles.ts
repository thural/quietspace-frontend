/**
 * User Card Component Styles - Enterprise Emotion CSS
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
 * Creates query card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for query card styling
 */
export const createQueryCardStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: pointer;
  
  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates details section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for details section styling
 */
export const createDetailsSectionStyles = (theme: ThemeTokens): string => css`
  margin: 0 ${theme.spacing.xs};
  flex: 1;
  
  & .user-name {
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.primary};
    margin: 0;
  }
  
  & .user-status {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    margin: 0;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createQueryCardStyles instead */
export const QueryCard = 'legacy-query-card-style';

/** @deprecated Use createDetailsSectionStyles instead */
export const DetailsSection = 'legacy-details-section-style';

export const userCardStyles = {
  queryCard: QueryCard,
  detailsSection: DetailsSection,
};

export default userCardStyles;