/**
 * Data Button Component - Hybrid Architecture Implementation
 * 
 * Following hybrid component architecture principles:
 * - Extends BaseButton with Data + Retry capabilities
 * - Inherits all universal functionality from BaseButton
 * - Adds only data-specific logic and UI
 * - Uses super calls to maximize code reuse
 * 
 * Inherited from BaseButton:
 * - State: isDisabled, isHovered, isActive, isClicked, isLoading
 * - Handlers: handleClick, handleMouseEnter, handleMouseLeave, handleKeyDown
 * - CSS: getBaseClasses(), getAriaProps()
 * - Render: renderContent() base implementation
 * 
 * Added by DataButton:
 * - Data state: data, error, retryAttempt, isValidating, isValid, showValidationMessage, validationMessage
 * - Data logic: fetchData(), fetchDataWithRetry(), validation logic
 * - Data UI: loading indicators, error messages, retry indicators, validation messages
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Hybrid Component Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseButton, IBaseButtonState } from './Button.base';
import type { IBaseButtonProps } from './interfaces/IButton.base';

/**
 * Data Button Component Props - Extends Base
 * Following hybrid architecture: Extend IBaseButtonProps with data features
 */
export interface IDataButtonProps extends IBaseButtonProps {
  /** Data source URL */
  dataSource?: string;

  /** Callback when data is fetched successfully */
  onDataFetch?: (data: any) => void;

  /** Callback when data fetch fails */
  onError?: (error: Error) => void;

  /** Enable retry logic with default timer (default: false) */
  enableRetry?: boolean;

  /** Custom retry interval in ms (if present, auto-enables retry) */
  retryInterval?: number;

  /** Maximum number of retry attempts (default: 3) */
  maxRetries?: number;

  /** Callback when retry occurs */
  onRetry?: (attempt: number) => void;

  /** Validation callback (if present, enables validation) */
  onValidation?: (data: any) => boolean | string;

  /** Validation trigger timing */
  validationTrigger?: 'before-fetch' | 'after-fetch' | 'both';
}

/**
 * Data Button Component State - Extends Base
 * Following hybrid architecture: Extend IBaseButtonState with data state
 */
export interface IDataButtonState extends IBaseButtonState {
  /** Fetched data */
  data?: any;

  /** Current error */
  error?: Error | null;

  /** Current retry attempt */
  retryAttempt?: number;

  /** Whether validation is in progress */
  isValidating?: boolean;

  /** Whether current data is valid */
  isValid?: boolean;

  /** Whether to show validation message */
  showValidationMessage?: boolean;

  /** Current validation message */
  validationMessage?: string;
}

/**
 * Data Button Component - Hybrid Architecture Implementation
 * Following hybrid architecture: Extend BaseButton, not BaseClassComponent
 */
export class DataButton extends BaseButton {
  static displayName = 'DataButton';

  /**
   * Extended state - inherits base + adds data
   * Following hybrid architecture: Merge with super.getInitialState()
   */
  protected getInitialState(): Partial<IDataButtonState> {
    return {
      ...super.getInitialState(), // Reuse base state
      data: null,
      error: null,
      retryAttempt: 0,
      isValidating: false,
      isValid: true,
      showValidationMessage: false,
      validationMessage: ''
    };
  }

  /**
   * Enhanced click handler - inherits base + adds data fetching
   * Following hybrid architecture: Use super to reuse base logic
   */
  protected handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { dataSource, enableRetry, retryInterval, maxRetries = 3 } = this.props as IDataButtonProps;

    // Data fetching with retry logic
    if (dataSource) {
      this.fetchDataWithRetry();
    }

    // Reuse base click handling - implement base logic directly
    const { disabled, onClick } = this.props;
    const { isDisabled, isLoading } = this.state as IBaseButtonState;

    // Universal disabled check
    if (disabled || isDisabled || isLoading) return;

    // Universal clicked state
    this.setState({ isClicked: true } as any);
    setTimeout(() => this.setState({ isClicked: false } as any), 200);

