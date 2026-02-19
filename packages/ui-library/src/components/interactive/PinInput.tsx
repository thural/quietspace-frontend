/** @jsxImportSource @emotion/react */
import React, { PureComponent, ReactNode, createRef } from 'react';
import { css } from '@emotion/react';
import { BaseComponentProps } from '../types';
import { ThemeTokens } from '@quiet-space/core-theming';

interface IPinInputProps extends BaseComponentProps {
    length?: number;
    value?: string;
    onChange?: (value: string) => void;
    type?: 'text' | 'number';
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    theme: ThemeTokens;
}

interface IPinInputState {
    pinValues: string[];
}

const createPinInputContainerStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg') => css`
  display: flex;
  gap: ${size === 'sm' ? theme.spacing.xs : size === 'lg' ? theme.spacing.sm : theme.spacing.md};
`;

const createPinInputFieldStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg') => {
    const sizeStyles = {
        sm: { width: '2.5rem', height: '2.5rem', fontSize: theme.typography.fontSize.base },
        lg: { width: '3.5rem', height: '3.5rem', fontSize: theme.typography.fontSize.lg },
        md: { width: '3rem', height: '3rem', fontSize: theme.typography.fontSize.base }
    };

    return css`
    width: ${sizeStyles[size].width};
    height: ${sizeStyles[size].height};
    font-size: ${sizeStyles[size].fontSize};
    text-align: center;
    border: 1px solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    background-color: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};

    &:focus {
      outline: none;
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 2px ${theme.colors.brand[500]}20;
    }

    &:disabled {
      background-color: ${theme.colors.background.tertiary};
      cursor: not-allowed;
      color: ${theme.colors.text.secondary};
    }

    &::selection {
      background-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
    }
  `;
};

class PinInput extends PureComponent<IPinInputProps, IPinInputState> {
    private inputRefs: React.RefObject<HTMLInputElement | null>[];

    constructor(props: IPinInputProps) {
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

    override componentDidUpdate(prevProps: IPinInputProps): void {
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
    private handleChange = (index: number, inputValue: string): void => {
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
    private handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>): void => {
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
    private handlePaste = (e: React.ClipboardEvent<HTMLInputElement>): void => {
        e.preventDefault();
        const { type = 'number' } = this.props;

        const pastedData = e.clipboardData.getData('text');
        const filteredValue = type === 'number'
            ? pastedData.replace(/[^0-9]/g, '')
            : pastedData.replace(/[^a-zA-Z0-9]/g, '');

        this.handleChange(0, filteredValue);
    };

    /**
     * Setup ref for input element
     */
    private setupRef = (index: number): (el: HTMLInputElement | null) => void => {
        return (el: HTMLInputElement | null) => {
            const ref = this.inputRefs[index];
            if (ref) {
                ref.current = el;
            }
        };
    }
}

export default PinInput;
