/**
 * InputStyled Component Interfaces
 * 
 * Defines interfaces for the InputStyled component with proper
 * theme prop pattern and comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode } from 'react';
import { GenericWrapperWithRef } from '../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * InputStyled variant type
 */
export type InputStyledVariant = 'default' | 'outlined' | 'filled';

/**
 * InputStyled size type
 */
export type InputStyledSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * InputStyled component props interface
 */
export interface IInputStyledProps extends GenericWrapperWithRef {
    /** Whether to apply enhanced styling */
    isStyled?: boolean;
    /** Input placeholder text */
    placeholder?: string;
    /** Focus handler */
    onFocus?: (event: React.FocusEvent) => void;
    /** Change handler */
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    /** Blur handler */
    onBlur?: (event: React.FocusEvent) => void;
    /** Input variant */
    variant?: InputStyledVariant;
    /** Input size */
    size?: InputStyledSize;
    /** Disabled state */
    disabled?: boolean;
    /** Error state */
    error?: boolean;
    /** Helper text to display */
    helperText?: string;
    /** Input ID (restricted to string for HTML compatibility) */
    id?: string;
    /** Theme object for token access */
    theme?: ThemeTokens;
}

/**
 * InputStyled style configuration interface
 */
export interface IInputStyleConfig {
    variant?: InputStyledVariant;
    size?: InputStyledSize;
    error?: boolean;
}

export default IInputStyledProps;
