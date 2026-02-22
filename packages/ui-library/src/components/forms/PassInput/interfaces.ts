/**
 * PassInput Component Interfaces
 * 
 * Defines interfaces for PassInput component with proper
 * theme prop pattern and comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ChangeEvent } from 'react';
import { GenericWrapper } from "@shared-types/sharedComponentTypes";
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * PassInput variant type
 */
export type PassInputVariant = 'default' | 'outlined' | 'filled';

/**
 * PassInput size type
 */
export type PassInputSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * PassInput component props interface
 */
export interface IPassInputProps extends GenericWrapper {
    /** Input name for form identification */
    name?: string;
    /** Current value */
    value?: string;
    /** Change handler */
    handleChange?: (event: ChangeEvent<HTMLInputElement>) => void;
    /** Component variant */
    variant?: PassInputVariant;
    /** Component size */
    size?: PassInputSize;
    /** Additional className for styling */
    className?: string;
    /** Theme object for token access */
    theme?: ThemeTokens;
}

/**
 * PassInput style configuration interface
 */
export interface IPassInputStyleConfig {
    variant?: PassInputVariant;
    size?: PassInputSize;
    disabled?: boolean;
    focused?: boolean;
}

export default IPassInputProps;
