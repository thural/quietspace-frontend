/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base card styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const baseCardStyles = (theme: ThemeTokens): string => css`
  align-items: center;
  background: ${theme.colors.background.secondary};
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.lg};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.background.tertiary};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
`;

// Legacy export for backward compatibility during migration
const useStyles = () => ({
  baseCard: '',
});

export default useStyles;

// Legacy styled-component export for backward compatibility
export const BaseCard = baseCardStyles;