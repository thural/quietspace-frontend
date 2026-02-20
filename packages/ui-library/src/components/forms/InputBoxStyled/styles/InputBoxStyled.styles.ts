/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates InputBoxStyled wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createInputBoxWrapperStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  width: 100%;
`;

/**
 * @deprecated Use createInputBoxWrapperStyles instead
 */
export const InputBoxWrapper = createInputBoxWrapperStyles;
