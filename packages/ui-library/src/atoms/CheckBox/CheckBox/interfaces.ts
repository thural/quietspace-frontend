/**
 * CheckBox Component Interfaces
 * 
 * Defines interfaces for the CheckBox component with proper
 * theme prop pattern and comprehensive type definitions.
 * Following enterprise prop injection pattern with required theme.
 * 
 * @author QuietSpace UI Library
 * @version 2.1.0
 */

import { ChangeEvent, ReactNode } from 'react';
import { BaseComponentProps } from '../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * CheckBox size type
 */
export type CheckBoxSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * CheckBox component props interface
 * Following enterprise prop injection pattern with required theme
 */
export interface ICheckBoxProps extends Omit<BaseComponentProps, 'theme'> {
    /** Whether the checkbox is checked */
    checked?: boolean;
    /** Change handler */
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
    /** Checkbox label */
    label?: string;
    /** Checkbox size */
    size?: CheckBoxSize;
    /** Disabled state */
    disabled?: boolean;
    /** Error state */
    error?: boolean;
    /** Checkbox value */
    value?: string;
    /** Theme object (required for enterprise consistency) */
    theme: ThemeTokens;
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
