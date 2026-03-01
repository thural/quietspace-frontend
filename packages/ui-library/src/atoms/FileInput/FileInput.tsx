
/** @jsx jsx */
import { PureComponent, ReactNode, createRef } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { IFileInputProps } from './interfaces/IFileInput';
import {
    createFileInputContainerStyles,
    createFileInputButtonStyles,
    createFileInputHiddenStyles,
    createDragActiveStyles
} from './styles/FileInput.styles';

/**
 * FileInput Atom Component
 * 
 * Enterprise-grade file input component with atomic composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class FileInput extends PureComponent<IFileInputProps> {
    private fileInputRef = createRef<HTMLInputElement>();
    private dragCounter = 0;

    constructor(props: IFileInputProps) {
        super(props);
    }

    /**
     * Handle file selection
     */
    private handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>): void => {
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
     * Handle drag over
     */
    private handleDragOver = (event: React.DragEvent<HTMLDivElement>): void => {
        event.preventDefault();
        event.stopPropagation();
    };

    /**
     * Handle drag enter
     */
    private handleDragEnter = (event: React.DragEvent<HTMLDivElement>): void => {
        event.preventDefault();
        event.stopPropagation();
        this.dragCounter++;
    };

    /**
     * Handle drag leave
     */
    private handleDragLeave = (event: React.DragEvent<HTMLDivElement>): void => {
        event.preventDefault();
        event.stopPropagation();
        this.dragCounter--;
    };

    /**
     * Handle drop
     */
    private handleDrop = (event: React.DragEvent<HTMLDivElement>): void => {
        event.preventDefault();
        event.stopPropagation();
        this.dragCounter = 0;

        const { onChange, multiple, accept } = this.props;

        if (onChange) {
            const files = Array.from(event.dataTransfer.files);

            // Filter by accept attribute if provided
            const filteredFiles = accept ? this.filterFilesByAccept(files, accept) : files;

            if (multiple) {
                onChange(filteredFiles);
            } else {
                onChange(filteredFiles[0] || null);
            }
        }
    };

    /**
     * Filter files by accept attribute
     */
    private filterFilesByAccept = (files: File[], accept: string): File[] => {
        const acceptTypes = accept.split(',').map(type => type.trim());

        return files.filter(file => {
            return acceptTypes.some(acceptType => {
                if (acceptType.startsWith('.')) {
                    return file.name.toLowerCase().endsWith(acceptType.toLowerCase());
                }
                // Handle MIME types
                return file.type.includes(acceptType.replace('*', ''));
            });
        });
    };

    /**
     * Get file input CSS classes
     */
    private getFileInputClasses = (): string => {
        const { theme, variant = 'default', size = 'md', className, disabled = false } = this.props;
        const isDragActive = this.dragCounter > 0;

        return createFileInputContainerStyles(theme, variant, size, disabled, isDragActive, className);
    };

    /**
     * Get button CSS classes
     */
    private getButtonClasses = (): string => {
        const { theme, size = 'md', disabled = false } = this.props;

        return createFileInputButtonStyles(theme, size, disabled);
    };

    /**
     * Render file info
     */
    private renderFileInfo = (): ReactNode => {
        const { value } = this.props;

        if (!value) return null;

        const { theme } = this.props;
        const fileSize = value.size ? this.formatFileSize(value.size) : '';

        return (
            <div className={css`
        margin-top: ${theme.spacing.sm};
        padding: ${theme.spacing.sm};
        background: ${theme.colors.neutral[50]};
        border-radius: ${theme.radius.sm};
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
      `}>
                <div className={css`
          font-weight: ${theme.typography.fontWeight.medium};
          color: ${theme.colors.text.primary};
        `}>
                    {value.name}
                </div>
                {fileSize && (
                    <div className={css`
            font-size: ${theme.typography.fontSize.xs};
            color: ${theme.colors.text.tertiary};
          `}>
                        {fileSize}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Format file size
     */
    private formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    render(): ReactNode {
        const {
            theme,
            value,
            onChange,
            placeholder = 'Choose file',
            accept,
            disabled = false,
            multiple = false,
            size = 'md',
            className,
            testId,
            id,
            style,
            ...rest
        } = this.props;

        return (
            <div
                test-id={testId}
                className={this.getFileInputClasses()}
                id={id?.toString()}
                style={style}
                onDragOver={this.handleDragOver}
                onDragEnter={this.handleDragEnter}
                onDragLeave={this.handleDragLeave}
                onDrop={this.handleDrop}
                {...rest}
            >
                <input
                    ref={this.fileInputRef}
                    type="file"
                    className={createFileInputHiddenStyles()}
                    onChange={this.handleFileSelect}
                    accept={accept}
                    disabled={disabled}
                    multiple={multiple}
                    aria-label={placeholder}
                />

                <button
                    type="button"
                    className={this.getButtonClasses()}
                    onClick={this.handleButtonClick}
                    disabled={disabled}
                    aria-label={placeholder}
                >
                    {value ? value.name : placeholder}
                </button>

                {this.renderFileInfo()}
            </div>
        );
    }
}

export default FileInput;
