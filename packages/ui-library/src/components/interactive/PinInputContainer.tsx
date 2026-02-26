/**
 * PinInput Container Component
 * 
 * Enterprise container component that manages PIN input state and business logic.
 * Handles input changes, focus management, keyboard events, and validation
 * while keeping the PinInput component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode, createRef } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { BaseComponentProps } from '../types';
import PinInput from './PinInput';

/**
 * PinInput Container Props Interface
 */
export interface IPinInputContainerProps extends BaseComponentProps {
    /** Number of PIN input fields */
    length?: number;
    /** Current PIN value */
    value?: string;
    /** Change handler */
    onChange?: (value: string) => void;
    /** Input type */
    type?: 'text' | 'number';
    /** Disabled state */
    disabled?: boolean;
    /** Input size */
    size?: 'sm' | 'md' | 'lg';
    /** Theme object for token access (required for enterprise consistency) */
    theme: ThemeTokens;
    /** Test ID for testing */
    testId?: string;
}

/**
 * PinInput Container State Interface
 */
export interface IPinInputContainerState {
    pinValues: string[];
}

/**
 * PinInput Container Component
 * 
 * Enterprise container component that manages all PIN input business logic
 * including state management, focus handling, and user interactions.
 */
export class PinInputContainer extends PureComponent<IPinInputContainerProps, IPinInputContainerState> {
    private inputRefs: React.RefObject<HTMLInputElement | null>[];

    static defaultProps: Partial<IPinInputContainerProps> = {
        length: 6,
        type: 'number',
        disabled: false,
        size: 'md',
    };

    constructor(props: IPinInputContainerProps) {
        super(props);

        const { length = 6, value = '' } = props;

        // Initialize refs
        this.inputRefs = Array.from({ length }, () => createRef<HTMLInputElement>());

        // Initialize state
        const values = value.split('').slice(0, length);
        const paddedValues = [...values, ...Array(length - values.length).fill('')];
        this.state = {
            pinValues: paddedValues
        };
    }

    /**
     * Update state when props change
     */
    override componentDidUpdate(prevProps: IPinInputContainerProps): void {
        const { length = 6, value = '' } = this.props;
        const { length: prevLength = 6, value: prevValue = '' } = prevProps;

        if (value !== prevValue || length !== prevLength) {
            const values = value.split('').slice(0, length);
            const paddedValues = [...values, ...Array(length - values.length).fill('')];
            this.setState({ pinValues: paddedValues });
        }
    }

    /**
     * Handle input change
     */
    private handleFieldChange = (index: number, inputValue: string): void => {
        const { type = 'number', length = 6, onChange } = this.props;
        const { pinValues } = this.state;

        // Filter input based on type
        const filteredValue = type === 'number'
            ? inputValue.replace(/[^0-9]/g, '')
            : inputValue.replace(/[^a-zA-Z0-9]/g, '');

        if (filteredValue.length > 1) {
            // Handle paste case
            const values = filteredValue.split('').slice(0, length - index);
            const newPinValues = [...pinValues];
            values.forEach((val, i) => {
                if (index + i < length) {
                    newPinValues[index + i] = val;
                }
            });
            this.setState({ pinValues: newPinValues });

            // Focus next empty input or last filled one
            const nextEmptyIndex = newPinValues.findIndex((val, i) => i > index && val === '');
            const focusIndex = nextEmptyIndex === -1 ? length - 1 : nextEmptyIndex;
            const ref = this.inputRefs[focusIndex];
            if (ref?.current) {
                ref.current.focus();
            }

            onChange?.(newPinValues.join(''));
        } else {
            // Handle single character input
            const newPinValues = [...pinValues];
            newPinValues[index] = filteredValue;
            this.setState({ pinValues: newPinValues });

            // Move to next input if a character was entered
            if (filteredValue && index < length - 1) {
                const nextRef = this.inputRefs[index + 1];
                if (nextRef?.current) {
                    nextRef.current.focus();
                }
            }

            onChange?.(newPinValues.join(''));
        }
    };

    /**
     * Handle keyboard events
     */
    private handleFieldKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>): void => {
        const { length = 6, onChange } = this.props;
        const { pinValues } = this.state;

        if (e.key === 'Backspace') {
            e.preventDefault();
            const newPinValues = [...pinValues];

            if (pinValues[index]) {
                // Clear current input
                newPinValues[index] = '';
                this.setState({ pinValues: newPinValues });
                onChange?.(newPinValues.join(''));
            } else if (index > 0) {
                // Move to previous input and clear it
                newPinValues[index - 1] = '';
                this.setState({ pinValues: newPinValues });
                const prevRef = this.inputRefs[index - 1];
                if (prevRef?.current) {
                    prevRef.current.focus();
                }
                onChange?.(newPinValues.join(''));
            }
        } else if (e.key === 'ArrowLeft' && index > 0) {
            e.preventDefault();
            const leftRef = this.inputRefs[index - 1];
            if (leftRef?.current) {
                leftRef.current.focus();
            }
        } else if (e.key === 'ArrowRight' && index < length - 1) {
            e.preventDefault();
            const rightRef = this.inputRefs[index + 1];
            if (rightRef?.current) {
                rightRef.current.focus();
            }
        }
    };

    /**
     * Handle paste events
     */
    private handleFieldPaste = (e: React.ClipboardEvent<HTMLInputElement>): void => {
        e.preventDefault();
        const { type = 'number' } = this.props;

        const pastedData = e.clipboardData.getData('text');
        const filteredValue = type === 'number'
            ? pastedData.replace(/[^0-9]/g, '')
            : pastedData.replace(/[^a-zA-Z0-9]/g, '');

        this.handleFieldChange(0, filteredValue);
    };

    /**
     * Setup ref for input element
     */
    private setupFieldRef = (index: number): (el: HTMLInputElement | null) => void => {
        return (el: HTMLInputElement | null) => {
            const ref = this.inputRefs[index];
            if (ref) {
                ref.current = el;
            }
        };
    };

    /**
     * Render PinInput container
     */
    override render(): ReactNode {
        const { theme, testId, value, onChange, ...pinInputProps } = this.props;

        if (!theme) {
            throw new Error('PinInputContainer component requires a theme prop');
        }

        return (
            <PinInput
                {...pinInputProps}
                theme={theme}
                testId={testId}
                pinValues={this.state.pinValues}
                onFieldChange={this.handleFieldChange}
                onFieldKeyDown={this.handleFieldKeyDown}
                onFieldPaste={this.handleFieldPaste}
                setupFieldRef={this.setupFieldRef}
            />
        );
    }
}

export default PinInputContainer;
