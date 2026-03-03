import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IFileUploaderProps, IFileUploaderState, FileUploaderFile, FileUploaderStatus } from './interfaces/IFileUploader';
import {
  createFileUploaderStyles,
  createResponsiveStyles,
  createFileUploaderAnimations
} from './styles/FileUploader.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * FileUploader Component
 * 
 * Enterprise-grade file uploader component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */
class FileUploader extends React.PureComponent<IFileUploaderProps, IFileUploaderState> {
  static defaultProps: Partial<IFileUploaderProps> = {
    variant: 'default',
    size: 'md',
    mode: 'single',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading file uploader...',
    showFileList: true,
    showProgress: true,
    showPreview: true,
    showDragDrop: true,
    autoUpload: true,
    placeholder: 'Click to upload or drag and drop files here',
    ariaLive: 'polite'
  };

  private fileInputRef = React.createRef<HTMLInputElement>();
  private dropzoneRef = React.createRef<HTMLDivElement>();

  constructor(props: IFileUploaderProps) {
    super(props);

    this.state = {
      isMounted: false,
      files: props.value || props.defaultValue || [],
      isDragging: false,
      isUploading: false,
      uploadProgress: {},
      uploadErrors: {}
    };
  }

  /**
   * Component did mount - set up file uploader
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('dragover', this.handleDocumentDragOver);
    document.addEventListener('drop', this.handleDocumentDrop);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IFileUploaderProps): void {
    const { value } = this.props;
    const { files: stateFiles } = this.state;

    if (prevProps.value !== value) {
      this.setState({ files: value || [] });
    }
  }

  /**
   * Component will unmount - clean up file uploader
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('dragover', this.handleDocumentDragOver);
    document.removeEventListener('drop', this.handleDocumentDrop);
  }

  /**
   * Handle document drag over
   */
  private handleDocumentDragOver = (e: DragEvent): void => {
    e.preventDefault();
    e.stopPropagation();
  };

  /**
   * Handle document drop
   */
  private handleDocumentDrop = (e: DragEvent): void => {
    e.preventDefault();
    e.stopPropagation();
  };

