/** @jsxImportSource @emotion/css */
import React from 'react';
import { css } from '@emotion/css';
import { ITitleProps } from './interfaces';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';
import {
  createTitleStyles,
  createVariantStyles,
  createSizeStyles,
  createWeightStyles,
  createColorStyles,
  createAlignStyles,
  createTransformStyles,
  createDecorationStyles,
  createTruncateStyles,
  createLineClampStyles,
  createSpacingStyles,
  createFontFamilyStyles
} from './styles';

/**
 * Title Component
 * 
 * A specialized heading component for titles and headings
 * with consistent styling and theme integration.
 * 
 * @example
 * ```tsx
 * <Title 
 *   variant="h1" 
 *   size="2.5rem" 
 *   weight="bold"
 *   color="text.primary"
 * >
 *   Your title content here
 * </Title>
 * ```
 */
export const Title: React.FC<ITitleProps> = ({
  children,
  variant,
  size,
  weight,
  color,
  lineHeight,
  letterSpacing,
  textAlign,
  textTransform,
  textDecoration,
  fontFamily,
  truncate,
  lineClamp,
  as = 'h1',
  className,
  testId,
  id,
  onClick,
  style
}) => {
  const theme = (THEME_DEFAULTS as unknown) as ThemeTokens;

  const titleStyles = css`
    ${createTitleStyles(theme)}
    ${createVariantStyles(theme, variant)}
    ${createSizeStyles(size)}
    ${createWeightStyles(weight)}
    ${createColorStyles(theme, color)}
    ${createAlignStyles(textAlign)}
    ${createTransformStyles(textTransform)}
    ${createDecorationStyles(textDecoration)}
    ${createTruncateStyles(truncate)}
    ${createLineClampStyles(lineClamp)}
    ${createSpacingStyles(lineHeight, letterSpacing)}
    ${createFontFamilyStyles(fontFamily)}
  `;

  const Component = as;

  return (
    <Component
      className={`${titleStyles} ${className || ''}`}
      data-testid={testId}
      id={id}
      onClick={onClick}
      style={style}
    >
      {children}
    </Component>
  );
};

export default Title;
