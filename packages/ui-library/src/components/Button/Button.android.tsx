/**
 * Android Button Component
 * 
 * React Native Android implementation for Android mobile platform.
 * Extends BaseButton with Android-specific features and native integrations.
 */

import React from 'react';
import { TouchableNativeFeedback, Text, View, ActivityIndicator } from 'react-native';
import BaseButton, { IBaseButtonProps } from './BaseButton.shared';
import { featureGuard } from '@/shared/decorators/featureGuard';

// 🎯 ANDROID-SPECIFIC INTERFACE
export interface IAndroidButtonProps extends IBaseButtonProps {
    // Android-specific props
    onPress?: () => void;
    onLongPress?: () => void;
    delayPressIn?: number;
    delayPressOut?: number;
    delayLongPress?: number;
    
    // Android-specific features
    onAndroidPress?: (event: any) => void;
    rippleColor?: string;
    rippleRadius?: number;
    materialDesign?: boolean;
    elevation?: number;
    
    // Android-specific styling
    androidStyle?: 'default' | 'material' | 'outlined' | 'text' | 'contained';
    cornerRadius?: number;
    strokeColor?: string;
    strokeWidth?: number;
    
    // Android-specific accessibility
    accessibilityLiveRegion?: 'none' | 'polite' | 'assertive';
    accessibilityDescribedBy?: string;
    
    // Analytics (auto-detected feature)
    onAnalytics?: (action: string, data: any) => void;
    
    // Public API (auto-detected feature)
    publicAPI?: any;
}

export class AndroidButton extends BaseButton {
    private elementRef: any = null;

    // 🚨 ANDROID-SPECIFIC FEATURES (compile-time elimination)
    
    @featureGuard('androidSpecific')
    private handleAndroidPress(event: any) {
        // Android-specific press handling
        if (this.props.onAndroidPress) {
            this.props.onAndroidPress(event);
        }
        
        // Material Design effects
        if (this.props.materialDesign) {
            this.applyMaterialDesign();
        }
        
        // Analytics tracking
        if (this.props.onAnalytics) {
            this.props.onAnalytics('press', {
                timestamp: new Date(),
                action: 'press',
                componentType: 'button',
                platform: 'android',
                buttonVariant: this.props.variant,
                buttonSize: this.props.size,
                materialDesign: this.props.materialDesign,
                rippleColor: this.props.rippleColor
            });
        }
    }
    
    @featureGuard('materialDesign')
    private applyMaterialDesign() {
        // Android Material Design implementation
        // This would integrate with Android Material Design components
        console.log('Applying Android Material Design effects');
        
        // Real implementation would use Material Components for Android
        // import { Button as MDButton } from 'react-native-paper';
    }
    
    @featureGuard('publicAPI')
    private createAndroidPublicAPI() {
        return {
            focus: () => this.elementRef?.focus(),
            blur: () => this.elementRef?.blur(),
            press: () => this.handleAndroidPress({}),
            getElement: () => this.elementRef,
            setLoading: (loading: boolean) => this.setLoading(loading),
            getState: () => this.state,
            getProps: () => this.props,
            setRippleColor: (color: string) => {
                // Update ripple color
                (this.props as any).rippleColor = color;
            },
            setElevation: (elevation: number) => {
                // Update elevation
                (this.props as any).elevation = elevation;
            },
            applyMaterialDesign: () => this.applyMaterialDesign()
        };
    }
    
    // 🎯 PLATFORM-SPECIFIC IMPLEMENTATION
    protected renderPlatformButton(): React.ReactNode {
        const {
            children,
            disabled,
            testId,
            id,
            className,
            onPress,
            onLongPress,
            delayPressIn,
            delayPressOut,
            delayLongPress,
            rippleColor = 'rgba(255, 255, 255, 0.2)',
            rippleRadius,
            materialDesign = true,
            elevation = 2,
            androidStyle = 'default',
            cornerRadius,
            strokeColor,
            strokeWidth,
            accessibilityLiveRegion,
            accessibilityDescribedBy,
            accessible,
            accessibilityLabel,
            accessibilityHint,
            accessibilityRole
        } = this.props as IAndroidButtonProps;
        
        const buttonStyles = this.getButtonStyles();
        
        // Android-specific styling
        const androidStyles = {
            ...buttonStyles,
            // Android Material Design guidelines
            ...(androidStyle === 'material' && {
                backgroundColor: '#6200EE',
                borderRadius: cornerRadius || 4,
                elevation: elevation,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 4
            }),
            ...(androidStyle === 'outlined' && {
                backgroundColor: 'transparent',
                borderRadius: cornerRadius || 4,
                borderWidth: strokeWidth || 1,
                borderColor: strokeColor || '#6200EE',
                borderStyle: 'solid',
                elevation: 0
            }),
            ...(androidStyle === 'text' && {
                backgroundColor: 'transparent',
                borderRadius: cornerRadius || 4,
                elevation: 0,
                shadowOpacity: 0
            }),
            ...(androidStyle === 'contained' && {
                backgroundColor: '#6200EE',
                borderRadius: cornerRadius || 4,
                elevation: elevation,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 4
            }),
            borderRadius: cornerRadius || buttonStyles.borderRadius,
            elevation: materialDesign ? elevation : 0
        };
        
        // Android accessibility props
        const accessibilityProps = {
            accessible: accessible !== false,
            accessibilityLabel: accessibilityLabel,
            accessibilityHint: accessibilityHint,
            accessibilityRole: accessibilityRole || 'button',
            accessibilityLiveRegion: accessibilityLiveRegion,
            accessibilityDescribedBy: accessibilityDescribedBy
        };
        
        // Android ripple effect
        const ripple = TouchableNativeFeedback.Ripple(rippleColor, rippleRadius);
        
        return (
            <TouchableNativeFeedback
                ref={(ref) => { 
                    this.elementRef = ref; 
                    this.setElementRef(ref);
                }}
                background={ripple}
                onPress={this.handleAndroidPress}
                onLongPress={onLongPress}
                delayPressIn={delayPressIn}
                delayPressOut={delayPressOut}
                delayLongPress={delayLongPress}
                disabled={disabled || this.state.isLoading}
                testID={testId}
                nativeID={id}
                {...accessibilityProps}
            >
                <View style={androidStyles}>
                    {this.renderContent()}
                </View>
            </TouchableNativeFeedback>
        );
    }
    
    // Override renderContent for Android-specific loading indicator
    protected renderContent(): React.ReactNode {
        const { children, loading } = this.props;
        
        if (loading) {
            return (
                <View style={{ 
                    flexDirection: 'row', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    padding: 16
                }}>
                    <ActivityIndicator 
                        size="small" 
                        color="#FFFFFF" 
                        style={{ marginRight: 8 }}
                    />
                    {children && (
                        <Text style={{ 
                            fontSize: 14, 
                            fontWeight: '500', 
                            textAlign: 'center',
                            color: '#FFFFFF',
                            textTransform: 'uppercase'
                        }}>
                            {children}
                        </Text>
                    )}
                </View>
            );
        }
        
        return (
            <Text style={{ 
                fontSize: 14, 
                fontWeight: '500', 
                textAlign: 'center',
                color: '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: 1.25
            }}>
                {children}
            </Text>
        );
    }
}

export default AndroidButton;
