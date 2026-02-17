/** @jsxImportSource @emotion/react */

/**
 * Loading Overlay Component
 * 
 * A versatile loading overlay component with spinner and message display.
 */

import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ILoadingOverlayProps } from './interfaces';
import {
  createOverlayContainerStyles,
  createLoadingContentStyles,
  createSpinnerStyles,
  createMessageStyles
} from './styles';

/**
 * LoadingOverlay Component State
 */
interface ILoadingOverlayState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: any;
  isMounted?: boolean;
  isVisible: boolean;
}

/**
 * LoadingOverlay Component
 * 
 * A versatile loading overlay component that supports different sizes,
 * colors, and messages. Built using enterprise class-based pattern
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class LoadingOverlay extends BaseClassComponent<ILoadingOverlayProps, ILoadingOverlayState> {
  static displayName = 'LoadingOverlay';

  /**
   * Get initial state for component
   */
  protected override getInitialState(): Partial<ILoadingOverlayState> {
    return {
      isVisible: this.props.visible || false
    };
  }

  /**
   * Show the loading overlay
   */
  public show(): void {
    this.safeSetState({ isVisible: true });
  }

  /**
   * Hide the loading overlay
   */
  public hide(): void {
    this.safeSetState({ isVisible: false });
  }

  /**
   * Toggle the loading overlay visibility
   */
  public toggle(): void {
    this.safeSetState(prev => ({ isVisible: !prev.isVisible }));
  }

  /**
   * Check if overlay is visible
   */
  public isShowing(): boolean {
    const { visible = false } = this.props;
    const { isVisible } = this.state;
    return visible && isVisible;
  }

  /**
   * Main render method
   */
  protected override renderContent(): ReactNode {
    const {
      visible = false,
      size = 'xl',
      color,
      message,
      radius = 'md',
      blur = 0,
      backgroundColor,
      overlayColor,
      children,
      ariaLabel = 'Loading...',
      testId,
      className,
      theme,
      ...props
    } = this.props;

    const { isVisible } = this.state;
    const shouldShow = visible && isVisible;

    if (!shouldShow) {
      return null;
    }

    return (
      <div
        css={createOverlayContainerStyles(theme, shouldShow, blur, overlayColor)}
        className={className}
        data-testid={testId || 'loading-overlay'}
        role="dialog"
        aria-modal={true}
        aria-label={ariaLabel}
        {...props}
      >
        <div
          css={createLoadingContentStyles(theme, radius, backgroundColor)}
        >
          {children || (
            <>
              <div css={createSpinnerStyles(theme, size, color)} />
              {message && (
                <div css={createMessageStyles(theme, 'md')}>
                  {message}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }
}

export default LoadingOverlay;
