/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';

/**
 * Creates HiddenFileInput wrapper styles
 * @returns {string} CSS string for styling
 */
export const createHiddenFileInputWrapperStyles = (): string => css`
  position: relative;
  display: inline-block;
`;

/**
 * Creates hidden file input styles
 * @returns {string} CSS string for styling
 */
export const createHiddenInputStyles = (): string => css`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

/**
 * @deprecated Use createHiddenFileInputWrapperStyles instead
 */
export const HiddenFileInputWrapper = createHiddenFileInputWrapperStyles;

/**
 * @deprecated Use createHiddenInputStyles instead
 */
export const HiddenInput = createHiddenInputStyles;
