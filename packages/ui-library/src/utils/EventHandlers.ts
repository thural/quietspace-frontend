/**
 * Event Handlers Utility
 * 
 * Provides standardized event handling patterns for UI components
 * to eliminate duplication and ensure consistent behavior.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { MouseEvent, ChangeEvent, FocusEvent, KeyboardEvent } from 'react';

/**
 * Base event handler configuration
 */
export interface IBaseEventHandlerConfig {
  disabled?: boolean;
  loading?: boolean;
}

/**
 * Click event handler configuration
 */
export interface IClickHandlerConfig extends IBaseEventHandlerConfig {
  onClick?: (event: MouseEvent) => void;
  preventDefault?: boolean;
  stopPropagation?: boolean;
}

/**
 * Change event handler configuration
 */
export interface IChangeHandlerConfig extends IBaseEventHandlerConfig {
  onChange?: (event: ChangeEvent) => void;
  value?: any;
}

/**
 * Focus event handler configuration
 */
export interface IFocusHandlerConfig {
  onFocus?: (event: FocusEvent) => void;
  onBlur?: (event: FocusEvent) => void;
}

/**
 * Keyboard event handler configuration
 */
export interface IKeyboardHandlerConfig extends IBaseEventHandlerConfig {
  onKeyPress?: (event: KeyboardEvent) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  onKeyUp?: (event: KeyboardEvent) => void;
  targetKeys?: string[];
}

/**
 * Creates a standardized click event handler
 */
export const createClickHandler = (
  config: IClickHandlerConfig
): ((event: MouseEvent) => void) => {
  return (event: MouseEvent): void => {
    const { disabled = false, loading = false, onClick, preventDefault, stopPropagation } = config;

    // Don't handle if disabled or loading
    if (disabled || loading) {
      return;
    }

    // Prevent default if requested
    if (preventDefault) {
      event.preventDefault();
    }

    // Stop propagation if requested
    if (stopPropagation) {
      event.stopPropagation();
    }

    // Call the onClick handler if provided
    if (onClick) {
      onClick(event);
    }
  };
};

/**
 * Creates a standardized change event handler
 */
export const createChangeHandler = (
  config: IChangeHandlerConfig
): ((event: ChangeEvent) => void) => {
  return (event: ChangeEvent): void => {
    const { disabled = false, loading = false, onChange } = config;

    // Don't handle if disabled or loading
    if (disabled || loading) {
      return;
    }

    // Call the onChange handler if provided
    if (onChange) {
      onChange(event);
    }
  };
};

/**
 * Creates standardized focus event handlers
 */
export const createFocusHandlers = (
  config: IFocusHandlerConfig
): { onFocus?: (event: FocusEvent) => void; onBlur?: (event: FocusEvent) => void } => {
  const { onFocus, onBlur } = config;

  return {
    onFocus: onFocus ? (event: FocusEvent) => onFocus(event) : undefined,
    onBlur: onBlur ? (event: FocusEvent) => onBlur(event) : undefined
  };
};

/**
 * Creates a standardized keyboard event handler
 */
export const createKeyboardHandler = (
  config: IKeyboardHandlerConfig
): ((event: KeyboardEvent) => void) => {
  return (event: KeyboardEvent): void => {
    const { 
      disabled = false, 
      loading = false, 
      onKeyPress, 
      onKeyDown, 
      onKeyUp, 
      targetKeys 
    } = config;

    // Don't handle if disabled or loading
    if (disabled || loading) {
      return;
    }

    // Check if the pressed key is in the target keys
    if (targetKeys && !targetKeys.includes(event.key)) {
      return;
    }

    // Call the appropriate handler
    switch (event.type) {
      case 'keypress':
        if (onKeyPress) {
          onKeyPress(event);
        }
        break;
      case 'keydown':
        if (onKeyDown) {
          onKeyDown(event);
        }
        break;
      case 'keyup':
        if (onKeyUp) {
          onKeyUp(event);
        }
        break;
    }
  };
};

/**
 * Creates a form submission handler
 */
export const createSubmitHandler = (
  config: IClickHandlerConfig & { validate?: () => boolean }
): ((event: MouseEvent) => void) => {
  return (event: MouseEvent): void => {
    const { disabled = false, loading = false, onClick, validate, preventDefault = true } = config;

    // Don't handle if disabled or loading
    if (disabled || loading) {
      return;
    }

    // Prevent default by default for form submissions
    if (preventDefault) {
      event.preventDefault();
    }

    // Run validation if provided
    if (validate && !validate()) {
      return;
    }

    // Call the onSubmit handler
    if (onClick) {
      onClick(event);
    }
  };
};

/**
 * Creates a hover effect handler
 */
export const createHoverHandlers = (
  config: {
    onMouseEnter?: (event: MouseEvent) => void;
    onMouseLeave?: (event: MouseEvent) => void;
    disabled?: boolean;
  }
): { onMouseEnter?: (event: MouseEvent) => void; onMouseLeave?: (event: MouseEvent) => void } => {
  const { onMouseEnter, onMouseLeave, disabled = false } = config;

  return {
    onMouseEnter: disabled ? undefined : (onMouseEnter ? (event: MouseEvent) => onMouseEnter(event) : undefined),
    onMouseLeave: disabled ? undefined : (onMouseLeave ? (event: MouseEvent) => onMouseLeave(event) : undefined)
  };
};

/**
 * Common event handler factory for interactive components
 */
export const createInteractiveHandlers = (
  config: IClickHandlerConfig & IFocusHandlerConfig & {
    onMouseEnter?: (event: MouseEvent) => void;
    onMouseLeave?: (event: MouseEvent) => void;
  }
) => {
  const clickHandler = createClickHandler(config);
  const focusHandlers = createFocusHandlers(config);
  const hoverHandlers = createHoverHandlers(config);

  return {
    onClick: clickHandler,
    ...focusHandlers,
    ...hoverHandlers
  };
};
