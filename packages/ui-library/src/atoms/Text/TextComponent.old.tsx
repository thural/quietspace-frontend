/** @jsxImportSource @emotion/react */
import React from 'react';
import { useTheme } from '../../styles';
import { ITextProps } from './interfaces';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';
import {
  textBaseStyles,
  textVariantStyles,
  textSizeStyles,
  textWeightStyles,
  textColorStyles,
  textAlignStyles,
  textTransformStyles,
  textDecorationStyles,
  textTruncateStyles,
  textLineClampStyles,
  textSpacingStyles,
  textFontFamilyStyles
} from './styles';

/**
 * Text Component
 * 
 * A versatile text component that provides consistent typography
 * across the application with full theme integration.
 * 
 * @example
 * ```tsx
 * <Text 
 *   variant="body1" 
 *   size="16px" 
 *   weight="medium"
 *   color="text.primary"
 * >
 *   Your text content here
 * </Text>
 * ```
 */
export const Text: React.FC<ITextProps> = ({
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
  as = 'p',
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
        textBaseStyles(theme),
        textVariantStyles(theme, variant),
        textSizeStyles(size),
        textWeightStyles(weight),
        textColorStyles(theme, color),
        textAlignStyles(textAlign),
        textTransformStyles(textTransform),
        textDecorationStyles(textDecoration),
        textTruncateStyles(truncate),
        textLineClampStyles(lineClamp),
        textSpacingStyles(lineHeight, letterSpacing),
        textFontFamilyStyles(fontFamily)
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

export default Text;
