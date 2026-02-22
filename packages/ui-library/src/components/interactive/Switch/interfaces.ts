/**
 * Switch Component Interfaces
 * 
 * Defines interfaces for the Switch component with proper
 * theme prop pattern and comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { BaseComponentProps } from '../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Switch size type
 */
export type SwitchSize = 'sm' | 'md' | 'lg';

/**
 * Switch label position type
 */
export type SwitchLabelPosition = 'left' | 'right';

/**
 * Switch component props interface
 */
export interface ISwitchProps extends BaseComponentProps {
    /** Whether the switch is checked */
    checked?: boolean;
    /** Change handler */
    onChange?: (checked: boolean) => void;
    /** Switch label text */
    label?: string;
    /** Label position relative to switch */
    labelPosition?: SwitchLabelPosition;
    /** Disabled state */
    disabled?: boolean;
    /** Switch size */
    size?: SwitchSize;
    /** Theme object for token access */
    theme?: ThemeTokens;
}

/**
 * Switch style configuration interface
 */
export interface ISwitchStyleConfig {
    checked?: boolean;
    disabled?: boolean;
    size?: SwitchSize;
}

export default ISwitchProps;
