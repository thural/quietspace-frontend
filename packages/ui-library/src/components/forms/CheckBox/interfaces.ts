/**
 * CheckBox Component Interfaces
 * 
 * Defines interfaces for the CheckBox component with proper
 * theme prop pattern and comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode } from 'react';
import { BaseComponentProps } from '../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * CheckBox size type
 */
export type CheckBoxSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * CheckBox component props interface
 */
export interface ICheckBoxProps extends BaseComponentProps {
    /** Whether the checkbox is checked */
    checked?: boolean;
    /** Change handler */
    onChange?: (checked: boolean) => void;
    /** Checkbox label */
    label?: string;
    /** Checkbox size */
    size?: CheckBoxSize;
    /** Disabled state */
    disabled?: boolean;
    /** Error state */
    error?: boolean;
    /** Theme object for token access */
    theme?: ThemeTokens;
}

/**
 * CheckBox component state interface
 */
export interface ICheckBoxState {
    /** Whether checkbox is checked */
    checked?: boolean;
    /** Whether checkbox is focused */
    isFocused?: boolean;
}

/**
 * CheckBox style configuration interface
 */
export interface ICheckBoxStyleConfig {
    checked?: boolean;
    disabled?: boolean;
    error?: boolean;
    size?: CheckBoxSize;
    focused?: boolean;
}

export default ICheckBoxProps;
