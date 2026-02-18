/** @jsxImportSource @emotion/react */
import { css, SerializedStyles } from '@emotion/react';
import { EnhancedTheme } from '../src/utils/theme-utils';

export const baseCardStyles = (theme: EnhancedTheme): SerializedStyles => css`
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