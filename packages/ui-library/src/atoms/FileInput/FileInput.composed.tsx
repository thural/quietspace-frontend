/**
 * Composed FileInput Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (Container, Button)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Container from '../Container/Container';
import Button from '../Button/Button';

/**
 * Composed FileInput component props interface
 */
export interface IComposedFileInputProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onChange'> {
  /** Current selected file */
  value?: File | null;

  /** Change handler */
  onChange?: (file: File | FileList | null) => void;

  /** Placeholder text */
  placeholder?: string;

  /** Accepted file types */
  accept?: string;

  /** Disabled state */
  disabled?: boolean;

  /** Multiple file selection */
  multiple?: boolean;

  /** Size variant */
  size?: ComponentSize;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Composed FileInput Component State
 */
interface IComposedFileInputState {
  /** Whether component has error */
  hasError?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Composed FileInput Component - Forward Ref Wrapper
 */
const ComposedFileInput = forwardRef<HTMLDivElement, IComposedFileInputProps>(
  (props, ref) => {
    return <ComposedFileInputComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Composed FileInput Component Class
 * 
 * Demonstrates atomic composition by using Container and Button atoms
 * instead of implementing everything in one large component.
 */
class ComposedFileInputComponent extends PureComponent<IComposedFileInputProps, IComposedFileInputState> {
  static displayName = 'ComposedFileInput';

  static defaultProps: Partial<IComposedFileInputProps> = {
    value: null,
    placeholder: 'Choose file',
    disabled: false,
    multiple: false,
    size: 'md',
    className: '',
    testId: 'composed-fileinput'
  };

  private fileInputRef = React.createRef<HTMLInputElement>();

  constructor(props: IComposedFileInputProps) {
    super(props);

    this.state = {
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  componentDidMount(): void {
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('FileInput component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('FileInput component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from ComponentSize
   * @param {ComponentSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ComponentSize): string => {
    const sizeMap: Record<ComponentSize, string> = {
      xs: 'sm',
      sm: 'sm',
      md: 'md',
      lg: 'lg',
      xl: 'lg'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Gets container styles
   * @returns {React.CSSProperties} Container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const theme = this.getTheme();

    return {
      position: 'relative',
      display: 'inline-block',
      width: '100%'
    };
  };

  /**
   * Gets hidden input styles
   * @returns {React.CSSProperties} Hidden input styles
   */
  private getHiddenInputStyles = (): React.CSSProperties => {
    return {
      position: 'absolute',
      opacity: 0,
      width: '100%',
      height: '100%',
      cursor: 'pointer',
      top: 0,
      left: 0
    };
  };

  /**
   * Handles file selection events
   * @param {ChangeEvent} event - File input change event
   */
  private handleFileSelect = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange, multiple } = this.props;

    if (onChange) {
      const files = event.target.files;
      if (multiple) {
        onChange(files);
      } else {
        onChange(files && files[0]);
      }
    }
  };

  /**
   * Handles button click to trigger file input
   */
  private handleButtonClick = (): void => {
    this.fileInputRef.current?.click();
  };

  /**
   * Renders hidden file input
   * @returns {ReactNode} Hidden input element
   */
  private renderHiddenInput = (): ReactNode => {
    const { accept, disabled, multiple } = this.props;

    return (
      <input
        ref={this.fileInputRef}
        type="file"
        style={this.getHiddenInputStyles()}
        onChange={this.handleFileSelect}
        accept={accept}
        disabled={disabled}
        multiple={multiple}
      />
    );
  };

  /**
   * Renders visible button
   * @returns {ReactNode} Button element
   */
  private renderButton = (): ReactNode => {
    const { value, placeholder = 'Choose file', disabled, size } = this.props;

    const buttonText = value ? value.name : placeholder;

    return (
      <Button
        variant="secondary"
        size={size}
        disabled={disabled}
        onClick={this.handleButtonClick}
        theme={this.getTheme()}
      >
        {buttonText}
      </Button>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered FileInput element
   */
  public render(): React.ReactNode {
    const {
      className = '',
      testId = 'composed-fileinput',
      theme,
      ...rest
    } = this.props;

    return (
      <div
        ref={this.props.forwardedRef}
        className={cx('composed-fileinput', className)}
        style={this.getContainerStyles()}
        data-testid={testId}
      >
        {this.renderHiddenInput()}
        {this.renderButton()}
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedFileInput.displayName = 'ComposedFileInput';

export default ComposedFileInput;
export { ComposedFileInput as FileInput };
