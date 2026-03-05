/**
 * Base FormContainer Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type { 
    IDisplayConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Form layout types
 */
export type FormLayout = 'vertical' | 'horizontal' | 'inline' | 'grid';

/**
 * Form size types
 */
export type FormSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Form validation status types
 */
export type FormValidationStatus = 'default' | 'success' | 'warning' | 'error';

/**
 * Base FormContainer Component Props - Single Responsibility: Form Layout Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: formLayout, formSize, labelCol, wrapperCol, colon, requiredMark, validationStatus, disabled, readonly
 */
export interface IBaseFormContainerProps extends 
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Form layout type */
    formLayout?: FormLayout;

    /** Form size */
    formSize?: FormSize;

    /** Label column configuration for horizontal layout */
    labelCol?: {
        span?: number;
        offset?: number;
        xs?: number;
        sm?: number;
        md?: number;
        lg?: number;
        xl?: number;
        xxl?: number;
    };

    /** Wrapper column configuration for horizontal layout */
    wrapperCol?: {
        span?: number;
        offset?: number;
        xs?: number;
        sm?: number;
        md?: number;
        lg?: number;
        xl?: number;
        xxl?: number;
    };

    /** Whether to show colon after label */
    colon?: boolean;

    /** Required mark display */
    requiredMark?: boolean | 'optional';

    /** Form validation status */
    validationStatus?: FormValidationStatus;

    /** Whether form is disabled */
    disabled?: boolean;

    /** Whether form is readonly */
    readonly?: boolean;

    /** Form spacing */
    spacing?: number | string;

    /** Form padding */
    padding?: number | string;

    /** Whether to show form border */
    bordered?: boolean;

    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
