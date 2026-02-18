/**
 * Authenticated Actions Component
 * 
 * Enterprise-grade functional component for authenticated user actions
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React from 'react';
import { css } from '@emotion/react';
import { getSpacing, getColor, getRadius, getTypography, getTransition } from '../../../utils';

/**
 * Authenticated Actions component props
 */
export interface IAuthenticatedActionsProps {
  /** Whether to show labels on action buttons */
  showLabels?: boolean;
  /** Whether actions are disabled */
  disabled?: boolean;
  /** Additional CSS class */
  className?: string;
  /** Theme object */
  theme?: any;
  /** Test ID for testing */
  testId?: string;
  /** Logout action handler */
  onLogout?: () => void;
  /** Settings action handler */
  onSettings?: () => void;
  /** Profile action handler */
  onProfile?: () => void;
  /** Custom actions */
  actions?: Array<{
    key: string;
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
  }>;
}

/**
 * Authenticated Actions Component
 */
export const AuthenticatedActions: React.FC<IAuthenticatedActionsProps> = ({
  showLabels = true,
  disabled = false,
  className,
  theme,
  testId,
  onLogout,
  onSettings,
  onProfile,
  actions = []
}) => {
  // Default actions
  const defaultActions = [
    ...(onProfile ? [{
      key: 'profile',
      label: 'Profile',
      icon: '👤',
      onClick: onProfile,
      variant: 'secondary' as const
    }] : []),
    ...(onSettings ? [{
      key: 'settings',
      label: 'Settings',
      icon: '⚙️',
      onClick: onSettings,
      variant: 'secondary' as const
    }] : []),
    ...(onLogout ? [{
      key: 'logout',
      label: 'Logout',
      icon: '🚪',
      onClick: onLogout,
      variant: 'danger' as const
    }] : [])
  ];

  const allActions = [...defaultActions, ...actions];

  // Container styles
  const containerStyles = css`
    display: flex;
    align-items: center;
    gap: ${getSpacing(theme, 'sm')};
    padding: ${getSpacing(theme, 'md')};
    background-color: ${getColor(theme, 'background.primary')};
    border-radius: ${getRadius(theme, 'lg')};
    border: 1px solid ${getColor(theme, 'border.light')};
    transition: all ${getTransition(theme, 'fast')};
  `;

  // Action button styles
  const buttonStyles = (variant: string = 'secondary') => css`
    display: flex;
    align-items: center;
    gap: ${getSpacing(theme, 'xs')};
    padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
    background: ${variant === 'danger' ? getColor(theme, 'semantic.danger') :
      variant === 'primary' ? getColor(theme, 'brand.500') :
        getColor(theme, 'background.secondary')};
    color: ${variant === 'danger' || variant === 'primary' ? 'white' : getColor(theme, 'text.primary')};
    border: 1px solid ${variant === 'danger' ? getColor(theme, 'semantic.danger') :
      variant === 'primary' ? getColor(theme, 'brand.500') :
        getColor(theme, 'border.light')};
    border-radius: ${getRadius(theme, 'md')};
    font-size: ${getTypography(theme, 'fontSize.sm')};
    font-weight: ${getTypography(theme, 'fontWeight.medium')};
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    opacity: ${disabled ? 0.6 : 1};
    transition: all ${getTransition(theme, 'fast')};

    &:hover {
      background: ${variant === 'danger' ? getColor(theme, 'semantic.dangerHover') :
      variant === 'primary' ? getColor(theme, 'brand.600') :
        getColor(theme, 'background.hover')};
    }

    &:active {
      transform: translateY(1px);
    }
  `;

  // Icon styles
  const iconStyles = css`
    width: 16px;
    height: 16px;
    color: inherit;
  `;

  // Label styles
  const labelStyles = css`
    font-weight: ${getTypography(theme, 'fontWeight.medium')};
    white-space: nowrap;
  `;

  return (
    <div className={className} css={containerStyles} data-testid={testId}>
      {allActions.map((action) => (
        <button
          key={action.key}
          css={buttonStyles(action.variant)}
          onClick={action.onClick}
          disabled={disabled}
          title={action.label}
        >
          {action.icon && <span css={iconStyles}>{action.icon}</span>}
          {showLabels && <span css={labelStyles}>{action.label}</span>}
        </button>
      ))}
    </div>
  );
};

export default AuthenticatedActions;
