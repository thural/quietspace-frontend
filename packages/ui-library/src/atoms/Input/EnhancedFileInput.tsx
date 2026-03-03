/**
 * Enhanced File Input Component
 * 
 * Enterprise-grade file input with drag-and-drop,
 * preview, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Import atoms for composition
import Text from '../Text';
import Button from '../Button';

/**
 * File Preview
 */
export interface IFilePreview {
  /** File object */
  file: File;
  /** Preview URL */
  url: string;
  /** File type */
  type: string;
}

/**
 * Enhanced File Input Props
 */
export interface IEnhancedFileInputProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Input variant */
  variant?: 'outline' | 'filled' | 'unstyled';
  
  /** Accept file types */
  accept?: string;
  
  /** Multiple files */
  multiple?: boolean;
  
  /** Maximum files */
  maxFiles?: number;
  
  /** Maximum file size (in bytes) */
  maxFileSize?: number;
  
  /** Show preview */
  showPreview?: boolean;
  
  /** Drag and drop enabled */
  dragDrop?: boolean;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Button text */
  buttonText?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On file select */
  onFileSelect?: (files: File[]) => void;
  
  /** On file remove */
  onFileRemove?: (index: number) => void;
  
  /** On error */
  onError?: (error: string) => void;
  
  /** Validation function */
  validate?: (files: File[]) => string | null;
  
  /** ARIA label for accessibility */
  ariaLabel?: string;
}

