/**
 * Switch Styled Container Component
 * 
 * Enterprise container component that manages switch state and business logic.
 * Handles focus management, validation, and user interactions while keeping the
 * SwitchStyled component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import SwitchStyled, { ISwitchStyledProps } from './SwitchStyled';

/**
 * Switch Styled Container Props Interface
 */
export interface ISwitchStyledContainerProps extends Omit<ISwitchStyledProps, 'isFocused' | 'onFocus' | 'onBlur'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable focus management */
  enableFocusManagement?: boolean;
  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;
  /** Validation handler */
  onValidation?: (checked: boolean) => { isValid: boolean; error?: string };
  /** Form integration handler */
  onFormChange?: (name: string, value: boolean) => void;
  /** Field name for form integration */
  fieldName?: string;
  /** Auto-focus on mount */
  autoFocus?: boolean;
  /** Toggle animation duration */
  animationDuration?: number;
  /** Accessibility announcements */
  announceChanges?: boolean;
}

/**
 * Switch Styled Container State Interface
 */
interface ISwitchStyledContainerState {
  /** Is focused */
  isFocused: boolean;
  /** Validation error */
  validationError?: string;
  /** Is toggling */
  isToggling: boolean;
}

/**
 * Switch Styled Container Component
 * 
 * Enterprise container with comprehensive switch management:
 * - Focus management with keyboard navigation
 * - Real-time validation
 * - Form integration
 * - Analytics tracking
 * - Accessibility announcements
 * - Toggle animations
 */
export class SwitchStyledContainer extends PureComponent<ISwitchStyledContainerProps, ISwitchStyledContainerState> {
  static displayName = 'SwitchStyledContainer';

  static defaultProps: Partial<ISwitchStyledContainerProps> = {
    enableFocusManagement: true,
    autoFocus: false,
    animationDuration: 200,
    announceChanges: true
  };

  constructor(props: ISwitchStyledContainerProps) {
    super(props);
    
    this.state = {
      isFocused: false,
      validationError: undefined,
      isToggling: false
    };
  }

  /**
   * Component did mount - handle auto-focus
   */
  componentDidMount(): void {
    const { autoFocus, onAnalytics } = this.props;
    
    if (autoFocus) {
      // Auto-focus logic would be handled by the pure component
      onAnalytics?.('switch_auto_focus', { fieldName: this.props.fieldName });
    }
  }

  /**
   * Handle change with validation and analytics
   */
  private handleChange = (checked: boolean): void => {
    const { 
      enableFocusManagement,
      onValidation,
      onChange,
      onFormChange,
      fieldName,
      onAnalytics,
      announceChanges,
      animationDuration
    } = this.props;

    // Analytics tracking
    onAnalytics?.('switch_change_start', { 
      fieldName,
      checked,
      timestamp: Date.now()
    });

    // Validation
    let validationError: string | undefined;
    if (onValidation) {
      const validationResult = onValidation(checked);
      validationError = validationResult.isValid ? undefined : validationResult.error;
    }

    // Form integration
    if (onFormChange && fieldName) {
      onFormChange(fieldName, checked);
    }

    // Accessibility announcements
    if (announceChanges) {
      this.announceChange(checked);
    }

    // Handle toggle animation
    if (animationDuration && animationDuration > 0) {
      this.setState({ isToggling: true });
      
      setTimeout(() => {
        this.setState({ 
          isToggling: false,
          validationError 
        });
        
        if (onChange) {
          onChange(checked);
        }
        
        onAnalytics?.('switch_change_complete', { 
          fieldName,
          checked,
          validationError: !!validationError
        });
      }, animationDuration);
    } else {
      // Immediate change
      this.setState({ validationError });
      
      if (onChange) {
        onChange(checked);
      }
      
      onAnalytics?.('switch_change_complete', { 
        fieldName,
        checked,
        validationError: !!validationError
      });
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (): void => {
    const { enableFocusManagement, onAnalytics, fieldName } = this.props;
    
    if (enableFocusManagement) {
      this.setState({ isFocused: true });
      onAnalytics?.('switch_focus', { fieldName });
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (): void => {
    const { enableFocusManagement, onAnalytics, fieldName } = this.props;
    
    if (enableFocusManagement) {
      this.setState({ isFocused: false });
      onAnalytics?.('switch_blur', { fieldName });
    }
  };

  /**
   * Announce change for screen readers
   */
  private announceChange = (checked: boolean): void => {
    const { fieldName } = this.props;
    
    // Create announcement for screen readers
    const announcement = `${fieldName || 'Switch'} ${checked ? 'enabled' : 'disabled'}`;
    
    // Use aria-live region for announcements
    const announcementElement = document.createElement('div');
    announcementElement.setAttribute('aria-live', 'polite');
    announcementElement.setAttribute('aria-atomic', 'true');
    announcementElement.className = 'sr-only';
    announcementElement.textContent = announcement;
    
    document.body.appendChild(announcementElement);
    
    // Remove announcement after it's read
    setTimeout(() => {
      document.body.removeChild(announcementElement);
    }, 1000);
  };

  /**
   * Get current error state
   */
  public getErrorState = () => {
    return {
      hasError: !!this.state.validationError,
      error: this.state.validationError,
      isFocused: this.state.isFocused,
      isToggling: this.state.isToggling
    };
  };

  /**
   * Toggle switch programmatically
   */
  public toggle = (): void => {
    const { checked = false, onChange } = this.props;
    this.handleChange(!checked);
  };

  /**
   * Set switch state programmatically
   */
  public setChecked = (checked: boolean): void => {
    this.setState({ validationError: undefined });
    
    const { onChange } = this.props;
    if (onChange) {
      onChange(checked);
    }
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const { theme, ...restProps } = this.props;
    const { isFocused, validationError, isToggling } = this.state;

    if (!theme) {
      throw new Error('SwitchStyledContainer requires a theme prop');
    }

    return (
      <SwitchStyled
        {...restProps}
        theme={theme}
        isFocused={isFocused}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onChange={this.handleChange}
        disabled={restProps.disabled || isToggling}
      />
    );
  }
}

export default SwitchStyledContainer;
