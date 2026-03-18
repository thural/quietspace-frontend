/**
 * Skeleton RSD Component
 *
 * React Strict DOM implementation of Skeleton component with comprehensive functionality.
 * Provides accessible skeleton loading states with validation, analytics, and enterprise features.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React, { ChangeEvent, FocusEvent } from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseSkeletonProps, SkeletonVariant, SkeletonSize, SkeletonShape, SkeletonAnimation, SkeletonLoadingState } from './interfaces/ISkeleton.base';
import { skeletonStyles } from './Skeleton.rsd.styles';

/**
 * Skeleton RSD Component State
 */
interface ISkeletonRsdState extends IBaseComponentState {
  isLoading: boolean;
  isReady: boolean;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
  mounted: boolean;
  loadingState: SkeletonLoadingState;
}

/**
 * Skeleton RSD Component Props
 */
interface ISkeletonRsdProps extends IBaseSkeletonProps {
  // Inherits all props from IBaseSkeletonProps
}

/**
 * Skeleton RSD Component
 * 
 * Multiplatform skeleton using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Skeleton extends BaseClassComponent<ISkeletonRsdProps, ISkeletonRsdState> {
  static displayName = 'Skeleton';

  private skeletonRef = React.createRef<HTMLDivElement>();

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ISkeletonRsdState> {
    return {
      isLoading: false,
      isReady: false,
      hasError: false,
      isValid: true,
      validationTriggered: false,
      mounted: false,
      loadingState: 'loading',
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    const { onAnalytics, name, loading = true } = this.props;

    this.setState({ 
      mounted: true,
      isLoading: loading,
      loadingState: loading ? 'loading' : 'ready'
    });

    if (onAnalytics) {
      onAnalytics('skeleton_mount', {
        timestamp: new Date(),
        loading,
        fieldName: name,
        action: 'mounted',
      });
    }

    this.validateSkeleton(loading);
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: ISkeletonRsdProps): void {
    const { loading, onValidation, onAnalytics, name } = this.props;
    const { loading: prevLoading } = prevProps;

    // Update loading state when loading prop changes
    if (loading !== prevLoading) {
      this.setState({
        isLoading: loading || false,
        isReady: !loading,
        loadingState: loading ? 'loading' : 'ready'
      });

      // Track analytics when loading state changes
      if (onAnalytics) {
        onAnalytics('skeleton_loading_change', {
          timestamp: new Date(),
          loading,
          fieldName: name,
          action: 'loading_change',
        });
      }
    }

    // Validate when loading changes
    if (loading !== prevLoading && onValidation) {
      this.validateSkeleton(loading || false);
    }
  }

  /**
   * Validate skeleton
   */
  private validateSkeleton = (loading: boolean): void => {
    const { onValidation, onFormChange, name } = this.props;

    if (onValidation) {
      const validation = onValidation({ loading });

      this.setState({
        isValid: validation.isValid,
        hasError: validation.hasError || !validation.isValid,
        errorMessage: validation.error,
        validationTriggered: true,
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, { loading });
      }
    }
  };

  /**
   * Handle click event
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { onClick, onAnalytics, name, clickAnimation, preventDefault, stopPropagation } = this.props;

    // Handle interaction config
    if (preventDefault) {
      event.preventDefault();
    }
    if (stopPropagation) {
      event.stopPropagation();
    }

    // Handle click animation
    if (clickAnimation && clickAnimation !== 'none') {
      this.animateClick(clickAnimation);
    }

    // Call base handler
    if (onClick) {
      onClick(event);
    }

    // Analytics tracking
    if (onAnalytics) {
      onAnalytics('skeleton_click', {
        timestamp: new Date(),
        loading: this.state.isLoading,
        fieldName: name,
        action: 'clicked',
      });
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (event: FocusEvent<HTMLDivElement>): void => {
    const { enableFocusManagement, onAnalytics, name, onFocus } = this.props;

    if (enableFocusManagement) {
      // Focus management logic would go here
      if (onAnalytics) {
        onAnalytics('skeleton_focus', {
          timestamp: new Date(),
          loading: this.state.isLoading,
          fieldName: name,
          action: 'focused',
        });
      }
    }

    // Call base handler if exists
    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: FocusEvent<HTMLDivElement>): void => {
    const { enableFocusManagement, onAnalytics, name, onBlur } = this.props;

    if (enableFocusManagement) {
      // Focus management logic would go here
      if (onAnalytics) {
        onAnalytics('skeleton_blur', {
          timestamp: new Date(),
          loading: this.state.isLoading,
          fieldName: name,
          action: 'blurred',
        });
      }
    }

    // Call base handler if exists
    if (onBlur) {
      onBlur(event);
    }
  };

  /**
   * Animate click
   */
  private animateClick = (animation: string): void => {
    const element = this.skeletonRef.current;

    if (element) {
      element.classList.add(`skeleton--${animation}`);
      setTimeout(() => {
        element.classList.remove(`skeleton--${animation}`);
      }, 300);
    }
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { 
      disabled, 
      shape = 'rectangular',
      size,
      variant = 'default',
      animation = 'pulse',
      width,
      height,
      loading = true
    } = this.props;
    const { hasError, loadingState } = this.state;

    const baseStyles = skeletonStyles.skeletonContainer;
    const shapeStyles = this.getShapeStyles(shape);
    const sizeStyles = this.getSizeStyles(size);
    const variantStyles = this.getVariantStyles(variant);
    const animationStyles = this.getAnimationStyles(animation);
    const stateStyles = this.getStateStyles(loadingState);
    const dimensionStyles = {
      ...(width && { width: typeof width === 'number' ? `${width}px` : width }),
      ...(height && { height: typeof height === 'number' ? `${height}px` : height }),
    };
    const disabledStyles = {
      ...(disabled && { opacity: 0.6, pointerEvents: 'none' }),
    };

    return {
      ...baseStyles,
      ...shapeStyles,
      ...sizeStyles,
      ...variantStyles,
      ...animationStyles,
      ...stateStyles,
      ...dimensionStyles,
      ...disabledStyles,
      display: loading ? 'inline-block' : 'none',
    };
  };

  /**
   * Get shape-specific styles
   */
  private getShapeStyles = (shape: SkeletonShape) => {
    switch (shape) {
      case 'text': return skeletonStyles.skeletonText;
      case 'circular': 
      case 'circle': return skeletonStyles.skeletonCircular;
      case 'rectangular': 
      case 'rect': return skeletonStyles.skeletonRectangular;
      case 'rounded': return skeletonStyles.skeletonRounded;
      case 'square': return skeletonStyles.skeletonSquare;
      case 'pill': return skeletonStyles.skeletonPill;
      case 'avatar': return skeletonStyles.skeletonAvatar;
      case 'image': return skeletonStyles.skeletonImage;
      case 'button': return skeletonStyles.skeletonButton;
      case 'input': return skeletonStyles.skeletonInput;
      case 'card': return skeletonStyles.skeletonCard;
      case 'list': return skeletonStyles.skeletonList;
      case 'table': return skeletonStyles.skeletonTable;
      default: return {};
    }
  };

  /**
   * Get size-specific styles
   */
  private getSizeStyles = (size?: SkeletonSize) => {
    if (!size) return {};

    switch (size) {
      case 'xs': return skeletonStyles.skeletonXs;
      case 'sm': return skeletonStyles.skeletonSm;
      case 'md': return skeletonStyles.skeletonMd;
      case 'lg': return skeletonStyles.skeletonLg;
      case 'xl': return skeletonStyles.skeletonXl;
      default: return {};
    }
  };

  /**
   * Get variant-specific styles
   */
  private getVariantStyles = (variant: SkeletonVariant) => {
    switch (variant) {
      case 'default': return skeletonStyles.skeletonDefault;
      case 'primary': return skeletonStyles.skeletonPrimary;
      case 'secondary': return skeletonStyles.skeletonSecondary;
      case 'success': return skeletonStyles.skeletonSuccess;
      case 'warning': return skeletonStyles.skeletonWarning;
      case 'error': return skeletonStyles.skeletonError;
      case 'info': return skeletonStyles.skeletonInfo;
      default: return {};
    }
  };

  /**
   * Get animation-specific styles
   */
  private getAnimationStyles = (animation: SkeletonAnimation) => {
    switch (animation) {
      case 'pulse': return skeletonStyles.skeletonPulse;
      case 'wave': return skeletonStyles.skeletonWave;
      case 'fade': return skeletonStyles.skeletonFade;
      case 'shimmer': return skeletonStyles.skeletonShimmer;
      case 'blink': return skeletonStyles.skeletonBlink;
      case 'slide': return skeletonStyles.skeletonSlide;
      case 'rotate': return skeletonStyles.skeletonRotate;
      case 'scale': return skeletonStyles.skeletonScale;
      case 'none': return skeletonStyles.skeletonNone;
      default: return {};
    }
  };

  /**
   * Get state-specific styles
   */
  private getStateStyles = (loadingState: SkeletonLoadingState) => {
    switch (loadingState) {
      case 'loading': return skeletonStyles.skeletonLoading;
      case 'ready': return skeletonStyles.skeletonReady;
      case 'error': return skeletonStyles.skeletonError;
      case 'success': return skeletonStyles.skeletonSuccess;
      default: return {};
    }
  };

  /**
   * Render text skeleton
   */
  private renderTextSkeleton = (): React.ReactNode => {
    const { rows = 3, size = 'md' } = this.props;
    const sizeStyles = this.getTextSizeStyles(size);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5em' }}>
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            style={{
              ...skeletonStyles.skeletonParagraphLine,
              ...sizeStyles,
              ...(index === rows - 1 && { width: '60%' }),
            }}
          />
        ))}
      </div>
    );
  };

  /**
   * Get text size styles
   */
  private getTextSizeStyles = (size?: SkeletonSize) => {
    switch (size) {
      case 'xs': return skeletonStyles.skeletonTextXs;
      case 'sm': return skeletonStyles.skeletonTextSm;
      case 'md': return skeletonStyles.skeletonTextMd;
      case 'lg': return skeletonStyles.skeletonTextLg;
      case 'xl': return skeletonStyles.skeletonTextXl;
      default: return skeletonStyles.skeletonTextMd;
    }
  };

  /**
   * Render paragraph skeleton
   */
  private renderParagraphSkeleton = (): React.ReactNode => {
    const { title = true, titleWidth = '40%', paragraphLines = 3, size = 'md' } = this.props;
    const sizeStyles = this.getTextSizeStyles(size);

    return (
      <div style={skeletonStyles.skeletonParagraph}>
        {title && (
          <div
            style={{
              ...skeletonStyles.skeletonTitle,
              ...sizeStyles,
              width: typeof titleWidth === 'number' ? `${titleWidth}px` : titleWidth,
            }}
          />
        )}
        {Array.from({ length: paragraphLines }).map((_, index) => (
          <div
            key={index}
            style={{
              ...skeletonStyles.skeletonParagraphLine,
              ...sizeStyles,
              ...(index === paragraphLines - 1 && skeletonStyles.skeletonParagraphLineLast),
            }}
          />
        ))}
      </div>
    );
  };

  /**
   * Render avatar skeleton
   */
  private renderAvatarSkeleton = (): React.ReactNode => {
    const { avatarSize = 40, children, size = 'md' } = this.props;
    const dimensionStyles = {
      width: typeof avatarSize === 'number' ? `${avatarSize}px` : avatarSize,
      height: typeof avatarSize === 'number' ? `${avatarSize}px` : avatarSize,
    };

    if (children) {
      return (
        <div style={skeletonStyles.skeletonAvatarWithText}>
          <div
            style={{
              ...skeletonStyles.skeletonAvatar,
              ...dimensionStyles,
            }}
          />
          <div style={skeletonStyles.skeletonAvatarText}>
            {this.renderTextSkeleton()}
          </div>
        </div>
      );
    }

    return (
      <div
        style={{
          ...skeletonStyles.skeletonAvatar,
          ...dimensionStyles,
          ...this.getSizeStyles(size),
        }}
      />
    );
  };

  /**
   * Render card skeleton
   */
  private renderCardSkeleton = (): React.ReactNode => {
    const { avatar = true, title = true, paragraph = true, paragraphLines = 3 } = this.props;

    return (
      <div style={skeletonStyles.skeletonCard}>
        {avatar && (
          <div style={skeletonStyles.skeletonCardHeader}>
            {this.renderAvatarSkeleton()}
          </div>
        )}
        <div style={skeletonStyles.skeletonCardContent}>
          {title && <div style={skeletonStyles.skeletonTitle} />}
          {paragraph && this.renderParagraphSkeleton()}
        </div>
      </div>
    );
  };

  /**
   * Render list skeleton
   */
  private renderListSkeleton = (): React.ReactNode => {
    const { rows = 3, avatar = true } = this.props;

    return (
      <div style={skeletonStyles.skeletonList}>
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} style={skeletonStyles.skeletonListItem}>
            {avatar && (
              <div style={skeletonStyles.skeletonAvatar} />
            )}
            <div style={{ flex: 1 }}>
              {this.renderTextSkeleton()}
            </div>
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render table skeleton
   */
  private renderTableSkeleton = (): React.ReactNode => {
    const { rows = 3, columns = 4 } = this.props;

    return (
      <div style={skeletonStyles.skeletonTable}>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} style={skeletonStyles.skeletonTableRow}>
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div key={colIndex} style={skeletonStyles.skeletonTableCell} />
            ))}
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render shimmer overlay
   */
  private renderShimmerOverlay = (): React.ReactNode => {
    const { animation = 'pulse' } = this.props;

    if (animation === 'shimmer') {
      return <div style={skeletonStyles.skeletonShimmerOverlay} />;
    }

    return null;
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <div style={skeletonStyles.skeletonLoading} data-testid={testId}>
        <div style={skeletonStyles.skeletonContainer} />
      </div>
    );
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ISkeletonRsdState> {
    return {
      hasError: true,
      loadingState: 'error',
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    console.error('Skeleton component error:', error, errorInfo);
    this.setState({
      hasError: true,
      loadingState: 'error',
    });
  }

  /**
   * Render error fallback
   */
  protected renderErrorFallback = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <div
        style={{
          padding: '8px',
          border: '1px solid #dc3545',
          borderRadius: '4px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          fontSize: '12px',
        }}
        data-testid={testId}
      >
        Skeleton Error
      </div>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError, loadingState } = this.state;
    const { 
      className, 
      testId, 
      style,
      shape = 'rectangular',
      loading = true,
      paragraph,
      avatar,
      children,
      enableFocusManagement 
    } = this.props;

    if (hasError) {
      return this.renderErrorFallback();
    }

    const { mounted } = this.state;

    if (!mounted) {
      return this.renderLoading();
    }

    // Don't render if not loading
    if (!loading) {
      return null;
    }

    const containerStyles = this.getContainerStyles();

    return (
      <div 
        ref={this.skeletonRef}
        style={{ ...containerStyles, ...style }}
        className={className}
        data-testid={testId}
        onClick={this.handleClick}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        role="status"
        aria-label={this.props.label || 'Loading content'}
        aria-busy={loading}
      >
        {/* Render specific skeleton shapes */}
        {shape === 'text' && this.renderTextSkeleton()}
        {shape === 'paragraph' && this.renderParagraphSkeleton()}
        {shape === 'avatar' && this.renderAvatarSkeleton()}
        {shape === 'card' && this.renderCardSkeleton()}
        {shape === 'list' && this.renderListSkeleton()}
        {shape === 'table' && this.renderTableSkeleton()}
        
        {/* Render children if provided */}
        {children && (
          <div style={{ position: 'relative' }}>
            {children}
          </div>
        )}
        
        {/* Shimmer overlay for shimmer animation */}
        {this.renderShimmerOverlay()}
        
        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <div style={skeletonStyles.skeletonFocusIndicator} />
        )}
        
        {/* Accessibility Announcements */}
        <div 
          style={skeletonStyles.skeletonSrOnly} 
          role="status" 
          aria-live="polite"
        >
          {this.state.hasError && this.state.errorMessage && `Error: ${this.state.errorMessage}`}
        </div>
      </div>
    );
  }
}

export default Skeleton;
