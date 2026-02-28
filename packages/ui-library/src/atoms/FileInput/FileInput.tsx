
import { ChangeEvent, ReactNode, createRef } from 'react';
import { css } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { IFileInputProps } from './interfaces';
import { createFileInputContainerStyles, createFileInputButtonStyles, createFileInputHiddenStyles } from './styles';

/**
 * FileInput Component State
 */
interface IFileInputState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * FileInput Component
 * 
 * A file input component with drag-and-drop appearance.
 * Provides accessible file handling with theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class FileInput extends BaseClassComponent<IFileInputProps, IFileInputState> {
    static displayName = 'FileInput';

    private fileInputRef = createRef<HTMLInputElement>();

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IFileInputState> {
        return {};
    }

    /**
     * Handle file selection
     */
    private handleFileSelect = (event: ChangeEvent<HTMLInputElement>): void => {
        const { onChange, multiple } = this.props;

        if (onChange) {
            const files = event.target.files;
            if (multiple) {
                onChange(files);
            } else {
                onChange(files && files[0]);
            }
        }
    };

    /**
     * Handle button click to trigger file input
     */
    private handleButtonClick = (): void => {
        this.fileInputRef.current?.click();
    };

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            value,
            onChange,
            placeholder = 'Choose file',
            accept,
            disabled = false,
            multiple = false,
            size = 'md',
            theme,
            className,
            testId,
            ...props
        } = this.props;

        const containerStyles = createFileInputContainerStyles(theme);
        const buttonStyles = createFileInputButtonStyles(theme, size, disabled);
        const hiddenStyles = createFileInputHiddenStyles();

        return (
            <div className={`${containerStyles} ${className || ''}`} data-testid={testId} {...props}>
                <input
                    ref={this.fileInputRef}
                    type="file"
                    className={hiddenStyles}
                    onChange={this.handleFileSelect}
                    accept={accept}
                    disabled={disabled}
                    multiple={multiple}
                />
                <button
                    type="button"
                    className={buttonStyles}
                    onClick={this.handleButtonClick}
                    disabled={disabled}
                >
                    {value ? value.name : placeholder}
                </button>
            </div>
        );
    }
}

export default FileInput;
