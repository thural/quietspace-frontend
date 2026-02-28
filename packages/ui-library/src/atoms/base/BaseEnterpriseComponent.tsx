/**
 * Base Enterprise Component
 * 
 * Consolidates common patterns across all enterprise components to eliminate DRY violations.
 * Provides theme validation, size utilities, and common lifecycle methods.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - DRY Principle Implementation
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import { SizeUtils } from '../utils/SizeUtils';
import { ThemeValidator } from '../../molecules/validation/ThemeValidator';
import { DefaultPropsFactory } from '../props/DefaultPropsFactory';

/**
 * Base Props Interface for Enterprise Components
 */
export interface IBaseEnterpriseProps {
  /** Theme tokens for styling */
  theme?: ThemeTokens;

  /** Component variant */
  variant?: string;

  /** Component size */
  size?: ComponentSize;

  /** Additional CSS class name */
  className?: string;

  /** Test ID for testing */
  testId?: string;
}

/**
 * Base State Interface for Enterprise Components
 */
export interface IBaseEnterpriseState {
  /** Whether component has error */
  hasError?: boolean;

  /** Error details if any */
  error?: Error | null;

  /** Additional error information */
  errorInfo?: any;

  /** Whether component is mounted */
  mounted: boolean;
}

/**
 * Base Enterprise Component Class
 * 
 * Provides common functionality for all enterprise components:
 * - Theme validation and access
 * - Size utilities
 * - Common lifecycle methods
 * - Error handling
 * - Default props generation
 */
export abstract class BaseEnterpriseComponent<
  P extends IBaseEnterpriseProps = IBaseEnterpriseProps,
  S extends IBaseEnterpriseState = IBaseEnterpriseState
> extends PureComponent<P, S> {

  /**
   * Get theme tokens with validation
   * @returns {ThemeTokens} Theme tokens object
   * @throws {Error} If theme is not provided
   */
  protected getTheme = (): ThemeTokens => {
    ThemeValidator.validateTheme(this.props.theme, this.constructor.name);
    return this.props.theme!;
  };

  /**
   * Get size value with fallback
   * @param {ComponentSize} size - Size input
   * @returns {string} Size value
   */
  protected getSizeValue = (size?: ComponentSize): string => {
    return SizeUtils.getSize(size || this.props.size);
  };

  /**
   * Get spacing value based on size
   * @param {ComponentSize} size - Size input
   * @returns {string} Spacing value
   */
  protected getSpacingValue = (size?: ComponentSize): string => {
    return SizeUtils.getSpacing(size || this.props.size);
  };

  /**
   * Validate component props
   * Override in subclasses for specific validation
   * @throws {Error} When required props are missing or invalid
   */
  protected abstract validateProps(): void;

  /**
   * Called after component mounts
   * Override in subclasses for specific mount logic
   */
  protected abstract onComponentMounted(): void;

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    this.validateProps();
    this.setState({ mounted: true });
    this.onComponentMounted();
  }

  /**
   * Component will unmount lifecycle
   */
  public componentWillUnmount(): void {
    this.setState({ mounted: false });
  }

  /**
   * Handle component errors
   * @param {Error} error - Error object
   * @param {any} errorInfo - Additional error information
   */
  public componentDidCatch(error: Error, errorInfo: any): void {
    this.setState({
      hasError: true,
      error,
      errorInfo
    });
  }

  /**
   * Generate default props for component
   * @param {Partial<T>} overrides - Props to override defaults
   * @returns {Partial<T>} Default props
   */
  protected static generateDefaultProps<T extends IBaseEnterpriseProps>(
    overrides: Partial<T> = {}
  ): Partial<T> {
    return DefaultPropsFactory.createComponentDefaults<T>(overrides);
  }

  /**
   * Create CSS class name from props
   * @param {string[]} additionalClasses - Additional class names
   * @returns {string} Combined class name
   */
  protected createClassName = (...additionalClasses: string[]): string => {
    const { className } = this.props;
    const baseClass = this.constructor.name.toLowerCase();
    const classes = [baseClass, ...additionalClasses];

    if (className) {
      classes.push(className);
    }

    return classes.join(' ');
  };

  /**
   * Get test ID with fallback
   * @returns {string} Test ID
   */
  protected getTestId = (): string => {
    return this.props.testId || this.constructor.name.toLowerCase();
  };

  /**
   * Render error state
   * Override in subclasses for custom error rendering
   * @returns {ReactNode} Error component
   */
  protected renderError(): ReactNode {
    const { error } = this.state;

    return (
      <div className={this.createClassName('error')}>
        <h3>Component Error</h3>
        <p>{error?.message || 'An unknown error occurred'}</p>
      </div>
    );
  }

  /**
   * Main render method with error handling
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const { hasError } = this.state;

    if (hasError) {
      return this.renderError();
    }

    return this.renderContent();
  }

  /**
   * Render component content
   * Must be implemented by subclasses
   * @returns {ReactNode} Component content
   */
  protected abstract renderContent(): ReactNode;
}

export default BaseEnterpriseComponent;
