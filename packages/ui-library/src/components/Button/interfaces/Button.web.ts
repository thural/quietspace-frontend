/**
 * Web Button Interface
 * 
 * Web-specific button interface extending the shared base interface.
 */

import { IBaseButtonProps } from '../BaseButton.shared';

// 🎯 WEB-SPECIFIC INTERFACE
export interface IWebButtonProps extends IBaseButtonProps {
    // Web-specific props
    type?: 'button' | 'submit' | 'reset';
    href?: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
    rel?: string;
    download?: string;
    
    // Web-specific features
    onWebClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    onNavigate?: (url: string) => void;
    
    // Web-specific accessibility
    ariaLabel?: string;
    ariaDescribedBy?: string;
    ariaExpanded?: boolean;
    ariaPressed?: boolean;
    
    // Form integration
    form?: string;
    formAction?: string;
    formMethod?: 'get' | 'post';
    formEncType?: string;
    formNoValidate?: boolean;
    
    // Analytics (auto-detected feature)
    onAnalytics?: (action: string, data: any) => void;
    
    // Public API (auto-detected feature)
    publicAPI?: any;
}
