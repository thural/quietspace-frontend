/** @jsxImportSource @emotion/react */
import React from 'react';
import { useTheme } from '../../styles';
import { ITitleProps } from './interfaces';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';
import {
  titleBaseStyles,
  titleVariantStyles,
  titleSizeStyles,
  titleWeightStyles,
  titleColorStyles,
  titleAlignStyles,
  titleTransformStyles,
  titleDecorationStyles,
  titleTruncateStyles,
  titleLineClampStyles,
  titleSpacingStyles,
  titleFontFamilyStyles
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
  const theme = (useTheme() || THEME_DEFAULTS) as ThemeTokens;

  const Component = as;

  return (
    <Component
      css={[
        titleBaseStyles(theme),
        titleVariantStyles(theme, variant),
        titleSizeStyles(size),
        titleWeightStyles(weight),
        titleColorStyles(theme, color),
        titleAlignStyles(textAlign),
        titleTransformStyles(textTransform),
        titleDecorationStyles(textDecoration),
        titleTruncateStyles(truncate),
        titleLineClampStyles(lineClamp),
        titleSpacingStyles(lineHeight, letterSpacing),
        titleFontFamilyStyles(fontFamily)
      ]}
      className={className}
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