    // Universal click handling
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Smart retry logic with configurable interval
   */
  private fetchDataWithRetry = async (): Promise<void> => {
    const { dataSource, enableRetry, retryInterval, maxRetries = 3 } = this.props as IDataButtonProps;

    if (!dataSource) return;

    // Determine if retry is enabled
    const retryEnabled = enableRetry || retryInterval !== undefined;
    if (!retryEnabled) {
      // Single fetch without retry
      await this.fetchData();
      return;
    }

    // Retry logic
    let attempt = 0;
    const interval = retryInterval || 2000; // Default 2 seconds

    while (attempt < maxRetries) {
      try {
        await this.fetchData();
        return; // Success, exit retry loop
      } catch (error) {
        attempt++;
        this.setState({
          retryAttempt: attempt,
          error: error as Error
        } as any);

        const dataProps = this.props as IDataButtonProps;
        if (dataProps.onRetry) {
          dataProps.onRetry(attempt);
        }

        if (attempt < maxRetries) {
          // Wait before retry
          await new Promise(resolve => setTimeout(resolve, interval));
        }
      }
    }
  };

  /**
   * Core data fetching
   */
  private fetchData = async (): Promise<void> => {
    const { dataSource, onDataFetch, onError } = this.props as IDataButtonProps;

    if (!dataSource) throw new Error('No data source provided');

    this.setState({ isLoading: true, error: null } as any);

    try {
      const response = await fetch(dataSource);
      const data = await response.json();

      this.setState({ data, isLoading: false } as any);

      // Post-fetch validation if configured
      const dataProps = this.props as IDataButtonProps;
      if (dataProps.onValidation && dataProps.validationTrigger !== 'before-fetch') {
        const isValid = await this.validateData();
        if (!isValid && dataProps.validationTrigger === 'both') {
          throw new Error('Post-fetch validation failed');
        }
      }

      if (onDataFetch) onDataFetch(data);
    } catch (error) {
      this.setState({ error: error as Error, isLoading: false } as any);
      if (onError) onError(error as Error);
      throw error;
    }
  };

  /**
   * Validation logic (conditional based on callback presence)
   */
  private validateData = async (): Promise<boolean> => {
    const dataProps = this.props as IDataButtonProps;
    if (!dataProps.onValidation) return true;

    this.setState({ isValidating: true } as any);

    try {
      const result = dataProps.onValidation((this.state as IDataButtonState).data);

      if (typeof result === 'boolean') {
        this.setState({
          isValid: result,
          showValidationMessage: !result,
          validationMessage: result ? '' : 'Invalid data',
          isValidating: false
        } as any);
        return result;
      } else {
        this.setState({
          isValid: false,
          showValidationMessage: true,
          validationMessage: result,
          isValidating: false
        } as any);
        return false;
      }
    } catch (error) {
      this.setState({
        isValid: false,
        showValidationMessage: true,
        validationMessage: 'Validation error',
        isValidating: false
      } as any);
      return false;
    }
  };

  /**
   * Enhanced CSS classes - inherits base + adds data state
   * Following hybrid architecture: Override getBaseClasses to add data classes
   */
  protected getBaseClasses(): string {
    const baseClasses = super.getBaseClasses(); // Reuse base classes
    const { data, error, retryAttempt, isValid, showValidationMessage } = this.state as IDataButtonState;

    const dataClasses = [
      data && 'button-has-data',
      error && 'button-error',
      (retryAttempt || 0) > 0 && 'button-retry-attempted',
      !isValid && showValidationMessage && 'button-invalid',
      isValid && !showValidationMessage && 'button-valid'
    ].filter(Boolean).join(' ');

    return `${baseClasses} ${dataClasses}`.trim();
  }

  /**
   * Enhanced render - inherits base + adds data UI
   * Following hybrid architecture: Override renderContent to add data UI
   */
  protected renderContent(): ReactNode {
    const baseRender = super.renderContent(); // Reuse base render
    const {
      isLoading,
      error,
      data,
      retryAttempt,
      isValidating,
      isValid,
      showValidationMessage,
      validationMessage
    } = this.state as IDataButtonState;

    return (
      <div className="data-button-wrapper">
        {baseRender}

        {showValidationMessage && !isValid && validationMessage && (
          <div className="button-validation-message">
            {validationMessage}
          </div>
        )}

        {error && (
          <div className="button-error-message">
            Error: {error.message}
          </div>
        )}

        {data && (
          <div className="button-data-preview">
            Data loaded: {JSON.stringify(data).substring(0, 50)}...
          </div>
        )}

        {(retryAttempt || 0) > 0 && (
          <div className="button-retry-info">
            Retry attempt: {retryAttempt}
          </div>
        )}
      </div>
    );
  }
}

export default DataButton;
