
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

import type { IAuthLayoutProps, IAuthLayoutState } from './interfaces/IAuthLayout';
import {
  createAuthLayoutContainerStyles,
  createAuthContainerStyles,
  createAuthHeaderStyles,
  createAuthContentStyles,
  createAuthFooterStyles,
  createAuthBackgroundStyles
} from './styles/AuthLayout.styles';
// Import atoms for atomic composition
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Extended state interface for AuthLayout component
 */
interface IAuthLayoutExtendedState extends IAuthLayoutState {
  /** Additional state properties if needed */
}

/**
 * Enterprise AuthLayout Component
 * 
 * A comprehensive authentication page layout template that provides
 * consistent structure for login, signup, and password reset pages.
 * Built using enterprise class-based patterns with proper
 * lifecycle management and @emotion/css styling.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */
export class AuthLayout extends PureComponent<IAuthLayoutProps, IAuthLayoutExtendedState> {
  static displayName = 'AuthLayout';

  static defaultProps: Partial<IAuthLayoutProps> = {
    variant: 'centered',
    showBranding: true,
    showFooter: true,
    maxWidth: '400px'
  };

  constructor(props: IAuthLayoutProps) {
    super(props);
    this.state = {
      isLoading: false,
      mounted: false
    };
  }

  public componentDidMount(): void {
    this.setState({ mounted: true });
  }

  public componentWillUnmount(): void {
    this.setState({ mounted: false });
  }

  private renderHeader = (): ReactNode => {
    const { logo, title, subtitle, showBranding, theme } = this.props;

    if (!showBranding && !title && !subtitle) return null;

    return (
      <Container variant="default" className={createAuthHeaderStyles(theme, showBranding)}>
        {logo && (
          <Container variant="default" className="auth-logo">
            {typeof logo === 'string' ? (
              <Image
                theme={theme}
                src={logo}
                alt="Logo"
                fit="contain"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            ) : (
              logo
            )}
          </Container>
        )}
        {title && (
          <Text variant="h1" className="auth-title">
            {title}
          </Text>
        )}
        {subtitle && (
          <Text variant="body1" className="auth-subtitle">
            {subtitle}
          </Text>
        )}
      </Container>
    );
  };

  private renderAuthContent = (): ReactNode => {
    const { children, theme } = this.props;

    return (
      <Container variant="default" className={createAuthContentStyles(theme)}>
        {children}
      </Container>
    );
  };

  private renderAuthFooter = (): ReactNode => {
    const { footer, showFooter, theme } = this.props;

    if (!showFooter || !footer) return null;

    return (
      <Container variant="default" className={createAuthFooterStyles(theme)}>
        {footer}
      </Container>
    );
  };

  private renderAuthBackground = (): ReactNode => {
    const { background, variant, theme } = this.props;

    if (!background && variant !== 'centered') return null;

    return (
      <Container variant="default" className={createAuthBackgroundStyles(theme)}>
        {background}
      </Container>
    );
  };

  protected renderContent(): ReactNode {
    const {
      variant = 'centered',
      maxWidth = '400px',
      className,
      testId = 'auth-layout',
      theme,
      ...rest
    } = this.props;

    return (
      <Container
        variant="default"
        className={cx(createAuthLayoutContainerStyles(theme, variant), className)}
        testId={testId}
        {...rest}
      >
        {this.renderAuthBackground()}

        <Container variant="default" className={cx(createAuthContainerStyles(theme, variant, maxWidth), "auth-container")}>
          {this.renderHeader()}
          {this.renderAuthContent()}
          {this.renderAuthFooter()}
        </Container>
      </Container>
    );
  }

  /**
   * Public API methods
   */
  public setLoading = (loading: boolean): void => {
    this.setState({ isLoading: loading });
  };

  public getLoadingState = (): boolean => {
    return this.state.isLoading;
  };
}

export default AuthLayout;
