/**
 * AuthContainer Component
 * 
 * Enterprise-grade authentication container component with class-based architecture,
 * @emotion/css styling, and comprehensive theme integration.
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

// Import process types for environment variable access
declare const process: {
  env: {
    NODE_ENV?: string;
  };
};

import type { IAuthContainerProps, IAuthContainerState, AuthFormType } from './interfaces/IAuthContainer';
import {
  createAuthContainerStyles,
  createGreetingSectionStyles,
  createBrandTitleStyles,
  createPrimaryTextStyles,
  createSecondaryTextStyles,
  createFormContainerStyles,
  createSecurityMonitorStyles,
  createSecurityMonitorTitleStyles
} from './styles/AuthContainer.styles';

/**
 * AuthContainer component for managing authentication forms.
 * 
 * Enterprise class-based component following SOLID principles with:
 * - Single responsibility for authentication layout
 * - Comprehensive theme integration with direct token access
 * - Flexible form switching capabilities
 * - Accessibility compliance with ARIA labels
 * - Performance optimization with PureComponent
 */
class AuthContainer extends PureComponent<IAuthContainerProps, IAuthContainerState> {

  // Static properties for enterprise patterns
  static defaultProps: Partial<IAuthContainerProps> = {
    currentForm: 'login',
    brandTitle: 'QuietSpace',
    brandSubtitle: 'social media without distraction',
    brandDescription: 'where free speech and privacy is priority',
    showSecurityMonitor: false
  };

  // Private properties with explicit types
  private readonly containerRef = React.createRef<HTMLDivElement>();

  constructor(props: IAuthContainerProps) {
    super(props);

    // Initialize state with explicit typing
    this.state = {
      currentForm: props.currentForm || 'login',
      isMounted: false,
      currentPath: this.getCurrentPath()
    };

    // Explicit method binding for enterprise patterns
    this.handleFormChange = this.handleFormChange.bind(this);
    this.getCurrentPath = this.getCurrentPath.bind(this);
  }

  /**
   * Component lifecycle: Mount
   */
  public componentDidMount(): void {
    this.setState({ isMounted: true });
    this.initializeLocation();
  }

  /**
   * Component lifecycle: Update
   */
  public componentDidUpdate(prevProps: IAuthContainerProps): void {
    const { currentForm } = this.props;

    // Update state when props change
    if (prevProps.currentForm !== currentForm && currentForm) {
      this.setState({ currentForm });
    }
  }

  /**
   * Component lifecycle: Unmount
   */
  public componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Initializes location-based form detection
   */
  private initializeLocation = (): void => {
    const currentPath = this.getCurrentPath();
    this.setState({ currentPath });
  };

  /**
   * Gets current path from window location
   * 
   * @returns {string} Current path
   */
  private getCurrentPath = (): string => {
    if (typeof window === 'undefined') return '';

    // Split path by "/" and take last segment
    const segments = window.location.pathname.split("/");
    return segments.pop() || "login"; // fallback to login
  };

  /**
   * Handles form type changes
   * 
   * @param {AuthFormType} formType - New form type
   */
  private handleFormChange = (formType: AuthFormType): void => {
    const { onFormChange } = this.props;

    this.setState({ currentForm: formType });

    if (onFormChange) {
      onFormChange(formType);
    }
  };

  /**
   * Renders the greeting section
   * 
   * @returns {ReactNode} Greeting section
   */
  private renderGreetingSection = (): ReactNode => {
    const { theme, brandTitle, brandSubtitle, brandDescription } = this.props;

    const greetingSectionStyles = createGreetingSectionStyles(theme);
    const brandTitleStyles = createBrandTitleStyles(theme);
    const primaryTextStyles = createPrimaryTextStyles(theme);
    const secondaryTextStyles = createSecondaryTextStyles(theme);

    return (
      <div className={greetingSectionStyles}>
        <h1 className={brandTitleStyles}>
          {brandTitle}
        </h1>
        <p className={primaryTextStyles}>
          {brandSubtitle}
        </p>
        <p className={secondaryTextStyles}>
          {brandDescription}
        </p>
      </div>
    );
  };

  /**
   * Renders the form container
   * 
   * @returns {ReactNode} Form container
   */
  private renderFormContainer = (): ReactNode => {
    const { theme, children } = this.props;

    const formContainerStyles = createFormContainerStyles(theme);

    return (
      <div className={formContainerStyles}>
        {children}
      </div>
    );
  };

  /**
   * Renders the security monitor (development only)
   * 
   * @returns {ReactNode} Security monitor section
   */
  private renderSecurityMonitor = (): ReactNode => {
    const { theme, showSecurityMonitor } = this.props;

    if (!showSecurityMonitor || process.env.NODE_ENV !== 'development') {
      return null;
    }

    const securityMonitorStyles = createSecurityMonitorStyles(theme);
    const securityMonitorTitleStyles = createSecurityMonitorTitleStyles(theme);

    return (
      <div className={securityMonitorStyles}>
        <h3 className={securityMonitorTitleStyles}>
          Security Monitor (Development Only)
        </h3>
        <div>
          <p>Current Form: {this.state.currentForm}</p>
          <p>Current Path: {this.state.currentPath}</p>
        </div>
      </div>
    );
  };

  /**
   * Main render method
   * 
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const { theme, className, testId } = this.props;

    // Create styles with direct theme access
    const containerStyles = createAuthContainerStyles(theme);

    return (
      <div
        ref={this.containerRef}
        className={cx(containerStyles, className)}
        data-testid={testId}
        role="main"
        aria-label="Authentication container"
      >
        {this.renderGreetingSection()}
        {this.renderFormContainer()}
        {this.renderSecurityMonitor()}
      </div>
    );
  }
}

export default AuthContainer;
