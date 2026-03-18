/**
 * Modal Native Component
 *
 * React Native + Unistyles implementation of Modal component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal as RNModal,
  Animated,
  Dimensions,
  Keyboard,
  Platform,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseModalProps } from './interfaces/IModal.base';
import type { IInteractiveModalProps } from './interfaces/IModal.interactive';
import { 
  modalNativeStyles, 
  getModalSizeStyles, 
  getModalVariantStyles, 
  getModalStateStyles,
  getModalPositionStyles,
  getModalAnimationStyles,
  getModalDimensionStyles,
  getModalZIndexStyles
} from './Modal.native.styles';

/**
 * Native Modal Component Props
 * Combines Base + Interactive features for React Native platform
 */
export interface IModalNativeProps extends
    IBaseModalProps,
    IInteractiveModalProps {
  // Inherits ALL functionality from base interfaces
  // Additional native-specific props
  open?: boolean;
  onClose?: () => void;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  variant?: 'default' | 'fullscreen' | 'drawer' | 'popover' | 'tooltip';
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  centered?: boolean;
  scrollable?: boolean;
  closable?: boolean;
  maskClosable?: boolean;
  keyboard?: boolean;
  zIndex?: number;
  width?: string | number;
  height?: string | number;
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
  statusBarHidden?: boolean;
  statusBarTranslucent?: boolean;
  supportedOrientations?: Array<'portrait' | 'portrait-upside-down' | 'landscape' | 'landscape-left' | 'landscape-right'>;
  onOrientationChange?: (orientation: 'portrait' | 'landscape') => void;
  onShow?: () => void;
  onDismiss?: () => void;
}

/**
 * Native Modal Component State
 */
interface IModalNativeState extends IBaseComponentState {
  isHovered: boolean;
  isPressed: boolean;
  isAnimating: boolean;
  isOpening: boolean;
  isClosing: boolean;
  keyboardVisible: boolean;
  keyboardHeight: number;
  screenWidth: number;
  screenHeight: number;
  orientation: 'portrait' | 'landscape';
}

