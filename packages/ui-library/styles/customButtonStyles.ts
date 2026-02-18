/** @jsxImportSource @emotion/react */
import { css, SerializedStyles } from '@emotion/react';
import { EnhancedTheme } from '../src/utils/theme-utils';

export const customButtonStyles = (theme: EnhancedTheme): SerializedStyles => css`
  color: ${theme.colors.text.inverse};
  margin-left: auto;
  width: fit-content;
  border: 1px solid ${theme.colors.border.medium};
  padding: 6px 12px;
  font-size: ${theme.typography.fontSize.base};
  margin-top: ${theme.spacing.md};
  font-weight: ${theme.typography.fontWeight.medium};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.brand[500]};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.brand[600]};
    border-color: ${theme.colors.brand[600]};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
  
  &:active {
    transform: translateY(0);
  }
`;

// Legacy export for backward compatibility during migration
const styles = () => ({
  wrapper: '',
});

export default styles;

// Legacy styled-component export for backward compatibility
export const CustomButton = customButtonStyles;
