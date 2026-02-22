/**
 * TextAreaStyled Component
 * 
 * Enterprise textarea component with theme integration and
 * proper separation of interfaces and styles.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { GenericWrapper } from "@shared-types/sharedComponentTypes";
import { ITextAreaStyledProps } from './interfaces';
import { createTextAreaWrapperStyles, createTextAreaFieldStyles, createTextAreaLabelStyles } from './styles';

/**
 * Enterprise TextArea Component
 */
class TextAreaStyled extends PureComponent<ITextAreaStyledProps> {
    static defaultProps: Partial<ITextAreaStyledProps> = {
        name: "",
        value: "",
        handleChange: () => {},
        placeholder: "Enter text...",
        rows: 4,
        variant: 'default',
        size: 'md',
        disabled: false,
        error: false
    };

    private handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
        const { handleChange } = this.props;
        handleChange(event.target.value);
    };

    override render(): ReactNode {
        const {
            name,
            value,
            placeholder,
            maxLength,
            minLength,
            hidden,
            disabled,
            error,
            rows,
            className,
            theme,
            label,
            ...props
        } = this.props;

        const wrapperStyles = createTextAreaWrapperStyles(theme, { variant: this.props.variant, size: this.props.size, disabled, error });
        const fieldStyles = createTextAreaFieldStyles(theme, { variant: this.props.variant, size: this.props.size, disabled, error });
        const labelStyles = createTextAreaLabelStyles(theme, { size: this.props.size, error });

        return (
            <div css={wrapperStyles} className={className} {...props}>
                {label && (
                    <div css={labelStyles}>
                        {label}
                    </div>
                )}
                <textarea
                    css={fieldStyles}
                    name={name}
                    value={value}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    minLength={minLength}
                    hidden={hidden}
                    disabled={disabled}
                    rows={rows}
                    onChange={this.handleChange}
                />
                {error && (
                    <div css={css`color: ${theme?.colors.semantic.error}; margin-top: ${theme?.spacing.xs};`}>
                        This field has an error
                    </div>
                )}
            </div>
        );
    }
}

export default TextAreaStyled;
