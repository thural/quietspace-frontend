/**
 * ErrorFallback Component Styles
 * 
 * Enterprise-grade error fallback styles using Emotion CSS with
 * theme integration. Includes container, card, buttons, and
 * responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Error fallback container styles
 */
export const errorFallbackContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: ${theme.colors.background.secondary};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * Error card styles
 */
export const errorCardStyles = (theme: ThemeTokens) => css`
  max-width: 28rem;
  width: 100%;
  padding: ${theme.spacing.xl};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
`;

/**
 * Error content styles
 */
export const errorContentStyles = () => css`
  text-align: center;
`;

/**
 * Error icon container styles
 */
export const errorIconContainerStyles = (theme: ThemeTokens) => css`
  margin-bottom: ${theme.spacing.lg};
`;

/**
 * Error title styles
 */
export const errorTitleStyles = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Error message styles
 */
export const errorMessageStyles = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xl};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

/**
 * Action buttons container styles
 */
export const actionButtonsContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

/**
 * Styled button styles
 */
export const styledButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' = 'primary') => css`
  width: 100%;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border: ${theme.border.sm} solid ${variant === 'primary'
    ? theme.colors.brand[500]
    : theme.colors.border.medium};
  background-color: ${variant === 'primary'
    ? theme.colors.brand[500]
    : 'transparent'};
  color: ${variant === 'primary'
    ? theme.colors.text.inverse
    : theme.colors.brand[500]};
  border-radius: ${theme.radius.md};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: ${theme.shadows.md};
    ${variant === 'primary' && css`
      background-color: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
    `}
    ${variant === 'secondary' && css`
      background-color: ${theme.colors.background.secondary};
      border-color: ${theme.colors.border.dark};
      color: ${theme.colors.brand[500]};
    `}
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

/**
 * Error details styles
 */
export const errorDetailsStyles = (theme: ThemeTokens) => css`
  margin-top: ${theme.spacing.lg};
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.tertiary};
  border-radius: ${theme.radius.md};
  font-family: 'monospace';
  font-size: 12px;
  color: ${theme.colors.text.secondary};
  text-align: left;
  border: ${theme.border.xs} solid ${theme.colors.border.light};
`;

/**
 * Error code styles
 */
export const errorCodeStyles = (theme: ThemeTokens) => css`
  display: inline-block;
  margin-top: ${theme.spacing.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background-color: ${theme.colors.background.tertiary};
  color: ${theme.colors.text.secondary};
  border-radius: ${theme.radius.sm};
  font-size: 11px;
  font-weight: ${theme.typography.fontWeight.medium};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;
