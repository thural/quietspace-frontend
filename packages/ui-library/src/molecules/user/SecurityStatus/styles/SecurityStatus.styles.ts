/**
 * Security Status Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for SecurityStatus component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Main SecurityStatus container styles
 */
export const securityStatusContainerStyles = (theme: ThemeTokens, variant: string = 'default') => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast};

  ${variant === 'compact' && css`
    padding: ${theme.spacing.sm};
  `}

  ${variant === 'detailed' && css`
    padding: ${theme.spacing.lg};
  `}
`;

/**
 * Header styles
 */
export const headerStyles = (theme: ThemeTokens) => css`
  font-size: 18px;
  font-weight: 600;
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Status item container styles
 */
export const statusItemStyles = (theme: ThemeTokens) => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Status label styles
 */
export const statusLabelStyles = (theme: ThemeTokens) => css`
  font-size: 14px;
  font-weight: 500;
  color: ${theme.colors.text.secondary};
`;

/**
 * Status badge styles
 */
export const statusBadgeStyles = (theme: ThemeTokens, status: string, isActive: boolean = false) => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.radius.md};
  font-size: 12px;
  font-weight: 600;
  transition: all ${theme.animation.duration.fast};

  ${status === 'required' && css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
  `}

  ${status === 'trusted' && css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
  `}

  ${!isActive && css`
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.secondary};
  `}
`;

/**
 * Session expiry container styles
 */
export const sessionExpiryStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Expiry time styles
 */
export const expiryTimeStyles = (theme: ThemeTokens, isExpiring: boolean = false) => css`
  font-size: 14px;
  font-weight: 500;
  color: ${isExpiring ? theme.colors.brand[500] : theme.colors.text.primary};
  text-align: right;
`;

/**
 * Expiry date styles
 */
export const expiryDateStyles = (theme: ThemeTokens) => css`
  font-size: 12px;
  color: ${theme.colors.text.secondary};
`;

/**
 * Trust device button styles
 */
export const trustDeviceButtonStyles = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background-color: ${theme.colors.brand[500]};
  border: none;
  border-radius: ${theme.radius.md};
  color: ${theme.colors.text.inverse};
  font-weight: 500;
  cursor: pointer;
  transition: all ${theme.animation.duration.fast};

  &:hover {
    background-color: ${theme.colors.brand[600]};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Expiry warning styles
 */
export const expiryWarningStyles = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background-color: ${theme.colors.brand[500]};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  font-size: 12px;
  color: ${theme.colors.text.primary};
  text-align: center;
`;

/**
 * Responsive styles for mobile devices
 */
export const responsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
  }
`;
