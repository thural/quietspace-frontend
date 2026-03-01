/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICardStyleConfig, CardVariant } from '../interfaces/ICard';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Card component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ICardStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createCardStyles = (theme: ThemeTokens, config: ICardStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.sm,
    sm: theme.spacing.md,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const paddingMap: Record<string, string> = {
    none: '0',
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl
  };

  const radiusMap: Record<string, string> = {
    none: '0',
    sm: theme.radius.sm,
    md: theme.radius.md,
    lg: theme.radius.lg,
    xl: theme.radius.xl,
    full: theme.radius.full
  };

  const variantStyles = {
    default: css`
      background: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.light};
      
      ${config.border ? '' : css`border: none;`}
      
      ${config.shadow ? css`box-shadow: ${theme.shadows.sm};` : ''}
    `,
    outlined: css`
      background: transparent;
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.medium};
      
      ${config.shadow ? css`box-shadow: ${theme.shadows.sm};` : ''}
    `,
    elevated: css`
      background: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.light};
      box-shadow: ${theme.shadows.md};
      
      ${config.border ? '' : css`border: none;`}
    `,
    filled: css`
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: none;
      box-shadow: ${theme.shadows.sm};
    `,
    ghost: css`
      background: transparent;
      color: ${theme.colors.text.secondary};
      border: 1px solid transparent;
      
      &:hover {
        background: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.light};
      }
    `
  };

  return css`
    display: flex;
    flex-direction: column;
    position: relative;
    width: 100%;
    border-radius: ${radiusMap[config.radius || 'md']};
    padding: ${paddingMap[config.padding || 'md']};
    transition: all 0.2s ease;
    overflow: hidden;
    
    ${variantStyles[config.variant || 'default']}
    
    ${config.hoverable ? css`
      cursor: pointer;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: ${theme.shadows.lg};
      }
      
      &:active {
        transform: translateY(0);
      }
    ` : ''}
    
    ${config.clickable ? css`
      cursor: pointer;
      
      &:hover {
        background: ${theme.colors.background.tertiary};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    ` : ''}
    
    ${config.selected ? css`
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 0 2px ${theme.colors.brand[500]}20;
      
      ${config.variant === 'ghost' ? css`
        background: ${theme.colors.brand[50]};
        color: ${theme.colors.brand[500]};
      ` : ''}
    ` : ''}
    
    ${config.disabled ? css`
      opacity: 0.6;
      cursor: not-allowed;
      pointer-events: none;
      
      &:hover {
        transform: none;
        box-shadow: none;
      }
    ` : ''}
    
    ${config.loading ? css`
      pointer-events: none;
      
      &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 24px;
        height: 24px;
        margin: -12px 0 0 -12px;
        border: 2px solid ${theme.colors.border.medium};
        border-radius: 50%;
        border-top-color: ${theme.colors.brand[500]};
        animation: spin 1s linear infinite;
      }
      
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    ` : ''}
    
    .card-image {
      width: 100%;
      height: auto;
      object-fit: cover;
      display: block;
    }
    
    .card-header {
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
      margin-bottom: ${theme.spacing.md};
      padding-bottom: ${theme.spacing.md};
      border-bottom: 1px solid ${theme.colors.border.light};
    }
    
    .card-title {
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin: 0;
    }
    
    .card-subtitle {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      margin: 0;
    }
    
    .card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
    }
    
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: ${theme.spacing.sm};
      margin-top: ${theme.spacing.md};
      padding-top: ${theme.spacing.md};
      border-top: 1px solid ${theme.colors.border.light};
    }
  `;
};

/**
 * Creates styles for card image
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} position - Image position
 * @param {ICardStyleConfig} config - Style configuration
 * @returns {string} CSS string for styling
 */
export const createImageStyles = (theme: ThemeTokens, position: string = 'top', config: ICardStyleConfig = {}): string => {
  const radiusMap: Record<string, string> = {
    none: '0',
    sm: theme.radius.sm,
    md: theme.radius.md,
    lg: theme.radius.lg,
    xl: theme.radius.xl,
    full: theme.radius.full
  };

  const positionMap: Record<string, string> = {
    top: css`
      order: -1;
      margin-bottom: ${theme.spacing.md};
      border-radius: ${radiusMap[config.radius || 'md']} ${radiusMap[config.radius || 'md']} 0 0;
    `,
    bottom: css`
      order: 1;
      margin-top: ${theme.spacing.md};
      border-radius: 0 0 ${radiusMap[config.radius || 'md']} ${radiusMap[config.radius || 'md']};
    `,
    left: css`
      position: absolute;
      top: 0;
      left: 0;
      width: 120px;
      height: 100%;
      border-radius: ${radiusMap[config.radius || 'md']} 0 0 ${radiusMap[config.radius || 'md']} ${radiusMap[config.radius || 'md']};
      object-fit: cover;
    `,
    right: css`
      position: absolute;
      top: 0;
      right: 0;
      width: 120px;
      height: 100%;
      border-radius: 0 ${radiusMap[config.radius || 'md']} ${radiusMap[config.radius || 'md']} 0;
      object-fit: cover;
    `,
    background: css`
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: -1;
      opacity: 0.1;
    `
  };

  return css`
    ${positionMap[position]}
  `;
};

/**
 * Creates responsive styles for Card
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .card {
      padding: ${theme.spacing.sm};
      
      .card-title {
        font-size: ${theme.typography.fontSize.md};
      }
      
      .card-subtitle {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .card {
      padding: ${theme.spacing.xs};
      
      .card-title {
        font-size: ${theme.typography.fontSize.base};
      }
      
      .card-subtitle {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
`;
