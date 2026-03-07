
import { PureComponent, ReactNode } from 'react';
import { ILoadingSpinnerProps } from './interfaces';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  loadingSpinnerContainerStyles,
  loadingSpinnerStyles,
  loadingSpinnerLabelStyles,
  loadingSpinnerDotsContainerStyles,
  loadingSpinnerDotStyles,
  spinKeyframes,
  pulseKeyframes,
  bounceKeyframes,
  dotsKeyframes
} from './styles';

/**
 * LoadingSpinner Component
 * 
 * Enterprise-grade loading spinner component with multiple animation types,
 * size variants, color options, and accessibility features. Follows decoupled
 * architecture with clean separation of interfaces, styles, and component logic.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class LoadingSpinner extends PureComponent<ILoadingSpinnerProps> {
  static defaultProps: Partial<ILoadingSpinnerProps> = {
    visible: true,
    size: 'medium',
    color: 'primary',
    animation: 'spin',
    duration: 1000,
    showLabel: false,
    labelPosition: 'bottom',
    center: true,
    backdrop: false,
    fullscreen: false,
    role: 'status',
    ariaLabel: 'Loading'
  };

  /**
   * Handle loading start callback
   */
  override componentDidMount() {
    const { visible, onLoadingStart } = this.props;

    if (visible && onLoadingStart) {
      onLoadingStart();
    }
  }

  /**
   * Handle loading complete callback
   */
  override componentDidUpdate(prevProps: ILoadingSpinnerProps) {
    const { visible, onLoadingComplete } = this.props;

    if (prevProps.visible && !visible && onLoadingComplete) {
      onLoadingComplete();
    }

    if (!prevProps.visible && visible && this.props.onLoadingStart) {
      this.props.onLoadingStart();
    }
  }

  /**
   * Render spinner dots (for dots animation)
   */
  private renderDots = (theme?: ThemeTokens) => {
    return (
      <div css={loadingSpinnerDotsContainerStyles(theme)}>
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            css={loadingSpinnerDotStyles(theme, {
              color: this.props.customColor,
              size: this.props.customSize,
              delay: index * 0.2
            })}
          />
        ))}
      </div>
    );
  };

  /**
   * Render spinner element
   */
  private renderSpinner = (theme?: ThemeTokens) => {
    const { animation, customSize, customColor, duration, size, color } = this.props;

    if (animation === 'dots') {
      return this.renderDots(theme);
    }

    return (
      <div
        css={loadingSpinnerStyles(theme, {
          size: customSize || size,
          color: customColor || color,
          animation,
          duration: duration ? duration / 1000 : 1
        })}
        aria-hidden="true"
      />
    );
  };

  /**
   * Render label
   */
  private renderLabel = (theme?: ThemeTokens) => {
    const { showLabel, label, labelClassName } = this.props;

    if (!showLabel && !label) {
      return null;
    }

    return (
      <span css={loadingSpinnerLabelStyles(theme)} className={labelClassName}>
        {label || 'Loading...'}
      </span>
    );
  };

  public override render(): ReactNode {
    const theme = undefined; // Theme will be passed through CSS prop context
    const {
      visible,
      center,
      fullscreen,
      backdrop,
      backdropOpacity,
      labelPosition,
      containerClassName,
      spinnerClassName,
      testId,
      ariaLabel,
      role
    } = this.props;

    if (!visible) {
      return null;
    }

    return (
      <div
        css={loadingSpinnerContainerStyles(theme, {
          center,
          fullscreen,
          backdrop,
          backdropOpacity,
          labelPosition
        })}
        className={containerClassName}
        data-testid={testId}
        role={role}
        aria-label={ariaLabel}
        aria-live="polite"
      >
        <div className={spinnerClassName}>
          {this.renderSpinner(theme)}
        </div>
        {this.renderLabel(theme)}
      </div>
    );
  }
}

export default LoadingSpinner;
