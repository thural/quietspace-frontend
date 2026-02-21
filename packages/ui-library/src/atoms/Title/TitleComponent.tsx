import React from 'react';
import { css } from '@emotion/css';
import { ITitleProps } from './interfaces';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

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

  const getVariantStyles = () => {
    const variants = {
      h1: css`font-size: ${theme.typography.fontSize['2xl']}; line-height: ${theme.typography.lineHeight.tight};`,
      h2: css`font-size: ${theme.typography.fontSize.xl}; line-height: ${theme.typography.lineHeight.tight};`,
      h3: css`font-size: ${theme.typography.fontSize.lg}; line-height: ${theme.typography.lineHeight.normal};`,
      h4: css`font-size: ${theme.typography.fontSize.base}; line-height: ${theme.typography.lineHeight.normal};`,
      h5: css`font-size: ${theme.typography.fontSize.sm}; line-height: ${theme.typography.lineHeight.normal};`,
      h6: css`font-size: ${theme.typography.fontSize.sm}; line-height: ${theme.typography.lineHeight.normal}; font-weight: ${theme.typography.fontWeight.medium};`
    };
    return variants[variant as keyof typeof variants] || variants.h1;
  };

  const getColorStyles = () => {
    if (!color) return '';
    if (color.includes('.')) {
      const [category, shade] = color.split('.');
      const colorValue = (theme.colors as any)[category]?.[shade];
      return colorValue ? css`color: ${colorValue};` : '';
    }
    return css`color: ${color};`;
  };

  const titleStyles = css`
    margin: 0;
    box-sizing: border-box;
    font-weight: bold;
    color: ${theme.colors.text.primary};
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    ${getVariantStyles()}
    ${size ? css`font-size: ${size};` : ''}
    ${weight ? css`font-weight: ${weight};` : ''}
    ${getColorStyles()}
    ${textAlign ? css`text-align: ${textAlign};` : ''}
    ${textTransform ? css`text-transform: ${textTransform};` : ''}
    ${textDecoration ? css`text-decoration: ${textDecoration};` : ''}
    ${truncate ? css`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` : ''}
    ${lineClamp ? css`display: -webkit-box; -webkit-line-clamp: ${lineClamp}; -webkit-box-orient: vertical; overflow: hidden;` : ''}
    ${lineHeight ? css`line-height: ${lineHeight};` : ''}
    ${letterSpacing ? css`letter-spacing: ${letterSpacing};` : ''}
    ${fontFamily ? css`font-family: ${fontFamily};` : ''}
    
    @media (max-width: ${theme.breakpoints.sm}) {
      font-size: 0.9em;
    }
    
    &:focus {
      outline: 2px solid ${theme.colors.brand?.[500] || theme.colors.text.primary};
      outline-offset: 2px;
    }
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
