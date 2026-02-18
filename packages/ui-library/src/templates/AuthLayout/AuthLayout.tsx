/** @jsxImportSource @emotion/react */
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ReactNode } from 'react';
import { IAuthLayoutProps, IAuthLayoutState } from './interfaces/IAuthLayout';
import {
  authLayoutContainerStyles,
  authContainerStyles,
  authHeaderStyles,
  authContentStyles,
  authFooterStyles,
  authBackgroundStyles
} from './styles/AuthLayout.styles';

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
 * Built using enterprise BaseClassComponent pattern with proper
 * lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class AuthLayout extends BaseClassComponent<IAuthLayoutProps, IAuthLayoutExtendedState> {
  static displayName = 'AuthLayout';

  static defaultProps: Partial<IAuthLayoutProps> = {
    variant: 'centered',
    showBranding: true,
    showFooter: true,
    maxWidth: '400px'
  };

  protected override getInitialState(): Partial<IAuthLayoutExtendedState> {
    return {
      isLoading: false
    };
  }

  private renderHeader = (): ReactNode => {
    const { logo, title, subtitle, showBranding, variant, theme } = this.props;

    if (!showBranding && !title && !subtitle) return null;

    return (
      <div css={authHeaderStyles(theme, showBranding)}>
        {logo && (
          <div className="auth-logo">
            {logo}
          </div>
        )}
        {title && (
          <h1 className="auth-title">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="auth-subtitle">
            {subtitle}
          </p>
        )}
      </div>
    );
  };

  private renderAuthContent = (): ReactNode => {
    const { children, theme } = this.props;

    return (
      <div css={authContentStyles(theme)}>
        {children}
      </div>
    );
  };

  private renderAuthFooter = (): ReactNode => {
    const { footer, showFooter, theme } = this.props;

    if (!showFooter || !footer) return null;

    return (
      <div css={authFooterStyles(theme)}>
        {footer}
      </div>
    );
  };

  private renderAuthBackground = (): ReactNode => {
    const { background, variant, theme } = this.props;

    if (!background && variant !== 'centered') return null;

    return (
      <div css={authBackgroundStyles(theme)}>
        {background}
      </div>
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
      <div
        css={authLayoutContainerStyles(theme, variant)}
        className={className}
        data-testid={testId}
        {...rest}
      >
        {this.renderAuthBackground()}

        <div css={authContainerStyles(theme, variant, maxWidth)} className="auth-container">
          {this.renderHeader()}
          {this.renderAuthContent()}
          {this.renderAuthFooter()}
        </div>
      </div>
    );
  }

  /**
   * Public API methods
   */
  public setLoading = (loading: boolean): void => {
    this.safeSetState({ isLoading: loading });
  };

  public getLoadingState = (): boolean => {
    return this.state.isLoading;
  };
}

export default AuthLayout;
