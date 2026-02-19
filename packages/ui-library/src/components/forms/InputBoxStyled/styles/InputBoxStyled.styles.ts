/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * InputBoxStyled wrapper styles
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const InputBoxWrapper = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  width: 100%;
`;
