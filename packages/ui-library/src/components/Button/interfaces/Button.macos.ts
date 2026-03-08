/**
 * macOS Button Interface
 * 
 * macOS-specific button interface extending the shared base interface.
 */

import { IBaseButtonProps } from '../BaseButton.shared';

// 🎯 MACOS-SPECIFIC INTERFACE
export interface IMacOSButtonProps extends IBaseButtonProps {
    // macOS-specific props
    nativeAccelerator?: string;
    tooltip?: string;
    systemCommand?: string;
    
    // macOS-specific features
    onMacOSClick?: (event: any) => void;
    onSystemEvent?: (event: any) => void;
    onAccelerator?: (accelerator: string) => void;
    
    // macOS-specific styling
    macosStyle?: 'default' | 'aqua' | 'vibrant' | 'sfSymbols';
    accentColor?: string;
    vibrancy?: 'appearanceBased' | 'light' | 'dark' | 'titlebar' | 'selection' | 'menu' | 'popover' | 'sidebar' | 'mediumLight' | 'ultraDark';
    
    // macOS-specific accessibility
    voiceOver?: boolean;
    
    // Analytics (auto-detected feature)
    onAnalytics?: (action: string, data: any) => void;
    
    // Public API (auto-detected feature)
    publicAPI?: any;
}
