
import { css } from '@emotion/css';
import { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getBorderWidth, getRadius } from '../../utils';

/**
 * TextInputStyles function
 */
export const TextInputStyles = (theme: ThemeTokens) => css`
  width: 100%;
  padding: ${getSpacing(theme, 'md')};
  font-size: ${theme?.typography?.fontSize?.base || '16px'};
  font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || 'system-ui, sans-serif'};
  color: ${getColor(theme, 'text.primary')};
  background: ${getColor(theme, 'background.primary')};
  border: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.medium')};
  border-radius: ${getRadius(theme, 'md')};
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: ${getColor(theme, 'primary.default')};
    box-shadow: 0 0 0 3px ${getColor(theme, 'primary.default')}20;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &::placeholder {
    color: ${getColor(theme, 'text.tertiary')};
  }
`;
