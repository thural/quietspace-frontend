import { cx } from '@emotion/css';
import { PureComponent, ReactNode } from 'react';

import { IAuthGuardProps } from './interfaces/IAuthGuard';
import { createAuthGuardStyles } from './styles/AuthGuard.styles';

/**
 * AuthGuard Component - Pure Presentational Implementation
 * 
 * Pure presentational component that renders authentication guard content.
 * This component only handles UI rendering based on props passed from container.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 * 
 * @param {IAuthGuardProps} props - Component props
 * @param {ReactNode} props.children - Child components to render
 * @param {ThemeTokens} props.theme - Theme tokens for styling
 * @returns {JSX.Element} - Auth guard component
 */
class AuthGuard extends PureComponent<IAuthGuardProps> {
  static displayName = 'AuthGuard';

  /**
   * Creates a new AuthGuard instance.
   * 
   * @param {IAuthGuardProps} props - Component props
   */
  constructor(props: IAuthGuardProps) {
    super(props);
  }

  /**
   * Main render method - pure presentational rendering
   * 
   * @returns {ReactNode} Rendered component
   */
  override render(): ReactNode {
    const { children, theme, className, testId = 'auth-guard' } = this.props;

    if (!theme) {
      throw new Error('AuthGuard component requires a theme prop');
    }

    const styles = createAuthGuardStyles(theme);

    // This is now a pure presentational component
    // All business logic (authentication checks, redirects, loading states)
    // is handled by AuthGuardContainer
    // This component simply renders children with theme wrapper

    return (
      <div
        className={cx(styles.container, className)}
        data-testid={testId}
        data-authenticated={this.props.isAuthenticated}
        data-authorized={this.props.isAuthorized}
        role="region"
        aria-label="Protected content"
      >
        {children}
      </div>
    );
  }
}

export default AuthGuard;
