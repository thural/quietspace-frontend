/**
 * PinInput Component - Pure UI Component
 * 
 * A pure PIN input component that renders input fields without
 * internal state management. All business logic is handled by PinInputContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { BaseComponentProps } from '../types';
import type { ThemeTokens } from '@quiet-space/core-theming';

interface IPinInputProps extends BaseComponentProps {
    length?: number;
    value?: string;
    onChange?: (value: string) => void;
    type?: 'text' | 'number';
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    theme?: ThemeTokens;
    // Container-managed props
    pinValues: string[];
    onFieldChange: (index: number, value: string) => void;
    onFieldKeyDown: (index: number, e: React.KeyboardEvent<HTMLInputElement>) => void;
    onFieldPaste: (e: React.ClipboardEvent<HTMLInputElement>) => void;
    setupFieldRef: (index: number) => (el: HTMLInputElement | null) => void;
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

/**
 * Pure PinInput Component
 * 
 * Renders PIN input fields without internal state management.
 * All business logic is handled by PinInputContainer.
 */
class PinInput extends PureComponent<IPinInputProps> {
    static defaultProps: Partial<IPinInputProps> = {
        length: 6,
        type: 'number',
        disabled: false,
        size: 'md',
    };

    /**
     * Render PIN input fields
     */
    override render(): ReactNode {
        const {
            length = 6,
            type = 'number',
            disabled = false,
            size = 'md',
            className,
            testId,
            theme,
            pinValues,
            onFieldChange,
            onFieldKeyDown,
            onFieldPaste,
            setupFieldRef
        } = this.props;

        if (!theme) {
            throw new Error('PinInput component requires a theme prop');
        }

        const containerStyles = createPinInputContainerStyles(theme, size);
        const fieldStyles = createPinInputFieldStyles(theme, size);

        return (
            <div 
                className={`${containerStyles} ${className || ''}`}
                data-testid={testId}
            >
                {Array.from({ length }, (_, index) => (
                    <input
                        key={index}
                        ref={setupFieldRef(index)}
                        type={type === 'number' ? 'tel' : 'text'}
                        inputMode={type === 'number' ? 'numeric' : 'text'}
                        maxLength={1}
                        value={pinValues[index] || ''}
                        onChange={(e) => onFieldChange(index, e.target.value)}
                        onKeyDown={(e) => onFieldKeyDown(index, e)}
                        onPaste={onFieldPaste}
                        disabled={disabled}
                        className={fieldStyles}
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck="false"
                    />
                ))}
            </div>
        );
    }
}

export default PinInput;
