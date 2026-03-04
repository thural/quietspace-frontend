/**
 * UserDetails Component
 *
 * Enterprise-grade class-based component for displaying user information
 * with comprehensive theme integration, responsive design, and animations.
 *
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import {cx} from '@emotion/css';
import {BaseClassComponent} from '../../base/BaseClassComponent';
import {IUserDetailsProps, IUserDetailsState} from './interfaces/IUserDetails';
import type {ThemeTokens} from '@quiet-space/core-theming/src/tokens';
import {
  createUserDetailsAnimationStyles,
  createUserDetailsCompactStyles,
  createUserDetailsContainerStyles,
  createUserDetailsGridStyles,
  createUserDetailsHeaderStyles,
  createUserDetailsItemStyles,
  createUserDetailsLabelStyles,
  createUserDetailsMinimalStyles,
  createUserDetailsNameStyles,
  createUserDetailsResponsiveStyles,
  createUserDetailsStatusStyles,
  createUserDetailsValueStyles
} from './styles';


/**
 * UserDetails Component Class
 *
 * Displays user information with configurable styling and responsive behavior.
 * Follows enterprise patterns with theme integration and accessibility support.
 */
export class UserDetails extends BaseClassComponent<IUserDetailsProps, IUserDetailsState> {
  static defaultProps: Partial<IUserDetailsProps> = {
    mode: 'full'
  };

  protected getInitialState(): Partial<IUserDetailsState> {
    return {
      mounted: false
    };
  }

  protected onMount(): void {
    this.safeSetState({ mounted: true });
  }

  protected onUnmount(): void {
    this.safeSetState({ mounted: false });
  }

  /**
   * Gets status color based on user status
   *
   * @param {string} status - User status
   * @private
   * @returns {string} Status color class
   */
  private getStatusColor = (status?: string): string => {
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
   * Formats date string for display
   *
   * @param {string} dateString - Date string to format
   * @private
   * @returns {string} Formatted date
   */
  private formatDate = (dateString?: string): string => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
  };

  protected renderContent(): React.ReactNode {
    const { mode = 'full', theme, testId } = this.props;
    const { mounted } = this.state;

    if (!mounted) {
      return null; // Prevent flash of unstyled content
    }

    const commonProps = {
      'data-testId': testId || 'user-details',
      'data-mode': mode
    };

    switch (mode) {
      case 'minimal':
        return (
          <div {...commonProps}>
            {this.renderMinimalMode(theme)}
          </div>
        );
      case 'compact':
        return (
          <div {...commonProps}>
            {this.renderCompactMode(theme)}
          </div>
        );
      case 'full':
      default:
        return (
          <div {...commonProps}>
            {this.renderFullMode(theme)}
          </div>
        );
    }
  }

  /**
   * Renders minimal mode layout
   *
   * @param {ThemeTokens} theme - Theme tokens
   * @private
   * @returns {React.ReactNode} Minimal mode JSX
   */
  private renderMinimalMode = (theme: ThemeTokens): React.ReactNode => {
    const { user, className } = this.props;

    return (
      <div className={cx(
        createUserDetailsContainerStyles(theme),
        createUserDetailsMinimalStyles(theme),
        className
      )}>
        <div className={createUserDetailsHeaderStyles(theme)}>
          <div className={createUserDetailsNameStyles(theme)}>
            {user.name}
          </div>
          {user.status && (
            <span className={createUserDetailsStatusStyles(theme, user.status)}>
              {user.status}
            </span>
          )}
        </div>
      </div>
    );
  };

  /**
   * Renders compact mode layout
   *
   * @param {ThemeTokens} theme - Theme tokens
   * @private
   * @returns {React.ReactNode} Compact mode JSX
   */
  private renderCompactMode = (theme: ThemeTokens): React.ReactNode => {
    const { user, className } = this.props;

    return (
      <div className={cx(
        createUserDetailsContainerStyles(theme),
        createUserDetailsCompactStyles(theme),
        className
      )}>
        <div className={createUserDetailsHeaderStyles(theme)}>
          <div className={createUserDetailsNameStyles(theme)}>
            {user.name}
          </div>
          {user.status && (
            <span className={createUserDetailsStatusStyles(theme, user.status)}>
              {user.status}
            </span>
          )}
        </div>

        <div className={createUserDetailsGridStyles(theme)}>
          {user.email && (
            <div className={createUserDetailsItemStyles(theme)}>
              <div className={createUserDetailsValueStyles(theme)}>
                {user.email}
              </div>
            </div>
          )}
          {user.role && (
            <div className={createUserDetailsItemStyles(theme)}>
              <div className={createUserDetailsValueStyles(theme)}>
                {user.role}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Renders full mode layout
   *
   * @param {ThemeTokens} theme - Theme tokens
   * @private
   * @returns {React.ReactNode} Full mode JSX
   */
  private renderFullMode = (theme: ThemeTokens): React.ReactNode => {
    const { user, className } = this.props;

    return (
      <div className={cx(
        createUserDetailsContainerStyles(theme),
        createUserDetailsResponsiveStyles(theme),
        createUserDetailsAnimationStyles(theme),
        className
      )}>
        <div className={createUserDetailsHeaderStyles(theme)}>
          <div className={createUserDetailsNameStyles(theme)}>
            {user.name}
          </div>
          {user.status && (
            <span className={createUserDetailsStatusStyles(theme, user.status)}>
              {user.status}
            </span>
          )}
        </div>

        <div className={createUserDetailsGridStyles(theme)}>
          {user.email && (
            <div className={createUserDetailsItemStyles(theme)}>
              <div className={createUserDetailsLabelStyles(theme)}>Email</div>
              <div className={createUserDetailsValueStyles(theme)}>
                {user.email}
              </div>
            </div>
          )}

          {user.role && (
            <div className={createUserDetailsItemStyles(theme)}>
              <div className={createUserDetailsLabelStyles(theme)}>Role</div>
              <div className={createUserDetailsValueStyles(theme)}>
                {user.role}
              </div>
            </div>
          )}

          {user.department && (
            <div className={createUserDetailsItemStyles(theme)}>
              <div className={createUserDetailsLabelStyles(theme)}>Department</div>
              <div className={createUserDetailsValueStyles(theme)}>
                {user.department}
              </div>
            </div>
          )}

          {user.location && (
            <div className={createUserDetailsItemStyles(theme)}>
              <div className={createUserDetailsLabelStyles(theme)}>Location</div>
              <div className={createUserDetailsValueStyles(theme)}>
                {user.location}
              </div>
            </div>
          )}

          {user.joinDate && (
            <div className={createUserDetailsItemStyles(theme)}>
              <div className={createUserDetailsLabelStyles(theme)}>Join Date</div>
              <div className={createUserDetailsValueStyles(theme)}>
                {this.formatDate(user.joinDate)}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
}

export default UserDetails;
