/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates card container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Card variant ('default', 'outlined', 'filled', 'elevated')
 * @param {boolean} interactive - Whether card is interactive
 * @param {boolean} shadow - Whether card should have shadow
 * @param {boolean} isHovered - Whether card is being hovered
 * @param {boolean} isFocused - Whether card is focused
 * @returns {string} CSS string for card container styling
 */
export const createCardContainerStyles = (theme: ThemeTokens, variant: string = 'default', interactive: boolean = false, shadow: boolean = true, isHovered: boolean = false, isFocused: boolean = false): string => css`
  display: flex;
  flex-direction: column;
  background: ${variant === 'filled' ? theme.colors.background.secondary : theme.colors.background.primary};
  border: ${variant === 'outlined' ? theme.border.sm : 'none'} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  box-shadow: ${shadow && variant !== 'outlined' ? theme.shadows.sm : 'none'};
  transition: all 0.2s ease;
  overflow: hidden;
  
  ${interactive && css`
    cursor: pointer;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.md};
      border-color: ${theme.colors.brand[500]};
    }
    
    &:focus {
      outline: none;
      box-shadow: 0 0 0 3px ${theme.colors.brand[500]}20;
    }
  `}
`;

/**
 * Creates card image styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for card image styling
 */
export const createCardImageStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  height: 200px;
  object-fit: cover;
  background: ${theme.colors.background.tertiary};
`;

/**
 * Creates card content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} padding - Padding size ('xs', 'sm', 'md', 'lg', 'xl')
 * @returns {string} CSS string for card content styling
 */
export const createCardContentStyles = (theme: ThemeTokens, padding: string = 'md'): string => css`
  flex: 1;
  padding: ${theme.spacing[padding as keyof typeof theme.spacing]};
  
  .card-title {
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${theme.colors.text.primary};
    margin: 0 0 ${theme.spacing.xs} 0;
    line-height: 1.2;
  }
  
  .card-subtitle {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
    margin: 0 0 ${theme.spacing.md} 0;
    line-height: 1.4;
  }
  
  .card-description {
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    line-height: 1.6;
    margin: 0;
  }
`;

/**
 * Card footer styles
 */
export const cardFooterStyles = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.md};
  border-top: ${theme.border.xs} solid ${theme.colors.border.light};
  background: ${theme.colors.background.secondary};
  
  .card-actions {
    display: flex;
    gap: ${theme.spacing.sm};
    justify-content: flex-end;
  }
`;