/**
 * Enhanced File Input Component
 * 
 * A comprehensive file input that provides drag-and-drop,
 * preview, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class EnhancedFileInput extends React.PureComponent<IEnhancedFileInputProps, { 
  selectedFiles: File[];
  previews: IFilePreview[];
  isDragging: boolean;
  errors: string[];
}> {
  static defaultProps: Partial<IEnhancedFileInputProps> = {
    size: 'md',
    variant: 'outline',
    multiple: false,
    showPreview: true,
    dragDrop: true,
    placeholder: 'Drop files here or click to browse',
    buttonText: 'Choose Files',
    testId: 'enhanced-file-input'
  };

  /**
   * Component state
   */
  public state = {
    selectedFiles: [],
    previews: [],
    isDragging: false,
    errors: []
  };

  private inputRef = React.createRef<HTMLInputElement>();
  private fileInputRef = React.createRef<HTMLInputElement>();

  /**
   * Handle file selection
   */
  private handleFileSelect = (files: FileList | null): void => {
    if (!files || this.props.disabled) return;
    
    const { multiple, maxFiles, maxFileSize, onFileSelect, onError, validate } = this.props;
    const fileArray = Array.from(files);
    const errors: string[] = [];
    const validFiles: File[] = [];
    
    // Validate file count
    if (!multiple && fileArray.length > 1) {
      errors.push('Only one file is allowed');
    } else if (maxFiles && fileArray.length > maxFiles) {
      errors.push(`Maximum ${maxFiles} files allowed`);
    }
    
    // Validate each file
    fileArray.forEach(file => {
      // File size validation
      if (maxFileSize && file.size > maxFileSize) {
        errors.push(`File "${file.name}" is too large (max ${this.formatFileSize(maxFileSize)})`);
        return;
      }
      
      validFiles.push(file);
    });
    
    // Custom validation
    if (validate) {
      const validationError = validate(validFiles);
      if (validationError) {
        errors.push(validationError);
      }
    }
    
    // Set errors
    this.setState({ errors });
    
    // Call error callback
    if (errors.length > 0 && onError) {
      onError(errors.join('; '));
    }
    
    // Process valid files
    if (validFiles.length > 0) {
      const newFiles = multiple ? [...this.state.selectedFiles, ...validFiles] : validFiles;
      this.setState({ selectedFiles: newFiles });
      
      // Generate previews
      this.generatePreviews(validFiles);
      
      // Call callback
      if (onFileSelect) {
        onFileSelect(newFiles);
      }
    }
  };

  /**
   * Generate file previews
   */
  private generatePreviews = (files: File[]): void => {
    const { showPreview } = this.props;
    
    if (!showPreview) return;
    
    const previews: IFilePreview[] = [];
    
    files.forEach(file => {
      if (this.isImageFile(file)) {
        const url = URL.createObjectURL(file);
        previews.push({
          file,
          url,
          type: file.type
        });
      }
    });
    
    this.setState(prevState => ({
      previews: [...prevState.previews, ...previews]
    }));
  };

  /**
   * Check if file is an image
   */
  private isImageFile = (file: File): boolean => {
    return file.type.startsWith('image/');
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

  /**
   * Handle file remove
   */
  private handleFileRemove = (index: number): void => {
    const { onFileRemove } = this.props;
    
    this.setState(prevState => {
      const newFiles = [...prevState.selectedFiles];
      const newPreviews = [...prevState.previews];
      
      // Revoke object URL to prevent memory leaks
      const preview = newPreviews[index];
      if (preview && preview.url.startsWith('blob:')) {
        URL.revokeObjectURL(preview.url);
      }
      
      newFiles.splice(index, 1);
      newPreviews.splice(index, 1);
      
      return {
        selectedFiles: newFiles,
        previews: newPreviews
      };
    });
    
    if (onFileRemove) {
      onFileRemove(index);
    }
  };

  /**
   * Handle drag over
   */
  private handleDragOver = (event: React.DragEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    
    if (this.props.dragDrop && !this.props.disabled) {
      this.setState({ isDragging: true });
    }
  };

  /**
   * Handle drag leave
   */
  private handleDragLeave = (event: React.DragEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    
    this.setState({ isDragging: false });
  };

  /**
   * Handle drop
   */
  private handleDrop = (event: React.DragEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    
    this.setState({ isDragging: false });
    
    if (this.props.dragDrop && !this.props.disabled) {
      this.handleFileSelect(event.dataTransfer.files);
    }
  };

  /**
   * Handle input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.handleFileSelect(event.target.files);
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    if (!this.props.disabled && this.fileInputRef.current) {
      this.fileInputRef.current.click();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IEnhancedFileInputProps): boolean => {
    if (!props.theme) {
      console.warn('EnhancedFileInput: theme prop is required');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, size, variant, disabled, dragDrop } = this.props;
    const { isDragging, errors } = this.state;
    
    const sizeMap: Record<string, { padding: string; minHeight: string }> = {
      sm: { padding: theme.spacing.md, minHeight: '80px' },
      md: { padding: theme.spacing.lg, minHeight: '120px' },
      lg: { padding: theme.spacing.xl, minHeight: '160px' }
    };
    
    const sizeStyles = sizeMap[size || 'md'] || sizeMap.md;
    
    const borderStyles = variant === 'outline' ? {
      border: `2px dashed ${errors.length > 0 ? theme.colors.semantic?.error : isDragging ? theme.colors.brand?.['500'] : theme.colors.border.primary}`,
      backgroundColor: theme.colors.background.primary
    } : variant === 'filled' ? {
      border: `2px dashed ${errors.length > 0 ? theme.colors.semantic?.error : isDragging ? theme.colors.brand?.['500'] : 'transparent'}`,
      backgroundColor: theme.colors.background.secondary
    } : {
      border: 'none',
      backgroundColor: 'transparent'
    };
    
    return {
      ...sizeStyles,
      ...borderStyles,
      borderRadius: theme.radius.lg,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden'
    };
  };

  /**
   * Render file preview
   */
  private renderFilePreview = (preview: IFilePreview, index: number): React.ReactNode => {
    const { theme } = this.props;
    
    return (
      <div
        key={index}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: theme.spacing.sm
        }}
      >
        {/* Preview Image */}
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: theme.radius.md,
            overflow: 'hidden',
            border: `1px solid ${theme.colors.border.primary}`
          }}
        >
          <img
            src={preview.url}
            alt={preview.file.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>
        
        {/* File Info */}
        <div style={{ textAlign: 'center', maxWidth: '100px' }}>
          <Text
            theme={theme}
            variant="caption"
            color="primary"
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {preview.file.name}
          </Text>
          <Text
            theme={theme}
            variant="caption"
            color="tertiary"
          >
            {this.formatFileSize(preview.file.size)}
          </Text>
        </div>
        
        {/* Remove Button */}
        <Button
          theme={theme}
          variant="ghost"
          size="xs"
          onClick={() => this.handleFileRemove(index)}
          style={{
            position: 'absolute',
            top: '-8px',
            right: '-8px',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: theme.colors.semantic?.error || '#ef4444',
            color: theme.colors.text.inverse || '#ffffff',
            border: 'none'
          }}
        >
          ×
        </Button>
      </div>
    );
  };

  /**
   * Render upload area
   */
  private renderUploadArea = (): React.ReactNode => {
    const { theme, placeholder, buttonText, disabled } = this.props;
    const { isDragging } = this.state;
    
    return (
      <div style={{ textAlign: 'center' }}>
        {/* Upload Icon */}
        <div style={{
          fontSize: '48px',
          marginBottom: theme.spacing.md,
          opacity: isDragging ? 1 : 0.6,
          transition: 'opacity 0.3s ease'
        }}>
          📁
        </div>
        
        {/* Placeholder Text */}
        <Text
          theme={theme}
          variant="body1"
          color="primary"
          style={{ marginBottom: theme.spacing.md }}
        >
          {placeholder}
        </Text>
        
        {/* Browse Button */}
        <Button
          theme={theme}
          variant="primary"
          size="md"
          disabled={disabled}
          onClick={this.handleClick}
        >
          {buttonText}
        </Button>
        
        {/* Hidden File Input */}
        <input
          ref={this.fileInputRef}
          type="file"
          accept={this.props.accept}
          multiple={this.props.multiple}
          disabled={disabled}
          style={{ display: 'none' }}
          onChange={this.handleInputChange}
          aria-label={this.props.ariaLabel}
        />
      </div>
    );
  };

  /**
   * Render errors
   */
  private renderErrors = (): React.ReactNode => {
    const { theme } = this.props;
    const { errors } = this.state;
    
    if (errors.length === 0) return null;
    
    return (
      <div style={{
        marginTop: theme.spacing.md,
        padding: theme.spacing.md,
        background: theme.colors.semantic?.error || '#ef4444',
        color: theme.colors.text.inverse || '#ffffff',
        borderRadius: theme.radius.md
      }}>
        {errors.map((error, index) => (
          <Text
            key={index}
            theme={theme}
            variant="body2"
            color="inverse"
            style={{ display: 'block', marginBottom: index < errors.length - 1 ? theme.spacing.xs : 0 }}
          >
            {error}
          </Text>
        ))}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      dragDrop,
      disabled,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const inputTheme = this.getTheme();
    const { selectedFiles, previews, isDragging } = this.state;

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={{
          width: '100%'
        }}
      >
        {/* Upload Area */}
        <div
          style={this.getContainerStyles()}
          onClick={this.handleClick}
          onDragOver={dragDrop ? this.handleDragOver : undefined}
          onDragLeave={dragDrop ? this.handleDragLeave : undefined}
          onDrop={dragDrop ? this.handleDrop : undefined}
        >
          {selectedFiles.length === 0 ? (
            this.renderUploadArea()
          ) : (
            <div style={{ width: '100%' }}>
              <Text
                theme={theme}
                variant="body2"
                color="secondary"
                style={{ marginBottom: theme.spacing.md }}
              >
                {selectedFiles.length} file(s) selected
              </Text>
            </div>
          )}
        </div>
        
        {/* File Previews */}
        {previews.length > 0 && (
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: theme.spacing.lg,
            marginTop: theme.spacing.lg,
            justifyContent: 'center'
          }}>
            {previews.map((preview, index) => 
              this.renderFilePreview(preview, index)
            )}
          </div>
        )}
        
        {/* Errors */}
        {this.renderErrors()}
      </div>
    );
  }

  /**
   * Component will unmount - cleanup object URLs
   */
  public componentWillUnmount(): void {
    this.state.previews.forEach(preview => {
      if (preview.url.startsWith('blob:')) {
        URL.revokeObjectURL(preview.url);
      }
    });
  }
}

export default EnhancedFileInput;
