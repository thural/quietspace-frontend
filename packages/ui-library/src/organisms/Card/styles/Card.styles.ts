/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { getSpacing, getColor, getBorderWidth, getRadius, getShadow, getTypography } from '../../../utils';

/**
 * Card container styles
 */
export const cardContainerStyles = (theme: any, variant: string = 'default', interactive: boolean = false, shadow: boolean = true, isHovered: boolean = false, isFocused: boolean = false) => css`
  display: flex;
  flex-direction: column;
  background: ${variant === 'filled' ? getColor(theme, 'background.secondary') : getColor(theme, 'background.primary')};
  border: ${variant === 'outlined' ? getBorderWidth(theme, 'sm') : 'none'} solid ${getColor(theme, 'border.medium')};
  border-radius: ${getRadius(theme, 'md')};
  box-shadow: ${shadow && variant !== 'outlined' ? getShadow(theme, 'sm') : 'none'};
  transition: all 0.2s ease;
  overflow: hidden;
  
  ${interactive && css`
    cursor: pointer;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${getShadow(theme, 'md')};
      border-color: ${getColor(theme, 'primary.default')};
    }
    
    &:focus {
      outline: none;
      box-shadow: 0 0 0 3px ${getColor(theme, 'primary.default')}20;
    }
  `}
`;

/**
 * Card image styles
 */
export const cardImageStyles = (theme: any) => css`
  width: 100%;
  height: 200px;
  object-fit: cover;
  background: ${getColor(theme, 'background.tertiary')};
`;

/**
 * Card content styles
 */
export const cardContentStyles = (theme: any, padding: string = 'md') => css`
  flex: 1;
  padding: ${getSpacing(theme, padding)};
  
  .card-title {
    font-size: ${getTypography(theme, 'fontSize.lg')};
    font-weight: ${getTypography(theme, 'fontWeight.semibold')};
    color: ${getColor(theme, 'text.primary')};
    margin: 0 0 ${getSpacing(theme, 'xs')} 0;
    line-height: 1.2;
  }
  
  .card-subtitle {
    font-size: ${getTypography(theme, 'fontSize.sm')};
    color: ${getColor(theme, 'text.secondary')};
    margin: 0 0 ${getSpacing(theme, 'md')} 0;
    line-height: 1.4;
  }
  
  .card-description {
    font-size: ${getTypography(theme, 'fontSize.base')};
    color: ${getColor(theme, 'text.primary')};
    line-height: 1.6;
    margin: 0;
  }
`;

/**
 * Card footer styles
 */
export const cardFooterStyles = (theme: any) => css`
  padding: ${getSpacing(theme, 'md')};
  border-top: ${getBorderWidth(theme, 'xs')} solid ${getColor(theme, 'border.light')};
  background: ${getColor(theme, 'background.secondary')};
  
  .card-actions {
    display: flex;
    gap: ${getSpacing(theme, 'sm')};
    justify-content: flex-end;
  }
`;