/**
 * Modal Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Modal extends BaseClassComponent<IModalNativeProps, IModalNativeState> {
  static displayName = 'Modal';

  private animatedValue = useRef(new Animated.Value(0)).current;
  private scaleAnimation = useRef(new Animated.Value(0.8)).current;
  private slideAnimation = useRef(new Animated.Value(100)).current;
  private opacityAnimation = useRef(new Animated.Value(0)).current;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IModalNativeState> {
    return {
      isHovered: false,
      isPressed: false,
      isAnimating: false,
      isOpening: false,
      isClosing: false,
      keyboardVisible: false,
      keyboardHeight: 0,
      screenWidth: Dimensions.get('window').width,
      screenHeight: Dimensions.get('window').height,
      orientation: Dimensions.get('window').width > Dimensions.get('window').height ? 'landscape' : 'portrait',
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setupEventListeners();
    
    const { onAnalytics, name, onShow } = this.props;
    
    if (onAnalytics) {
      onAnalytics('modal_mount', {
        timestamp: new Date(),
        modalName: name,
        action: 'mounted',
      });
    }

    if (onShow && this.props.open) {
      onShow();
    }
  }

  /**
   * Component will unmount
   */
  componentWillUnmount(): void {
    this.removeEventListeners();
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: IModalNativeProps): void {
    if (prevProps.open !== this.props.open) {
      this.handleModalStateChange();
    }
  }

  /**
   * Setup event listeners
   */
  private setupEventListeners = (): void => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', this.handleKeyboardShow);
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', this.handleKeyboardHide);
    const dimensionsChangeListener = Dimensions.addEventListener('change', this.handleDimensionsChange);
    
    this.keyboardDidShowListener = keyboardDidShowListener;
    this.keyboardDidHideListener = keyboardDidHideListener;
    this.dimensionsChangeListener = dimensionsChangeListener;
  };

  /**
   * Remove event listeners
   */
  private removeEventListeners = (): void => {
    if (this.keyboardDidShowListener) {
      this.keyboardDidShowListener.remove();
    }
    if (this.keyboardDidHideListener) {
      this.keyboardDidHideListener.remove();
    }
    if (this.dimensionsChangeListener) {
      this.dimensionsChangeListener.remove();
    }
  };

  /**
   * Handle modal state changes
   */
  private handleModalStateChange = (): void => {
    const { open, onOpen, onBeforeOpen, onAfterOpen, onBeforeClose, onAfterClose } = this.props;

    if (open) {
      // Handle before open
      if (onBeforeOpen) {
        const canOpen = onBeforeOpen();
        if (canOpen === false) return;
      }

      this.setState({ isOpening: true, isClosing: false });
      this.animateIn();

      if (onOpen) {
        onOpen();
      }

      // Handle after open
      setTimeout(() => {
        if (onAfterOpen) {
          onAfterOpen();
        }
      }, 300);
    } else {
      // Handle before close
      if (onBeforeClose) {
        const canClose = onBeforeClose();
        if (canClose === false) return;
      }

      this.setState({ isClosing: true, isOpening: false });
      this.animateOut();

      // Handle after close
      setTimeout(() => {
        if (onAfterClose) {
          onAfterClose();
        }
      }, 300);
    }
  };

  /**
   * Handle keyboard show
   */
  private handleKeyboardShow = (event: any): void => {
    this.setState({
      keyboardVisible: true,
      keyboardHeight: event.endCoordinates.height,
    });
  };

  /**
   * Handle keyboard hide
   */
  private handleKeyboardHide = (): void => {
    this.setState({
      keyboardVisible: false,
      keyboardHeight: 0,
    });
  };

  /**
   * Handle dimensions change
   */
  private handleDimensionsChange = ({ window }: { window: { width: number; height: number } }): void => {
    const newOrientation = window.width > window.height ? 'landscape' : 'portrait';
    const { orientation, onOrientationChange } = this.state;

    this.setState({
      screenWidth: window.width,
      screenHeight: window.height,
      orientation: newOrientation,
    });

    if (orientation !== newOrientation && onOrientationChange) {
      onOrientationChange(newOrientation);
    }
  };

  /**
   * Handle overlay press
   */
  private handleOverlayPress = (): void => {
    const { maskClosable, onClose, onBackdropClick } = this.props;

    if (maskClosable !== false && onClose) {
      onClose();
    }

    if (onBackdropClick) {
      onBackdropClick({} as any);
    }
  };

  /**
   * Handle close button press
   */
  private handleClosePress = (): void => {
    const { onClose } = this.props;

    if (onClose) {
      onClose();
    }
  };

  /**
   * Handle modal press
   */
  private handleModalPress = (): void => {
    const { onClick } = this.props;

    this.setState({ isPressed: true });

    setTimeout(() => {
      this.setState({ isPressed: false });
    }, 150);

    if (onClick) {
      onClick({} as any);
    }
  };

  /**
   * Animate modal in
   */
  private animateIn = (): void => {
    const { variant, showOpenAnimation, openAnimationDuration } = this.props;
    const duration = openAnimationDuration || 300;

    if (showOpenAnimation === false) {
      this.animatedValue.setValue(1);
      this.scaleAnimation.setValue(1);
      this.slideAnimation.setValue(0);
      this.opacityAnimation.setValue(1);
      return;
    }

    switch (variant) {
      case 'drawer':
        Animated.parallel([
          Animated.timing(this.slideAnimation, {
            toValue: 0,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(this.opacityAnimation, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
        ]).start();
        break;
      case 'popover':
      case 'tooltip':
        Animated.parallel([
          Animated.timing(this.scaleAnimation, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(this.opacityAnimation, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
        ]).start();
        break;
      default:
        Animated.parallel([
          Animated.timing(this.scaleAnimation, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(this.opacityAnimation, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
        ]).start();
        break;
    }
  };

  /**
   * Animate modal out
   */
  private animateOut = (): void => {
    const { variant, showCloseAnimation, closeAnimationDuration } = this.props;
    const duration = closeAnimationDuration || 300;

    if (showCloseAnimation === false) {
      this.animatedValue.setValue(0);
      this.scaleAnimation.setValue(0.8);
      this.slideAnimation.setValue(100);
      this.opacityAnimation.setValue(0);
      return;
    }

    switch (variant) {
      case 'drawer':
        Animated.parallel([
          Animated.timing(this.slideAnimation, {
            toValue: 100,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(this.opacityAnimation, {
            toValue: 0,
            duration,
            useNativeDriver: true,
          }),
        ]).start();
        break;
      case 'popover':
      case 'tooltip':
        Animated.parallel([
          Animated.timing(this.scaleAnimation, {
            toValue: 0.8,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(this.opacityAnimation, {
            toValue: 0,
            duration,
            useNativeDriver: true,
          }),
        ]).start();
        break;
      default:
        Animated.parallel([
          Animated.timing(this.scaleAnimation, {
            toValue: 0.8,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(this.opacityAnimation, {
            toValue: 0,
            duration,
            useNativeDriver: true,
          }),
        ]).start();
        break;
    }
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { 
      size = 'md', 
      variant = 'default', 
      position = 'center',
      width,
      height,
      zIndex,
      disabled,
      loading,
      state
    } = this.props;

    const { isPressed } = this.state;

    const sizeStyles = getModalSizeStyles(size);
    const variantStyles = getModalVariantStyles(variant);
    const positionStyles = getModalPositionStyles(position);
    const stateStyles = getModalStateStyles(state || (loading ? 'loading' : disabled ? 'disabled' : 'default'));
    const dimensionStyles = getModalDimensionStyles(width, height);
    const zIndexStyles = getModalZIndexStyles(zIndex);

    return {
      ...modalNativeStyles.modalContainer,
      ...sizeStyles,
      ...variantStyles,
      ...positionStyles,
      ...stateStyles,
      ...dimensionStyles,
      ...zIndexStyles,
      ...(isPressed && modalNativeStyles.modalPressed),
    };
  };

  /**
   * Render header
   */
  private renderHeader = (): React.ReactNode => {
    const { title, subtitle, closable, closeIcon } = this.props;

    if (!title && !subtitle) return null;

    return (
      <View style={modalNativeStyles.modalHeader}>
        <View style={modalNativeStyles.modalHeaderContent}>
          {title && (
            <Text style={modalNativeStyles.modalTitle}>
              {title}
            </Text>
          )}
          {subtitle && (
            <Text style={modalNativeStyles.modalSubtitle}>
              {subtitle}
            </Text>
          )}
        </View>
        {closable !== false && (
          <TouchableOpacity
            style={modalNativeStyles.closeButton}
            onPress={this.handleClosePress}
            accessible={true}
            accessibilityLabel="Close modal"
            accessibilityRole="button"
          >
            <Text style={modalNativeStyles.closeButtonText}>
              {closeIcon || '×'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  /**
   * Render content
   */
  private renderContent = (): React.ReactNode => {
    const { children, scrollable } = this.props;

    if (!children) return null;

    const contentStyles = [
      modalNativeStyles.modalContent,
      scrollable && modalNativeStyles.modalContentScrollable,
    ];

    return (
      <View style={contentStyles}>
        {children}
      </View>
    );
  };

  /**
   * Render footer
   */
  private renderFooter = (): React.ReactNode => {
    const { footer } = this.props;

    if (!footer) return null;

    return (
      <View style={modalNativeStyles.modalFooter}>
        {footer}
      </View>
    );
  };

  /**
   * Render loading overlay
   */
  private renderLoadingOverlay = (): React.ReactNode => {
    const { loading } = this.props;

    if (!loading) return null;

    return (
      <View style={modalNativeStyles.loadingOverlay}>
        <ActivityIndicator
          style={modalNativeStyles.loadingIndicator}
          size="large"
          color="#007bff"
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel="Loading"
        />
        <Text style={modalNativeStyles.loadingText}>
          Loading...
        </Text>
      </View>
    );
  };

  /**
   * Render disabled overlay
   */
  private renderDisabledOverlay = (): React.ReactNode => {
    const { disabled } = this.props;

    if (!disabled) return null;

    return (
      <View style={modalNativeStyles.disabledOverlay} />
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      open,
      children,
      title,
      subtitle,
      footer,
      closable,
      closeIcon,
      loading,
      disabled,
      testId,
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      statusBarHidden,
      statusBarTranslucent,
      supportedOrientations,
      onDismiss,
      // Event handlers are handled separately
      onClose,
      onClick,
      onBackdropClick,
      onEscapeKey,
      onOrientationChange,
      onShow,
      // Style props are handled separately
      variant,
      size,
      position,
      centered,
      scrollable,
      maskClosable,
      keyboard,
      zIndex,
      width,
      height,
      ...restProps
    } = this.props;

    const { isClosing } = this.state;

    if (!open) return null;

    const containerStyles = this.getContainerStyles();

    return (
      <RNModal
        visible={open}
        transparent={true}
        animationType="none"
        statusBarTranslucent={statusBarTranslucent !== false}
        supportedOrientations={supportedOrientations}
        onShow={onShow}
        onDismiss={onDismiss}
        onRequestClose={onClose}
      >
        <StatusBar 
          hidden={statusBarHidden || false} 
          translucent={statusBarTranslucent !== false}
        />
        
        <Animated.View
          style={[
            modalNativeStyles.modalOverlay,
            {
              opacity: this.opacityAnimation,
            },
          ]}
          onStartShouldSetResponder={() => true}
          onResponderRelease={this.handleOverlayPress}
          accessible={true}
          accessibilityLabel={accessibilityLabel || 'Modal overlay'}
          accessibilityHint={accessibilityHint || 'Tap outside to close modal'}
          accessibilityRole={accessibilityRole || 'dialog'}
          testID={testId}
        >
          <Animated.View
            style={[
              containerStyles,
              {
                transform: [
                  { scale: this.scaleAnimation },
                  { translateY: this.slideAnimation },
                ],
              },
            ]}
            onStartShouldSetResponder={() => true}
            onResponderRelease={this.handleModalPress}
            accessible={true}
            accessibilityRole="dialog"
            accessibilityLabel={title ? `Modal: ${title}` : accessibilityLabel}
          >
            {/* Header */}
            {this.renderHeader()}

            {/* Content */}
            {this.renderContent()}

            {/* Footer */}
            {this.renderFooter()}

            {/* Loading Overlay */}
            {this.renderLoadingOverlay()}

            {/* Disabled Overlay */}
            {this.renderDisabledOverlay()}
          </Animated.View>
        </Animated.View>
      </RNModal>
    );
  }

  // Private properties to store event listeners
  private keyboardDidShowListener?: any;
  private keyboardDidHideListener?: any;
  private dimensionsChangeListener?: any;
}

export default Modal;
