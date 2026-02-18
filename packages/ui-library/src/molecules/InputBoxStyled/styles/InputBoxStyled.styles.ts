/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * InputBoxStyled wrapper styles
 */
export const InputBoxWrapper = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  width: 100%;
`;
