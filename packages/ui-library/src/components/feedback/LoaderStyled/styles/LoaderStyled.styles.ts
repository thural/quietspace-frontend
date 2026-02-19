/**
 * LoaderStyled Component Styles
 * 
 * Emotion CSS styles for LoaderStyled component
 * with enterprise-grade theming and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Loader wrapper styles
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const loaderWrapperStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.sm};
`;
