
/** @jsx jsx */
import { PureComponent, ReactNode, createRef } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { IPinInputProps, IPinInputState } from './interfaces/IPinInput';
import { createPinInputStyles, createInputFieldStyles, createErrorStyles } from './styles/PinInput.styles';

/**
 * PinInput Atom Component
 * 
 * Enterprise-grade PIN input component with atomic composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class PinInput extends PureComponent<IPinInputProps, IPinInputState> {
    private inputRefs: React.RefObject<HTMLInputElement>[];

    constructor(props: IPinInputProps) {
        super(props);
        this.state = {
            pinValues: Array(props.length || 6).fill(''),
            hasError: false,
            error: null,
            mounted: true
        };

        this.inputRefs = Array.from({ length: props.length || 6 }, () => createRef<HTMLInputElement>());
    }

    componentDidMount(): void {
        this.setState({ mounted: true });
    }

    componentWillUnmount(): void {
        this.setState({ mounted: false });
    }

    /**
     * Handle input change
     */
    private handleInputChange = (index: number, value: string): void => {
        const { length = 6, onChange, type = 'number', onComplete } = this.props;

        // Only allow single character
        if (value.length > 1) return;

        // Only allow numbers if type is number
        if (type === 'number' && !/^\d*$/.test(value)) return;

        const newPinValues = [...this.state.pinValues];
        newPinValues[index] = value;

        this.setState({ pinValues: newPinValues });

        // Auto-focus next input
        if (value && index < length - 1 && this.inputRefs[index + 1].current) {
            this.inputRefs[index + 1].current?.focus();
        }

        // Call onChange if all fields are filled
        if (onChange && newPinValues.every(val => val !== '')) {
            const pin = newPinValues.join('');
            onChange(pin);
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

        this.setState({ pinValues: newPinValues });

        if (onChange) {
            onChange(filteredData);
        }
    };

    /**
     * Get pin input CSS classes
     */
    private getPinInputClasses = (): string => {
        const { theme, variant = 'default', size = 'md', className } = this.props;
        const { hasError } = this.state;

        return createPinInputStyles(theme, variant, size, hasError, className);
    };

    /**
     * Get input field CSS classes
     */
    private getInputFieldClasses = (index: number): string => {
        const { theme, size = 'md', disabled = false } = this.props;
        const { pinValues } = this.state;

        return createInputFieldStyles(theme, size, disabled, pinValues[index] !== '');
    };

    /**
     * Render error message
     */
    private renderError = (): ReactNode => {
        const { theme } = this.props;
        const { error } = this.state;

        if (!error) return null;

        return (
            <div className={createErrorStyles(theme)}>
                {typeof error === 'string' ? error : 'Invalid PIN'}
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            theme,
            length = 6,
            type = 'number',
            disabled = false,
            className,
            testId,
            id,
            style,
            ...rest
        } = this.props;

        const { pinValues } = this.state;

        return (
            <div
                test-id={testId}
                className={this.getPinInputClasses()}
                id={id?.toString()}
                style={style}
                {...rest}
            >
                <div className={css`
                    display: flex;
                    gap: ${theme.spacing.sm};
                    align-items: center;
                    justify-content: center;
                `}>
                    {Array.from({ length }, (_, index) => (
                        <input
                            key={index}
                            ref={this.inputRefs[index]}
                            type={type === 'password' ? 'password' : type === 'number' ? 'text' : type}
                            value={pinValues[index] || ''}
                            disabled={disabled}
                            maxLength={1}
                            className={this.getInputFieldClasses(index)}
                            onChange={(e) => this.handleInputChange(index, e.target.value)}
                            onKeyDown={(e) => this.handleKeyDown(index, e)}
                            onPaste={this.handlePaste}
                            inputMode={type === 'number' ? 'numeric' : undefined}
                            pattern={type === 'number' ? '[0-9]*' : undefined}
                            autoComplete="off"
                            aria-label={`PIN digit ${index + 1}`}
                            aria-required="true"
                        />
                    ))}
                </div>

                {this.renderError()}
            </div>
        );
    }
}

export default PinInput;
