
import * as React from 'react';
import { ReactNode, createRef } from 'react';
import { css } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { IPinInputProps } from './interfaces';
import { createPinInputContainerStyles, createPinInputFieldStyles } from './styles';

interface IPinInputState extends IBaseComponentState {
    pinValues: string[];
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * PinInput Component
 * 
 * A PIN input component with individual input fields for secure code entry.
 * Provides automatic focus management and paste handling.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class PinInput extends BaseClassComponent<IPinInputProps, IPinInputState> {
    static displayName = 'PinInput';

    private inputRefs = Array.from({ length: 6 }, () => createRef<HTMLInputElement>());

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IPinInputState> {
        return {
            pinValues: Array(this.props.length || 6).fill('')
        };
    }

    /**
     * Handle input change
     */
    private handleInputChange = (index: number, value: string) => {
        const { length = 6, onChange } = this.props;

        // Only allow single character
        if (value.length > 1) return;

        // Only allow numbers if type is number
        if (this.props.type === 'number' && !/^\d*$/.test(value)) return;

        const newPinValues = [...(this.state.pinValues || [])];
        newPinValues[index] = value;

        this.safeSetState({ pinValues: newPinValues });

        // Auto-focus next input
        if (value && index < length - 1) {
            this.inputRefs[index + 1].current?.focus();
        }

        // Call onChange with complete PIN
        if (onChange && newPinValues.every(val => val !== '')) {
            onChange(newPinValues.join(''));
        }
    };

    /**
     * Handle key down events
     */
    private handleKeyDown = (index: number, event: React.KeyboardEvent) => {
        const { length = 6 } = this.props;
        const pinValues = this.state.pinValues || [];

        // Handle backspace
        if (event.key === 'Backspace' && !pinValues[index] && index > 0) {
            this.inputRefs[index - 1].current?.focus();
        }

        // Handle arrow keys
        if (event.key === 'ArrowLeft' && index > 0) {
            this.inputRefs[index - 1].current?.focus();
        }
        if (event.key === 'ArrowRight' && index < length - 1) {
            this.inputRefs[index + 1].current?.focus();
        }
    };

    /**
     * Handle paste events
     */
    private handlePaste = (event: React.ClipboardEvent) => {
        event.preventDefault();
        const { length = 6, onChange, type = 'text' } = this.props;

        const pastedData = event.clipboardData.getData('text');

        // Filter based on type
        const filteredData = type === 'number'
            ? pastedData.replace(/\D/g, '').slice(0, length)
            : pastedData.slice(0, length);

        const newPinValues = filteredData.split('').concat(Array(length - filteredData.length).fill(''));

        this.safeSetState({ pinValues: newPinValues });

        if (onChange) {
            onChange(filteredData);
        }
    };

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            length = 6,
            value = '',
            disabled = false,
            size = 'md',
            theme,
            className,
            testId,
            type,
            onChange,
            ...restProps
        } = this.props;

        const pinValues = this.state.pinValues || [];
        const containerStyles = createPinInputContainerStyles(theme, size);
        const fieldStyles = createPinInputFieldStyles(theme, size);

        return (
            <div
                className={`${containerStyles} ${className || ''}`}
                data-testid={testId}
                onPaste={this.handlePaste}
                {...restProps}
            >
                {Array.from({ length }, (_, index) => (
                    <input
                        key={index}
                        ref={this.inputRefs[index]}
                        type={type || 'text'}
                        className={fieldStyles}
                        value={pinValues[index] || ''}
                        onChange={(e) => this.handleInputChange(index, e.target.value)}
                        onKeyDown={(e) => this.handleKeyDown(index, e)}
                        disabled={disabled}
                        maxLength={1}
                        inputMode={type === 'number' ? 'numeric' : 'text'}
                        autoComplete="off"
                    />
                ))}
            </div>
        );
    }
}

export default PinInput;
