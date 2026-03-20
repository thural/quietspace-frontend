/**
 * Skeleton Native Component
 *
 * React Native + Unistyles implementation of Skeleton component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
} from 'react-native';
import { StyleSheet as Unistyles } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseSkeletonProps, SkeletonVariant, SkeletonSize, SkeletonShape, SkeletonAnimation, SkeletonLoadingState } from './interfaces/ISkeleton.base';
import { 
  skeletonNativeStyles, 
  getSkeletonContainerStyles,
  getSkeletonSizeStyles,
  getSkeletonVariantStyles,
  getSkeletonShapeStyles,
  getSkeletonAnimationStyles,
  getSkeletonStateStyles,
  getSkeletonTextSizeStyles,
  getSkeletonDimensionStyles
} from './Skeleton.native.styles';

/**
 * Native Skeleton Component Props
 * Extends IBaseSkeletonProps for React Native platform
 */
export interface ISkeletonNativeProps extends IBaseSkeletonProps {
  // Inherits ALL functionality from IBaseSkeletonProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Skeleton Component State
 */
interface ISkeletonNativeState extends IBaseComponentState {
  isLoading: boolean;
  isReady: boolean;
  animatedValue: Animated.Value;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
  mounted: boolean;
  loadingState: SkeletonLoadingState;
}

/**
 * Skeleton Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Skeleton extends BaseClassComponent<ISkeletonNativeProps, ISkeletonNativeState> {
  static displayName = 'Skeleton';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ISkeletonNativeState> {
    return {
      isLoading: false,
      isReady: false,
      animatedValue: new Animated.Value(1),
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
  componentDidUpdate(prevProps: ISkeletonNativeProps): void {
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
  private handleClick = (): void => {
    const { onClick, onAnalytics, name, clickAnimation } = this.props;

    // Handle click animation
    if (clickAnimation && clickAnimation !== 'none') {
      this.animateClick(clickAnimation);
    }

    // Call base handler
    if (onClick) {
      onClick({} as any);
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
   * Animate click
   */
  private animateClick = (animation: string): void => {
    // Simple animation for click
    Animated.sequence([
      Animated.timing(this.state.animatedValue, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(this.state.animatedValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ISkeletonNativeState> {
    return {
      hasError: true,
      loadingState: 'error',
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    this.setState({
      hasError: true,
      loadingState: 'error',
    });
  }

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { 
      disabled = false,
      shape = 'rectangular',
      size,
      variant = 'default',
      animation = 'pulse',
      width,
      height,
      loading = true
    } = this.props;
    const { hasError, loadingState } = this.state;

    const containerStyles = getSkeletonContainerStyles(disabled);
    const shapeStyles = getSkeletonShapeStyles(shape);
    const sizeStyles = getSkeletonSizeStyles(size);
    const variantStyles = getSkeletonVariantStyles(variant);
    const animationStyles = getSkeletonAnimationStyles(animation);
    const stateStyles = getSkeletonStateStyles(loadingState);
    const dimensionStyles = getSkeletonDimensionStyles(width, height);

    return {
      ...skeletonNativeStyles.skeletonContainer,
      ...containerStyles,
      ...shapeStyles,
      ...sizeStyles,
      ...variantStyles,
      ...animationStyles,
      ...stateStyles,
      ...dimensionStyles,
      display: loading ? 'flex' : 'none',
    };
  };

  /**
   * Render text skeleton
   */
  private renderTextSkeleton = (): React.ReactNode => {
    const { rows = 3, size = 'md' } = this.props;
    const sizeStyles = getSkeletonTextSizeStyles(size);

    return (
      <View style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {Array.from({ length: rows }).map((_, index) => (
          <Animated.View
            key={index}
            style={[
              skeletonNativeStyles.skeletonParagraphLine,
              sizeStyles,
              {
                opacity: this.state.animatedValue,
                ...(index === rows - 1 && { width: '60%' }),
              },
            ]}
          />
        ))}
      </View>
    );
  };

  /**
   * Render paragraph skeleton
   */
  private renderParagraphSkeleton = (): React.ReactNode => {
    const { title = true, titleWidth = '40%', paragraphLines = 3, size = 'md' } = this.props;
    const sizeStyles = getSkeletonTextSizeStyles(size);

    return (
      <View style={skeletonNativeStyles.skeletonParagraph}>
        {title && (
          <Animated.View
            style={[
              skeletonNativeStyles.skeletonTitle,
              sizeStyles,
              {
                opacity: this.state.animatedValue,
                width: typeof titleWidth === 'number' ? titleWidth : (parseInt(titleWidth as string) || 40) + '%',
              },
            ]}
          />
        )}
        {Array.from({ length: paragraphLines }).map((_, index) => (
          <Animated.View
            key={index}
            style={[
              skeletonNativeStyles.skeletonParagraphLine,
              sizeStyles,
              {
                opacity: this.state.animatedValue,
                ...(index === paragraphLines - 1 && { width: '60%' }),
              },
            ]}
          />
        ))}
      </View>
    );
  };

  /**
   * Render avatar skeleton
   */
  private renderAvatarSkeleton = (): React.ReactNode => {
    const { avatarSize = 40, children, size = 'md' } = this.props;
    const dimensionStyles = getSkeletonDimensionStyles(avatarSize, avatarSize);

    if (children) {
      return (
        <View style={skeletonNativeStyles.skeletonAvatarWithText}>
          <Animated.View
            style={[
              skeletonNativeStyles.skeletonAvatar,
              dimensionStyles,
              {
                opacity: this.state.animatedValue,
              },
            ]}
          />
          <View style={skeletonNativeStyles.skeletonAvatarText}>
            {this.renderTextSkeleton()}
          </View>
        </View>
      );
    }

    return (
      <Animated.View
        style={[
          skeletonNativeStyles.skeletonAvatar,
          dimensionStyles,
          getSkeletonSizeStyles(size),
          {
            opacity: this.state.animatedValue,
          },
        ]}
      />
    );
  };

  /**
   * Render card skeleton
   */
  private renderCardSkeleton = (): React.ReactNode => {
    const { avatar = true, title = true, paragraph = true, paragraphLines = 3 } = this.props;

    return (
      <Animated.View
        style={[
          skeletonNativeStyles.skeletonCard,
          {
            opacity: this.state.animatedValue,
          },
        ]}
      >
        {avatar && (
          <View style={skeletonNativeStyles.skeletonCardHeader}>
            {this.renderAvatarSkeleton()}
          </View>
        )}
        <View style={skeletonNativeStyles.skeletonCardContent}>
          {title && (
            <Animated.View
              style={[
                skeletonNativeStyles.skeletonTitle,
                {
                  opacity: this.state.animatedValue,
                },
              ]}
            />
          )}
          {paragraph && this.renderParagraphSkeleton()}
        </View>
      </Animated.View>
    );
  };

  /**
   * Render list skeleton
   */
  private renderListSkeleton = (): React.ReactNode => {
    const { rows = 3, avatar = true } = this.props;

    return (
      <View style={skeletonNativeStyles.skeletonList}>
        {Array.from({ length: rows }).map((_, index) => (
          <Animated.View
            key={index}
            style={[
              skeletonNativeStyles.skeletonListItem,
              {
                opacity: this.state.animatedValue,
              },
            ]}
          >
            {avatar && (
              <Animated.View
                style={[
                  skeletonNativeStyles.skeletonAvatar,
                  {
                    opacity: this.state.animatedValue,
                  },
                ]}
              />
            )}
            <View style={{ flex: 1 }}>
              {this.renderTextSkeleton()}
            </View>
          </Animated.View>
        ))}
      </View>
    );
  };

  /**
   * Render table skeleton
   */
  private renderTableSkeleton = (): React.ReactNode => {
    const { rows = 3, columns = 4 } = this.props;

    return (
      <View style={skeletonNativeStyles.skeletonTable}>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <Animated.View
            key={rowIndex}
            style={[
              skeletonNativeStyles.skeletonTableRow,
              {
                opacity: this.state.animatedValue,
              },
            ]}
          >
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Animated.View
                key={colIndex}
                style={[
                  skeletonNativeStyles.skeletonTableCell,
                  {
                    opacity: this.state.animatedValue,
                  },
                ]}
              />
            ))}
          </Animated.View>
        ))}
      </View>
    );
  };

  /**
   * Render shimmer overlay
   */
  private renderShimmerOverlay = (): React.ReactNode => {
    const { animation = 'pulse' } = this.props;

    if (animation === 'shimmer') {
      return (
        <Animated.View
          style={[
            skeletonNativeStyles.skeletonShimmerOverlay,
            {
              opacity: this.state.animatedValue,
            },
          ]}
        />
      );
    }

    return null;
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View style={skeletonNativeStyles.skeletonLoadingState} testID={testId}>
        <Animated.View
          style={[
            skeletonNativeStyles.skeletonContainer,
            {
              opacity: this.state.animatedValue,
            },
          ]}
        />
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View
        style={[
          skeletonNativeStyles.skeletonErrorFallback,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Skeleton Error"
        accessibilityLiveRegion="polite"
        testID={testId}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
          Skeleton Error
        </Text>
        <Text style={{ fontSize: 14, color: '#fff' }}>
          Skeleton encountered an error. Please check console for details.
        </Text>
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError, loadingState } = this.state;
    const { 
      className, 
      testId = 'skeleton',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      style,
      shape = 'rectangular',
      loading = true,
      paragraph,
      avatar,
      children,
      enableFocusManagement,
      // Style props are handled separately
      theme,
      ...restProps
    } = this.props;

    // Error boundary fallback
    if (hasError) {
      return this.renderErrorFallback();
    }

    // Loading state
    if (!this.state.mounted) {
      return this.renderLoading();
    }

    // Don't render if not loading
    if (!loading) {
      return null;
    }

    const containerStyles = this.getContainerStyles();

    return (
      <Animated.View
        style={{ ...containerStyles, ...style }}
        accessible={true}
        accessibilityLabel={accessibilityLabel || this.props.label || 'Loading content'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'status'}
        accessibilityState={{
          busy: loading,
        }}
        testID={testId}
        {...restProps}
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
          <View style={{ position: 'relative' }}>
            {children}
          </View>
        )}
        
        {/* Shimmer overlay for shimmer animation */}
        {this.renderShimmerOverlay()}
        
        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <View style={skeletonNativeStyles.skeletonFocusIndicator} />
        )}

        {/* Accessibility Announcements */}
        {this.state.hasError && this.state.errorMessage && (
          <View
            style={skeletonNativeStyles.skeletonSrOnly}
            accessible={true}
            accessibilityRole="status"
            accessibilityLiveRegion="polite"
          >
            <Text>{`Error: ${this.state.errorMessage}`}</Text>
          </View>
        )}
      </Animated.View>
    );
  }
}

export default Skeleton;
