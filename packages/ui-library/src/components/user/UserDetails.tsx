/**
 * UserDetails Component
 * 
 * Enterprise user details component with comprehensive user information display.
 * Follows atomic design principles with theme integration.
 */

import React from 'react';
import { css } from '@emotion/react';
import { getSpacing, getColor, getRadius, getTypography } from '../../utils';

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
  theme?: any;
}

/**
 * UserDetails Component
 */
export class UserDetails extends React.Component<IUserDetailsProps> {
  /**
   * Get status color
   */
  getStatusColor = (status?: string): string => {
    const theme = this.props.theme || {};
    switch (status) {
      case 'online':
        return getColor(theme, 'semantic.success');
      case 'offline':
        return getColor(theme, 'semantic.secondary');
      case 'away':
        return getColor(theme, 'semantic.warning');
      case 'busy':
        return getColor(theme, 'semantic.danger');
      default:
        return getColor(theme, 'semantic.secondary');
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
      padding: ${getSpacing(theme, 'md')};
      background: ${getColor(theme, 'background.primary')};
      border-radius: ${getRadius(theme, 'md')};
    `;

    // Header styles
    const headerStyles = css`
      display: flex;
      align-items: center;
      margin-bottom: ${getSpacing(theme, 'md')};
    `;

    // Name styles
    const nameStyles = css`
      font-size: ${getTypography(theme, 'fontSize.lg')};
      font-weight: ${getTypography(theme, 'fontWeight.bold')};
      color: ${getColor(theme, 'text.primary')};
      margin: 0;
    `;

    // Status styles
    const statusStyles = css`
      display: inline-flex;
      align-items: center;
      padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
      background: ${this.getStatusColor(user.status)};
      color: white;
      border-radius: ${getRadius(theme, 'full')};
      font-size: ${getTypography(theme, 'fontSize.xs')};
      font-weight: ${getTypography(theme, 'fontWeight.medium')};
      margin-left: ${getSpacing(theme, 'sm')};
    `;

    // Details grid styles
    const detailsStyles = css`
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: ${getSpacing(theme, 'md')};
    `;

    // Detail item styles
    const detailItemStyles = css`
      display: flex;
      flex-direction: column;
    `;

    // Detail label styles
    const labelStyles = css`
      font-size: ${getTypography(theme, 'fontSize.sm')};
      font-weight: ${getTypography(theme, 'fontWeight.medium')};
      color: ${getColor(theme, 'text.secondary')};
      margin-bottom: ${getSpacing(theme, 'xs')};
    `;

    // Detail value styles
    const valueStyles = css`
      font-size: ${getTypography(theme, 'fontSize.md')};
      color: ${getColor(theme, 'text.primary')};
    `;

    if (mode === 'minimal') {
      return (
        <div className={className} css={containerStyles}>
          <div css={nameStyles}>{user.name}</div>
          {user.status && (
            <span css={statusStyles}>{user.status}</span>
          )}
        </div>
      );
    }

    return (
      <div className={className} css={containerStyles}>
        <div css={headerStyles}>
          <div css={nameStyles}>{user.name}</div>
          {user.status && (
            <span css={statusStyles}>{user.status}</span>
          )}
        </div>

        {mode === 'full' && (
          <div css={detailsStyles}>
            {user.email && (
              <div css={detailItemStyles}>
                <div css={labelStyles}>Email</div>
                <div css={valueStyles}>{user.email}</div>
              </div>
            )}
            
            {user.role && (
              <div css={detailItemStyles}>
                <div css={labelStyles}>Role</div>
                <div css={valueStyles}>{user.role}</div>
              </div>
            )}
            
            {user.department && (
              <div css={detailItemStyles}>
                <div css={labelStyles}>Department</div>
                <div css={valueStyles}>{user.department}</div>
              </div>
            )}
            
            {user.location && (
              <div css={detailItemStyles}>
                <div css={labelStyles}>Location</div>
                <div css={valueStyles}>{user.location}</div>
              </div>
            )}
            
            {user.joinDate && (
              <div css={detailItemStyles}>
                <div css={labelStyles}>Join Date</div>
                <div css={valueStyles}>{this.formatDate(user.joinDate)}</div>
              </div>
            )}
          </div>
        )}

        {mode === 'compact' && (
          <div css={detailsStyles}>
            {user.email && (
              <div css={detailItemStyles}>
                <div css={valueStyles}>{user.email}</div>
              </div>
            )}
            
            {user.role && (
              <div css={detailItemStyles}>
                <div css={valueStyles}>{user.role}</div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
}

export default UserDetails;
