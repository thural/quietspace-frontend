/**
 * TextAreaStyled Component Interfaces
 * 
 * Defines interfaces for the TextAreaStyled component with proper
 * theme prop pattern and comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode } from 'react';
import { GenericWrapper } from "@shared-types/sharedComponentTypes";
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * TextAreaStyled variant type
 */
export type TextAreaStyledVariant = 'default' | 'outlined' | 'filled';

/**
 * TextAreaStyled size type
 */
export type TextAreaStyledSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * TextAreaStyled component props interface
 */
export interface ITextAreaStyledProps extends GenericWrapper {
    /** Input name for form identification */
    name: string;
    /** Current value */
    value: string | number;
    /** Change handler */
    handleChange: (value: string | number) => void;
    /** Placeholder text */
    placeholder?: string;
    /** Maximum character length */
    maxLength?: number;
    /** Minimum character length */
    minLength?: number;
    /** Hidden state */
    hidden?: boolean;
    /** Disabled state */
    disabled?: boolean;
    /** Error state */
    error?: boolean;
    /** Number of rows */
    rows?: number;
    /** Component variant */
    variant?: TextAreaStyledVariant;
    /** Component size */
    size?: TextAreaStyledSize;
    /** Additional className for styling */
    className?: string;
    /** Theme object for token access */
    theme?: ThemeTokens;
}

/**
 * TextAreaStyled style configuration interface
 */
export interface ITextAreaStyleConfig {
    variant?: TextAreaStyledVariant;
    size?: TextAreaStyledSize;
    error?: boolean;
    disabled?: boolean;
    focused?: boolean;
}

export default ITextAreaStyledProps;
