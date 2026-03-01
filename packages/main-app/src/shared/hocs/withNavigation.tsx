/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { createNavigationHookService } from '../hooks/NavigationHookService';

/**
 * Props interface for withNavigation HOC
 */
export interface IWithNavigationProps {
  /** Navigation function to navigate to a specific path */
  navigatePath: (path: string) => void;

  /** Current path getter function */
  getCurrentPath: () => string;

  /** Go back in browser history */
  goBack: () => void;

  /** Go forward in browser history */
  goForward: () => void;

  /** Refresh current page */
  refresh: () => void;

  /** Get navigation history */
  getNavigationHistory: () => string[];

  /** Check if can go back */
  canGoBack: () => boolean;

  /** Check if can go forward */
  canGoForward: () => boolean;
}


/**
 * Higher-Order Component that provides navigation functionality
 * 
 * Replaces the useNavigation hook with a class-based HOC following
 * enterprise Java OOP patterns and @emotion/css styling standards.
 * 
 * @param WrappedComponent - The component to wrap with navigation functionality
 * @returns - Enhanced component with navigation props injected
 */
export function withNavigation<P extends object>(
  WrappedComponent: React.ComponentType<P & IWithNavigationProps>
) {
  return class WithNavigation extends PureComponent<P, {}> {
    private navigationService = createNavigationHookService();

    constructor(props: P) {
      super(props);
      this.handleNavigationChange = this.handleNavigationChange.bind(this);
    }

    public override componentDidMount(): void {
      // Subscribe to navigation changes if needed
      // This can be used for logging or analytics
    }

    public override componentWillUnmount(): void {
      // Cleanup navigation service - destroy method doesn't exist, so we skip cleanup
    }

    /**
     * Handle navigation changes
     */
    private handleNavigationChange = (newPath: string): void => {
      // Handle navigation changes if needed
      console.log('Navigation changed to:', newPath);
    };

    /**
     * Get navigation utilities to inject into wrapped component
     */
    private getNavigationUtilities(): IWithNavigationProps {
      const fullUtilities = this.navigationService.getFullNavigationUtilities();
      return {
        navigatePath: fullUtilities.navigatePath,
        getCurrentPath: fullUtilities.getCurrentPath,
        goBack: fullUtilities.goBack,
        goForward: fullUtilities.goForward,
        refresh: fullUtilities.refresh,
        getNavigationHistory: fullUtilities.getNavigationHistory,
        canGoBack: fullUtilities.canGoBack,
        canGoForward: fullUtilities.canGoForward
      };
    }

    /**
     * Create styles for the HOC wrapper
     */
    private getWrapperStyles = (): string => {
      return css`
        display: contents;
        /* HOC wrapper should be transparent */
      `;
    };

    public override render(): ReactNode {
      const navigationProps = this.getNavigationUtilities();

      return (
        <div className={this.getWrapperStyles()}>
          <WrappedComponent
            {...this.props}
            {...navigationProps}
          />
        </div>
      );
    }
  };
}

/**
 * Navigation Provider Component (Class-based)
 * 
 * Replaces the functional NavigationProvider with a class-based component
 * following enterprise patterns.
 */
export class NavigationProvider extends PureComponent<{ children: ReactNode }, {}> {
  constructor(props: { children: ReactNode }) {
    super(props);
  }

  public override componentDidMount(): void {
    // Initialize navigation service
  }

  public override componentWillUnmount(): void {
    // Cleanup navigation service - destroy method doesn't exist, so we skip cleanup
    // this.navigationService.destroy?.();
  }

  /**
   * Create styles for the provider
   */
  private getProviderStyles = (): string => {
    return css`
      display: contents;
      /* Provider wrapper should be transparent */
    `;
  };

  public override render(): ReactNode {
    const { children } = this.props;

    return (
      <div className={this.getProviderStyles()}>
        {children}
      </div>
    );
  }
}

export default withNavigation;
