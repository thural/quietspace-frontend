/**
 * Query Result Component Styles - Enterprise Emotion CSS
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
 * Creates result container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isVisible - Whether the result container is visible
 * @returns {string} CSS string for result container styling
 */
export const createResultContainerStyles = (theme: ThemeTokens, isVisible: boolean = false): string => css`
  width: 100%;
  height: 50vh;
  display: ${isVisible ? 'block' : 'none'};
  box-sizing: border-box;
  z-index: 1000;
  border-radius: ${theme.radius.md};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  background-color: ${theme.colors.background.primary};
  padding: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  overflow-y: auto;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }
  
  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${theme.colors.background.secondary};
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border.medium};
    border-radius: 3px;
    
    &:hover {
      background: ${theme.colors.border.dark};
    }
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createResultContainerStyles instead */
export const ResultContainer = 'legacy-result-container-style';

export const QueryResultStyles = {
  resultContainer: ResultContainer,
};

export default QueryResultStyles;