  /**
   * Generate unique file ID
   */
  private generateFileId = (): string => {
    return `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  /**
   * Format file size
   */
  private formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(2));

    return `${formattedSize} ${sizes[i]}`;
  };

  /**
   * Get file preview URL
   */
  private getFilePreview = (file: File): string | null => {
    if (file.type.startsWith('image/')) {
      return URL.createObjectURL(file);
    }
    return null;
  };

  /**
   * Validate file
   */
  private validateFile = (file: File): { valid: boolean; error?: string } => {
    const { accept, maxSize, maxFiles } = this.props;
    const { files } = this.state;

    // Check file type
    if (accept && !accept.split(',').some(type => {
      const trimmedType = type.trim();
      if (trimmedType.startsWith('.')) {
        return file.name.toLowerCase().endsWith(trimmedType.toLowerCase());
      }
      return file.type.match(new RegExp(trimmedType.replace('*', '.*')));
    })) {
      return { valid: false, error: `File type ${file.type} is not allowed` };
    }

    // Check file size
    if (maxSize && file.size > maxSize) {
      return { valid: false, error: `File size ${this.formatFileSize(file.size)} exceeds maximum ${this.formatFileSize(maxSize)}` };
    }

    // Check number of files
    if (maxFiles && files.length >= maxFiles) {
      return { valid: false, error: `Maximum number of files (${maxFiles}) exceeded` };
    }

    return { valid: true };
  };

  /**
   * Handle file selection
   */
  private handleFileSelect = (files: FileList | null): void => {
    if (!files || files.length === 0) return;

    const { mode, onDrop, onFilesChange } = this.props;
    const { files: currentFiles } = this.state;

    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    const errors: string[] = [];

    // Validate files
    fileArray.forEach(file => {
      const validation = this.validateFile(file);
      if (validation.valid) {
        validFiles.push(file);
      } else {
        errors.push(validation.error || 'Invalid file');
      }
    });

    // Handle errors
    if (errors.length > 0) {
      console.error('File validation errors:', errors);
    }

    // Process valid files
    if (validFiles.length > 0) {
      const newFiles: FileUploaderFile[] = validFiles.map(file => ({
        id: this.generateFileId(),
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'idle',
        preview: this.getFilePreview(file)
      }));

      const updatedFiles = mode === 'single' ? newFiles : [...currentFiles, ...newFiles];

      this.setState({ files: updatedFiles });
      onDrop?.(validFiles);
      onFilesChange?.(updatedFiles);

      // Auto upload
      if (this.props.autoUpload) {
        this.uploadFiles(newFiles);
      }
    }
  };

  /**
   * Handle input change
   */
  private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    this.handleFileSelect(e.target.files);
  };

  /**
   * Handle drag enter
   */
  private handleDragEnter = (e: React.DragEvent): void => {
    const { disabled, readonly, onDragEnter } = this.props;

    if (disabled || readonly) return;

    e.preventDefault();
    e.stopPropagation();

    this.setState({ isDragging: true });
    onDragEnter?.(e);
  };

  /**
   * Handle drag leave
   */
  private handleDragLeave = (e: React.DragEvent): void => {
    const { disabled, readonly, onDragLeave } = this.props;

    if (disabled || readonly) return;

    e.preventDefault();
    e.stopPropagation();

    this.setState({ isDragging: false });
    onDragLeave?.(e);
  };

  /**
   * Handle drag over
   */
  private handleDragOver = (e: React.DragEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    e.preventDefault();
    e.stopPropagation();
  };

  /**
   * Handle drop
   */
  private handleDrop = (e: React.DragEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    e.preventDefault();
    e.stopPropagation();

    this.setState({ isDragging: false });
    this.handleFileSelect(e.dataTransfer.files);
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    const { disabled, readonly, onClick } = this.props;

    if (disabled || readonly) return;

    onClick?.();
    this.fileInputRef.current?.click();
  };

  /**
   * Upload files
   */
  private uploadFiles = async (files: FileUploaderFile[]): Promise<void> => {
    const { onUpload, onProgress } = this.props;

    if (!onUpload) return;

    this.setState({ isUploading: true });

    try {
      const uploadedFiles = await onUpload(files.map(f => {
        const file = new File([f.name], f.name, { type: f.type });
        Object.defineProperty(file, 'size', { value: f.size });
        return file;
      }));

      // Update file statuses
      const updatedFiles = this.state.files.map(file => {
        const uploadedFile = uploadedFiles.find(uf => uf.name === file.name);
        if (uploadedFile) {
          return {
            ...file,
            status: 'success',
            url: uploadedFile.url,
            preview: uploadedFile.preview || file.preview
          };
        }
        return file;
      });

      this.setState({
        files: updatedFiles,
        isUploading: false
      });

    } catch (error) {
      console.error('Upload error:', error);

      // Update file statuses to error
      const updatedFiles = this.state.files.map(file => ({
        ...file,
        status: 'error',
        error: error instanceof Error ? error.message : 'Upload failed'
      }));

      this.setState({
        files: updatedFiles,
        isUploading: false
      });
    }
  };

  /**
   * Handle remove file
   */
  private handleRemoveFile = (file: FileUploaderFile): void => {
    const { disabled, readonly, onRemove, onFilesChange } = this.props;

    if (disabled || readonly) return;

    const updatedFiles = this.state.files.filter(f => f.id !== file.id);

    this.setState({ files: updatedFiles });
    onRemove?.(file);
    onFilesChange?.(updatedFiles);
  };

  /**
   * Handle retry file
   */
  private handleRetryFile = (file: FileUploaderFile): void => {
    const { disabled, readonly, onRetry } = this.props;

    if (disabled || readonly) return;

    // Reset file status
    const updatedFiles = this.state.files.map(f =>
      f.id === file.id ? { ...f, status: 'idle', error: undefined } : f
    );

    this.setState({ files: updatedFiles });
    onRetry?.(file);

    // Re-upload the file
    this.uploadFiles([file]);
  };

  /**
   * Render file item
   */
  private renderFileItem = (file: FileUploaderFile, index: number): ReactNode => {
    const { fileRender, showProgress, showPreview, theme } = this.props;

    if (fileRender) {
      return fileRender(file, index);
    }

    return (
      <Container key={file.id} variant="default" className={`file-uploader-item ${file.status || 'idle'}`}>
        {showPreview && file.preview && (
          <Container variant="default" className="file-uploader-preview">
            <Image src={file.preview} alt={file.name} className="file-preview-image" />
          </Container>
        )}

        {!showPreview && (
          <Container variant="default" className="file-uploader-preview">
            <Text variant="body1" className="file-preview-icon">📄</Text>
          </Container>
        )}

        <Container variant="default" className="file-uploader-info">
          <Container variant="default" className="file-uploader-name" title={file.name}>
            <Text variant="body2">{file.name}</Text>
          </Container>

          <Container variant="default" className="file-uploader-details">
            <Text variant="body2" className="file-uploader-size">
              {this.formatFileSize(file.size)}
            </Text>
            <Text variant="body2" className="file-uploader-type">
              {file.type || 'Unknown'}
            </Text>
          </Container>

          {file.error && (
            <Container variant="default" className="file-uploader-error">
              <Text variant="body2">{file.error}</Text>
            </Container>
          )}
        </Container>

        <Container variant="default" className="file-uploader-actions">
          {file.status === 'uploading' && showProgress && (
            <Container variant="default" className="file-uploader-progress">
              <Container variant="default" className="progress-bar">
                <Container
                  variant="default"
                  className="progress-fill"
                  style={{ width: `${file.progress || 0}%` }}
                />
              </Container>
            </Container>
          )}

          {file.status === 'error' && (
            <Button
              variant="ghost"
              size="xs"
              theme={theme}
              className="file-uploader-action retry"
              onClick={() => this.handleRetryFile(file)}
            >
              <Text variant="body2">🔄</Text>
            </Button>
          )}

          <Button
            variant="ghost"
            size="xs"
            theme={theme}
            className="file-uploader-action remove"
            onClick={() => this.handleRemoveFile(file)}
          >
            <Text variant="body2">✕</Text>
          </Button>
        </Container>
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="file-uploader-loading">
        <StatusIndicator
          theme={this.props.theme}
          status="loading"
          size="sm"
          variant="subtle"
        />
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 FileUploader Error
        </div>

        <Text variant="body2" className={css`margin: 0 0 ${theme.spacing.md} 0; font-size: ${theme.typography.fontSize.base};`}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          🔄 Reload
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      mode = 'single',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showFileList = true,
      showProgress = true,
      showPreview = true,
      showDragDrop = true,
      placeholder,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, files, isDragging, isUploading } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const fileUploaderStyles = createFileUploaderStyles(theme, {
      variant,
      size,
      mode,
      bordered,
      disabled,
      loading,
      showFileList,
      showProgress,
      showPreview,
      showDragDrop,
      isDragging,
      hasFiles: files.length > 0
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createFileUploaderAnimations();

    return (
      <Container
        variant="default"
        className={css`${fileUploaderStyles} ${responsiveStyles} ${animations}`}
        role="group"
        aria-label={ariaLabel || 'File Uploader'}
        aria-live={ariaLive}
        testId={testId}
        id={id}
      >
        <Container variant="default" className="file-uploader-wrapper">
          <Container variant="default" className="file-uploader-header">
            <Container variant="default" className="file-uploader-title">
              <Text variant="h4">
                {files.length > 0 ? `${files.length} file${files.length !== 1 ? 's' : ''} selected` : 'File Uploader'}
              </Text>
            </Container>

            <Container variant="default" className="file-uploader-actions">
              <Button
                variant="primary"
                size="sm"
                type="button"
                className="file-uploader-button"
                disabled={disabled || readonly || isUploading}
                onClick={this.handleClick}
                theme={theme}
              >
                <Text variant="body2">📁 Choose Files</Text>
              </Button>
            </Container>
          </Container>

          <Container variant="default" className="file-uploader-content">
            {showDragDrop && (
              <Container
                variant="default"
                ref={this.dropzoneRef}
                className={`file-uploader-dropzone ${isDragging ? 'dragging' : ''}`}
                onDragEnter={this.handleDragEnter}
                onDragOver={this.handleDragOver}
                onDragLeave={this.handleDragLeave}
                onDrop={this.handleDrop}
                onClick={this.handleClick}
              >
                <Text variant="body1" className="file-uploader-icon">📁</Text>
                <Text variant="body1" className="file-uploader-text">{placeholder}</Text>
                <Text variant="body2" className="file-uploader-hint">
                  {mode === 'single' ? 'Single file only' : 'Multiple files allowed'}
                </Text>
              </Container>
            )}

            <input
              ref={this.fileInputRef}
              type="file"
              className="file-uploader-input"
              multiple={mode === 'multiple'}
              accept={this.props.accept}
              disabled={disabled || readonly}
              onChange={this.handleInputChange}
            />
          </Container>

          {showFileList && files.length > 0 && (
            <Container variant="default" className="file-uploader-list">
              {files.map((file, index) => this.renderFileItem(file, index))}
            </Container>
          )}
        </Container>
      </Container>
    );
  }
}

export default FileUploader;
