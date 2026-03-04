/**
 * UserDetails Component
 * 
 * Enterprise user details component with comprehensive user information display.
 * Follows atomic design principles with themeTyped integration.
 */

import React from 'react';
import { css } from '@emotion/css';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * UserDetails component props
 */
export interface IUserDetailsProps {
  /** User information */
  user: {
    name: string;
    email?: string;
    role?: string;
    department?: string;
    location?: string;
    joinDate?: string;
    status?: 'online' | 'offline' | 'away' | 'busy';
  };
  /** Display mode */
  mode?: 'full' | 'compact' | 'minimal';
  /** Additional CSS class */
  className?: string;
  /** Theme object */
  theme: ThemeTokens;
}

/**
 * UserDetails Component
 */
export class UserDetails extends React.Component<IUserDetailsProps> {
  /**
   * Get status color
   */
  getStatusColor = (status?: string): string => {
    const { theme } = this.props;
    switch (status) {
      case 'online':
        return theme.colors.semantic.success;
      case 'offline':
        return theme.colors.semantic.info;
      case 'away':
        return theme.colors.semantic.warning;
      case 'busy':
        return theme.colors.semantic.error;
      default:
        return theme.colors.semantic.info;
    }
  };

  /**
   * Format date
   */
  formatDate = (dateString?: string): string => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
  };

  /**
   * Render component
   */
  render() {
    const { user, mode = 'full', className, theme } = this.props;

    // Container styles
    const containerStyles = css`
      padding: ${theme.spacing.md};
      background: ${theme.colors.background.primary};
      border-radius: ${theme.radius.md};
    `;

    // Header styles
    const headerStyles = css`
      display: flex;
      align-items: center;
      margin-bottom: ${theme.spacing.md};
    `;

    // Name styles
    const nameStyles = css`
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.bold};
      color: ${theme.colors.text.primary};
      margin: 0;
    `;

    // Status styles
    const statusStyles = css`
      display: inline-flex;
      align-items: center;
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      background: ${this.getStatusColor(user.status)};
      color: white;
      border-radius: ${theme.radius.full};
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      margin-left: ${theme.spacing.sm};
    `;

    // Details grid styles
    const detailsStyles = css`
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: ${theme.spacing.md};
    `;

    // Detail item styles
    const detailItemStyles = css`
      display: flex;
      flex-direction: column;
    `;

    // Detail label styles
    const labelStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.secondary};
      margin-bottom: ${theme.spacing.xs};
    `;

    // Detail value styles
    const valueStyles = css`
      font-size: ${theme.typography.fontSize.base};
      color: ${theme.colors.text.primary};
    `;

    if (mode === 'minimal') {
      return (
        <div className={`${className} ${containerStyles}`}>
          <div className={nameStyles}>{user.name}</div>
          {user.status && (
            <span className={statusStyles}>{user.status}</span>
          )}
        </div>
      );
    }

    return (
      <div className={`${className} ${containerStyles}`}>
        <div className={headerStyles}>
          <div className={nameStyles}>{user.name}</div>
          {user.status && (
            <span className={statusStyles}>{user.status}</span>
          )}
        </div>

        {mode === 'full' && (
          <div className={detailsStyles}>
            {user.email && (
              <div className={detailItemStyles}>
                <div className={labelStyles}>Email</div>
                <div className={valueStyles}>{user.email}</div>
              </div>
            )}

            {user.role && (
              <div className={detailItemStyles}>
                <div className={labelStyles}>Role</div>
                <div className={valueStyles}>{user.role}</div>
              </div>
            )}

            {user.department && (
              <div className={detailItemStyles}>
                <div className={labelStyles}>Department</div>
                <div className={valueStyles}>{user.department}</div>
              </div>
            )}

            {user.location && (
              <div className={detailItemStyles}>
                <div className={labelStyles}>Location</div>
                <div className={valueStyles}>{user.location}</div>
              </div>
            )}

            {user.joinDate && (
              <div className={detailItemStyles}>
                <div className={labelStyles}>Join Date</div>
                <div className={valueStyles}>{this.formatDate(user.joinDate)}</div>
              </div>
            )}
          </div>
        )}

        {mode === 'compact' && (
          <div className={detailsStyles}>
            {user.email && (
              <div className={detailItemStyles}>
                <div className={valueStyles}>{user.email}</div>
              </div>
            )}
            {user.role && (
              <div className={detailItemStyles}>
                <div className={valueStyles}>{user.role}</div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
}

export default UserDetails;
