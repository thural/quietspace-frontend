/**
 * Android Button Interface
 * 
 * Android-specific button interface extending the shared base interface.
 */

import { IBaseButtonProps } from '../BaseButton.shared';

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
