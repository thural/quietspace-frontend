/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates styles for default container wrapper using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Container configuration options
 * @param {string} options.paddingTop - Top padding value
 * @param {boolean} options.borderBottom - Whether to show bottom border
 * @param {boolean} options.showDivider - Whether to show horizontal rule
 * @returns {string} CSS string for default container wrapper styling
 */
export const createDefaultContainerWrapperStyles = (
  theme: ThemeTokens,
  options: {
    paddingTop?: string;
    borderBottom?: boolean;
    showDivider?: boolean;
  } = {}
): string => {
  const {
    paddingTop = theme.spacing.xl,
    borderBottom = true,
    showDivider = true
  } = options;

  return css`
    padding-top: ${paddingTop};
    
    ${showDivider && css`
      & hr {
        border: none;
        height: 0.1px;
        background: ${theme.colors.border.medium};
        margin-top: ${theme.spacing.md};
      }
    `}
    
    ${borderBottom && css`
      &:not(:last-child) {
        border-bottom: ${theme.border.hairline} solid ${theme.colors.border.light};
      }
    `}
    
    // Responsive design
    @media (max-width: ${theme.breakpoints.md || '768px'}) {
      padding-top: ${theme.spacing.lg};
    }
  `;
};
