import React from 'react';
import { css } from '@emotion/css';
import { ITextProps } from './interfaces';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Text Component
 * 
 * A specialized text component for consistent typography
 * with theme integration and responsive design.
 */
export const Text: React.FC<ITextProps> = ({
  children,
  variant = 'body',
  size,
  weight,
  color,
  lineHeight,
  letterSpacing,
  textAlign,
  textTransform,
  textDecoration,
  truncate,
  lineClamp,
  as = 'p',
  className,
  testId,
  id,
  onClick,
  style
}) => {
  const theme = (THEME_DEFAULTS as unknown) as ThemeTokens;

  const getVariantStyles = () => {
    const variants = {
      h1: css`font-size: ${theme.typography.fontSize['2xl']}; line-height: ${theme.typography.lineHeight.tight}; font-weight: ${theme.typography.fontWeight.bold};`,
      h2: css`font-size: ${theme.typography.fontSize.xl}; line-height: ${theme.typography.lineHeight.tight}; font-weight: ${theme.typography.fontWeight.semibold};`,
      h3: css`font-size: ${theme.typography.fontSize.lg}; line-height: ${theme.typography.lineHeight.normal}; font-weight: ${theme.typography.fontWeight.semibold};`,
      h4: css`font-size: ${theme.typography.fontSize.base}; line-height: ${theme.typography.lineHeight.normal}; font-weight: ${theme.typography.fontWeight.medium};`,
      h5: css`font-size: ${theme.typography.fontSize.sm}; line-height: ${theme.typography.lineHeight.normal}; font-weight: ${theme.typography.fontWeight.medium};`,
      h6: css`font-size: ${theme.typography.fontSize.sm}; line-height: ${theme.typography.lineHeight.normal}; font-weight: ${theme.typography.fontWeight.bold};`,
      body: css`font-size: ${theme.typography.fontSize.base}; line-height: ${theme.typography.lineHeight.normal}; font-weight: ${theme.typography.fontWeight.normal};`,
      small: css`font-size: ${theme.typography.fontSize.sm}; line-height: ${theme.typography.lineHeight.normal}; font-weight: ${theme.typography.fontWeight.normal};`,
      xs: css`font-size: ${theme.typography.fontSize.xs}; line-height: ${theme.typography.lineHeight.normal}; font-weight: ${theme.typography.fontWeight.normal};`
    };
    return variants[variant as keyof typeof variants] || variants.body;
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

  const textStyles = css`
    margin: 0;
    box-sizing: border-box;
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
      className={`${textStyles} ${className || ''}`}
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
