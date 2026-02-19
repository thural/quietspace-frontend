/**
 * Base Card Component Styles - Enterprise Emotion CSS
 */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

export const createBaseCardStyles = (theme: ThemeTokens) => css`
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

// Consolidated export for backward compatibility
export const BaseCardStyles = {
  baseCard: createBaseCardStyles,
};

export default BaseCardStyles;