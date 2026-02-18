/**
 * Security Status Component
 * 
 * Enterprise-grade functional component for displaying security status information
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React from 'react';
import { css } from '@emotion/react';
import { getSpacing, getColor, getRadius, getTypography, getTransition } from '../../../utils';

/**
 * Security Status component props
 */
export interface ISecurityStatusProps {
  /** Whether two-factor authentication is required */
  requiresTwoFactor?: boolean;
  /** Security status level */
  status?: 'secure' | 'warning' | 'expired' | 'unknown';
  /** Session expiry time */
  expiresAt?: string;
  /** Additional CSS class */
  className?: string;
  /** Theme object */
  theme?: any;
  /** Click handler */
  onTrustDevice?: () => void;
}

/**
 * Security Status Component
 */
export const SecurityStatus: React.FC<ISecurityStatusProps> = ({
  requiresTwoFactor = false,
  status = 'secure',
  expiresAt,
  className,
  theme,
  onTrustDevice
}) => {
  // Calculate expiry information
  const now = new Date();
  const expiryTime = expiresAt ? new Date(expiresAt) : null;
  const isExpiringSoon = expiryTime ?
    (expiryTime.getTime() - now.getTime()) < (24 * 60 * 60 * 1000) : // 24 hours
    false;

  // Status configuration
  const statusConfig = {
    secure: {
      color: getColor(theme, 'semantic.success'),
      label: 'Secure',
      icon: '🔒'
    },
    warning: {
      color: getColor(theme, 'semantic.warning'),
      label: 'Warning',
      icon: '⚠️'
    },
    expired: {
      color: getColor(theme, 'semantic.danger'),
      label: 'Expired',
      icon: '🚫'
    },
    unknown: {
      color: getColor(theme, 'semantic.secondary'),
      label: 'Unknown',
      icon: '❓'
    }
  };

  const currentStatus = statusConfig[status] || statusConfig.unknown;

  // Container styles
  const containerStyles = css`
    padding: ${getSpacing(theme, 'md')};
    background-color: ${getColor(theme, 'background.primary')};
    border-radius: ${getRadius(theme, 'lg')};
    border: 1px solid ${getColor(theme, 'border.light')};
    transition: all ${getTransition(theme, 'fast')};
  `;

  // Status badge styles
  const badgeStyles = css`
    display: inline-flex;
    align-items: center;
    padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
    background: ${currentStatus.color};
    color: white;
    border-radius: ${getRadius(theme, 'full')};
    font-size: ${getTypography(theme, 'fontSize.sm')};
    font-weight: ${getTypography(theme, 'fontWeight.medium')};
    opacity: 0.9;
    transition: all ${getTransition(theme, 'fast')};
  `;

  // Status text styles
  const textStyles = css`
    color: ${getColor(theme, 'text.primary')};
    font-weight: ${getTypography(theme, 'fontWeight.medium')};
    margin: 0;
  `;

  // Expiry timer styles
  const timerStyles = css`
    color: ${isExpiringSoon ? getColor(theme, 'semantic.warning') : getColor(theme, 'text.secondary')};
    font-size: ${getTypography(theme, 'fontSize.sm')};
    font-weight: ${getTypography(theme, 'fontWeight.medium')};
    margin-left: ${getSpacing(theme, 'sm')};
  `;

  // Security icon styles
  const iconStyles = css`
    width: 16px;
    height: 16px;
    margin-right: ${getSpacing(theme, 'xs')};
    color: ${getColor(theme, 'text.secondary')};
  `;

  return (
    <div className={className} css={containerStyles}>
      {/* Status Badge */}
      <div css={badgeStyles}>
        <span css={iconStyles}>{currentStatus.icon}</span>
        <span css={textStyles}>{currentStatus.label}</span>
      </div>

      {/* Status Details */}
      <div css={textStyles}>
        {requiresTwoFactor && (
          <div css={css`margin-top: ${getSpacing(theme, 'sm')};`}>
            Two-factor authentication is required
          </div>
        )}

        {expiryTime && (
          <div css={timerStyles}>
            Session expires: {expiryTime.toLocaleString()}
          </div>
        )}
      </div>

      {/* Trust Device Button */}
      {onTrustDevice && (
        <button
          css={css`
            margin-top: ${getSpacing(theme, 'md')};
            padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
            background: ${getColor(theme, 'brand.500')};
            color: white;
            border: none;
            border-radius: ${getRadius(theme, 'md')};
            font-size: ${getTypography(theme, 'fontSize.sm')};
            cursor: pointer;
            transition: all ${getTransition(theme, 'fast')};
            
            &:hover {
              background: ${getColor(theme, 'brand.600')};
            }
          `}
          onClick={onTrustDevice}
        >
          Trust Device
        </button>
      )}
    </div>
  );
};

export default SecurityStatus;
