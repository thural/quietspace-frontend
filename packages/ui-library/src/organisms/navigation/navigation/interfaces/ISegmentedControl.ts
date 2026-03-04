import { IBaseComponentProps, IBaseComponentState } from '../../base/BaseClassComponent';
import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Segmented control segment data
 */
export interface SegmentedControlSegment {
    value: string;
    label: string;
    disabled?: boolean;
}

/**
 * Props for SegmentedControl component
 */
export interface ISegmentedControlProps extends IBaseComponentProps {
    /** Array of segment options */
    data: SegmentedControlSegment[];
    /** Currently selected value (controlled) */
    value?: string;
    /** Default selected value (uncontrolled) */
    defaultValue?: string;
    /** Callback when value changes */
    onChange?: (value: string) => void;
    /** Size variant */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Whether to take full width */
    fullWidth?: boolean;
    /** Whether the control is disabled */
    disabled?: boolean;
    /** Theme color for active state */
    color?: string;
    /** Additional CSS classes */
    className?: string;
    /** Test ID for testing */
    testId?: string;
    /** Theme tokens (required) */
    theme: ThemeTokens;
}

/**
 * State for SegmentedControl component
 */
export interface ISegmentedControlState extends IBaseComponentState {
    internalValue: string;
}
