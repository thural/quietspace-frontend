/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode, createRef } from 'react';
import { css } from '@emotion/css';
import { ThemeTokens } from '@quiet-space/core-theming';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

export interface IFileUploadAreaProps {
  /** Callback when file is selected */
  onFileSelect: (file: File) => void;
  /** Accepted file types */
  accept?: string;
  /** Whether multiple files are allowed */
  multiple?: boolean;
  /** Whether drag and drop is enabled */
  dragDrop?: boolean;
  /** Upload area title */
  title?: string;
  /** Upload area description */
  description?: string;
  /** Button text */
  buttonText?: string;
  /** Whether the upload is in progress */
  isUploading?: boolean;
  /** Additional CSS class name */
  className?: string;
}

/**
 * File Upload Area Molecule Component
 * 
 * Drag and drop file upload area with click-to-upload functionality
 */
export class FileUploadArea extends PureComponent<IFileUploadAreaProps> {
  private fileInputRef = createRef<HTMLInputElement>();

  private handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const files = event.target.files;
    if (files && files.length > 0) {
      // Handle multiple files if enabled
      if (this.props.multiple) {
        Array.from(files).forEach(file => this.props.onFileSelect(file));
      } else {
        this.props.onFileSelect(files[0]);
      }
    }
  };

  private handleButtonClick = (): void => {
    this.fileInputRef.current?.click();
  };

  private handleDragOver = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    event.stopPropagation();
  };

  private handleDrop = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    event.stopPropagation();

    const files = event.dataTransfer.files;
    if (files && files.length > 0) {
      // Handle multiple files if enabled
      if (this.props.multiple) {
        Array.from(files).forEach(file => this.props.onFileSelect(file));
      } else {
        this.props.onFileSelect(files[0]);
      }
    }
  };

  public override render(): ReactNode {
    const {
      accept,
      multiple = false,
      dragDrop = true,
      title = 'Upload File',
      description = 'Click to browse or drag and drop your file here',
      buttonText = 'Select File',
      isUploading = false,
      className = ''
    } = this.props;

    return (
      <div
        className={`${this.getContainerStyles()} ${className}`}
        onDragOver={dragDrop ? this.handleDragOver : undefined}
        onDrop={dragDrop ? this.handleDrop : undefined}
      >
        <input
          ref={this.fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={this.handleFileSelect}
          className={this.getHiddenInputStyles()}
        />

        <Container className={this.getContentStyles()}>
          <Container className={this.getIconStyles()}>
            <Text size="48px" color="#9ca3af">📁</Text>
          </Container>

          <Text className={this.getTitleStyles()} size="20px" weight="bold" color="#374151">
            {title}
          </Text>

          <Text className={this.getDescriptionStyles()} size="14px" color="#6b7280">
            {description}
          </Text>

          <Button
            onClick={this.handleButtonClick}
            disabled={isUploading}
            variant="primary"
            size="md"
            className={this.getButtonStyles()}
            theme={{} as ThemeTokens}
          >
            {isUploading ? 'Uploading...' : buttonText}
          </Button>
        </Container>
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    padding: 40px 20px;
    background: #f9fafb;
    border: 2px dashed #d1d5db;
    border-radius: 8px;
    text-align: center;
    transition: all 0.2s ease;
    cursor: pointer;
    
    &:hover {
      border-color: #3b82f6;
      background: #eff6ff;
    }
    
    &:active {
      border-color: #2563eb;
      background: #dbeafe;
    }
  `;

  private getContentStyles = (): string => css`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  `;

  private getIconStyles = (): string => css`
    opacity: 0.6;
  `;

  private getTitleStyles = (): string => css`
    margin: 0;
  `;

  private getDescriptionStyles = (): string => css`
    margin: 0;
    line-height: 1.5;
  `;

  private getButtonStyles = (): string => css`
    margin-top: 8px;
  `;

  private getHiddenInputStyles = (): string => css`
    display: none;
  `;
}

export default FileUploadArea;
