/**
 * Dropzone Component
 * 
 * Enterprise-grade dropzone with file upload, progress tracking,
 * validation, and comprehensive drag and drop support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IDropzoneProps, 
  IDropzoneState,
  DropzoneFileProgress,
  DropzoneValidationRule
} from './interfaces/Dropzones.types';
import {
  createDropzoneStyles,
  createDropzoneOverlayStyles,
  createFilePreviewStyles,
  createDropzoneProgressStyles,
  createFileListStyles
} from './styles/Dropzones.styles';

// Import atoms for composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Dropzone Component
 * 
 * A comprehensive dropzone component that provides file upload,
 * progress tracking, validation, and visual feedback.
 * Follows atomic design principles as a molecule component.
 */
export class Dropzone extends React.PureComponent<IDropzoneProps, IDropzoneState> {
  static defaultProps: Partial<IDropzoneProps> = {
    config: {
      multiple: false,
      showPreview: true,
      showProgress: true,
      showFileList: true,
      clickToBrowse: true,
      autoUpload: true,
      simultaneousUploads: 3
    },
    variant: 'default',
    size: 'md',
    disabled: false,
    readonly: false,
    testId: 'dropzone'
  };

  private dropzoneRef = React.createRef<HTMLDivElement>();
  private fileInputRef = React.createRef<HTMLInputElement>();
  private dragCounter = 0;
  private uploadQueue: File[] = [];
  private activeUploads: Map<string, AbortController> = new Map();

  constructor(props: IDropzoneProps) {
    super(props);
    
    this.state = {
      isDragActive: false,
      isValidDrop: true,
      isUploading: false,
      progress: [],
      validationErrors: [],
      totalProgress: 0,
      totalSpeed: 0,
      totalEta: 0,
      isPaused: false
    };
  }

  /**
   * Component did mount - initialize event listeners
   */
  public componentDidMount(): void {
    this.initializeEventListeners();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IDropzoneProps): void {
    if (prevProps.progress !== this.props.progress) {
      this.setState({ 
        progress: this.props.progress || [],
        totalProgress: this.calculateTotalProgress(this.props.progress || []),
        totalSpeed: this.calculateTotalSpeed(this.props.progress || []),
        totalEta: this.calculateTotalEta(this.props.progress || [])
      });
    }
  }

  /**
   * Component will unmount - cleanup event listeners
   */
  public componentWillUnmount(): void {
    this.cleanupEventListeners();
    this.cancelAllUploads();
  }

  /**
   * Initialize event listeners
   */
  private initializeEventListeners = (): void => {
    // Document-level drag events
    document.addEventListener('dragenter', this.handleDocumentDragEnter);
    document.addEventListener('dragover', this.handleDocumentDragOver);
    document.addEventListener('dragleave', this.handleDocumentDragLeave);
    document.addEventListener('drop', this.handleDocumentDrop);
  };

  /**
   * Cleanup event listeners
   */
  private cleanupEventListeners = (): void => {
    document.removeEventListener('dragenter', this.handleDocumentDragEnter);
    document.removeEventListener('dragover', this.handleDocumentDragOver);
    document.removeEventListener('dragleave', this.handleDocumentDragLeave);
    document.removeEventListener('drop', this.handleDocumentDrop);
  };

  /**
   * Handle document drag enter
   */
  private handleDocumentDragEnter = (event: DragEvent): void => {
    this.dragCounter++;
    this.setState({ isDragActive: true });
  };

  /**
   * Handle document drag over
   */
  private handleDocumentDragOver = (event: DragEvent): void => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  };

  /**
   * Handle document drag leave
   */
  private handleDocumentDragLeave = (event: DragEvent): void => {
    this.dragCounter--;
    if (this.dragCounter === 0) {
      this.setState({ isDragActive: false });
    }
  };

  /**
   * Handle document drop
   */
  private handleDocumentDrop = async (event: DragEvent): Promise<void> => {
    event.preventDefault();
    this.dragCounter = 0;
    
    const { config, onDrop, onFilesAdded } = this.props;
    const files = Array.from(event.dataTransfer.files);
    
    this.setState({ isDragActive: false });
    
    if (files.length === 0) return;
    
    // Validate files
    const validationErrors = this.validateFiles(files);
    if (validationErrors.length > 0) {
      this.setState({ validationErrors });
      if (this.props.onValidationError) {
        this.props.onValidationError(validationErrors);
      }
      return;
    }
    
    this.setState({ validationErrors: [] });
    
    if (config?.autoUpload !== false) {
      await this.handleFileUpload(files);
    } else {
      if (onFilesAdded) {
        onFilesAdded(files);
      }
      if (onDrop) {
        onDrop(files);
      }
    }
  };

  /**
   * Handle dropzone drag enter
   */
  private handleDragEnter = (event: DragEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    
    const { config, onDragEnter } = this.props;
    const files = Array.from(event.dataTransfer.files);
    
    const isValidDrop = this.validateFiles(files).length === 0;
    this.setState({ isValidDrop });
    
    if (onDragEnter) {
      onDragEnter(event);
    }
  };

  /**
   * Handle dropzone drag over
   */
  private handleDragOver = (event: DragEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    
    const { onDragOver } = this.props;
    if (onDragOver) {
      onDragOver(event);
    }
  };

  /**
   * Handle dropzone drag leave
   */
  private handleDragLeave = (event: DragEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    
    const { onDragLeave } = this.props;
    if (onDragLeave) {
      onDragLeave(event);
    }
  };

  /**
   * Handle dropzone drop
   */
  private handleDrop = async (event: DragEvent): Promise<void> => {
    event.preventDefault();
    event.stopPropagation();
    
    const { config, onDrop, onFilesAdded } = this.props;
    const files = Array.from(event.dataTransfer.files);
    
    if (files.length === 0) return;
    
    // Validate files
    const validationErrors = this.validateFiles(files);
    if (validationErrors.length > 0) {
      this.setState({ validationErrors });
      if (this.props.onValidationError) {
        this.props.onValidationError(validationErrors);
      }
      return;
    }
    
    this.setState({ validationErrors: [] });
    
    if (config?.autoUpload !== false) {
      await this.handleFileUpload(files);
    } else {
      if (onFilesAdded) {
        onFilesAdded(files);
      }
      if (onDrop) {
        onDrop(files);
      }
    }
  };

  /**
   * Handle file input change
   */
  private handleFileInputChange = async (event: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    // Validate files
    const validationErrors = this.validateFiles(Array.from(files));
    if (validationErrors.length > 0) {
      this.setState({ validationErrors });
      if (this.props.onValidationError) {
        this.props.onValidationError(validationErrors);
      }
      return;
    }
    
    this.setState({ validationErrors: [] });
    
    if (this.props.config?.autoUpload !== false) {
      await this.handleFileUpload(Array.from(files));
    } else if (this.props.onFilesAdded) {
      this.props.onFilesAdded(Array.from(files));
    }
  };

  /**
   * Handle file upload
   */
  private handleFileUpload = async (files: File[]): Promise<void> => {
    const { config, onFileUpload, simultaneousUploads = 3 } = this.props;
    
    this.setState({ isUploading: true });
    
    // Add files to queue
    this.uploadQueue.push(...files);
    
    // Process upload queue
    const uploadPromises: Promise<DropzoneFileProgress>[] = [];
    
    for (let i = 0; i < Math.min(simultaneousUploads, this.uploadQueue.length); i++) {
      const file = this.uploadQueue.shift();
      if (!file) break;
      
      const uploadPromise = this.uploadFile(file);
      uploadPromises.push(uploadPromise);
    }
    
    // Wait for all uploads to complete
    try {
      const results = await Promise.all(uploadPromises);
      
      // Update progress state
      this.setState(prevState => ({
        progress: [...prevState.progress, ...results],
        totalProgress: this.calculateTotalProgress([...prevState.progress, ...results]),
        totalSpeed: this.calculateTotalSpeed([...prevState.progress, ...results]),
        totalEta: this.calculateTotalEta([...prevState.progress, ...results])
      }));
      
      if (this.props.onProgress) {
        this.props.onProgress(this.state.progress);
      }
    } catch (error) {
      console.error('File upload failed:', error);
    } finally {
      // Check if there are more files to upload
      if (this.uploadQueue.length > 0) {
        setTimeout(() => this.handleFileUpload([]), 100);
      } else {
        this.setState({ isUploading: false });
      }
    }
  };

  /**
   * Upload individual file
   */
  private uploadFile = async (file: File): Promise<DropzoneFileProgress> => {
    const { onFileUpload } = this.props;
    const fileId = Math.random().toString(36);
    
    // Create abort controller
    const abortController = new AbortController();
    this.activeUploads.set(fileId, abortController);
    
    // Create file progress object
    const fileProgress: DropzoneFileProgress = {
      id: fileId,
      file,
      progress: 0,
      status: 'pending',
      speed: 0,
      eta: 0,
      metadata: {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      }
    };
    
    // Add to progress state immediately
    this.setState(prevState => ({
      progress: [...prevState.progress, fileProgress]
    }));
    
    try {
      let result: DropzoneFileProgress;
      
      if (onFileUpload) {
        result = await onFileUpload(file);
      } else {
        // Simulate upload
        result = await this.simulateFileUpload(fileProgress, abortController.signal);
      }
      
      // Remove from active uploads
      this.activeUploads.delete(fileId);
      
      return result;
    } catch (error) {
      // Remove from active uploads
      this.activeUploads.delete(fileId);
      
      return {
        ...fileProgress,
        status: 'error',
        error: error instanceof Error ? error.message : 'Upload failed'
      };
    }
  };

  /**
   * Simulate file upload
   */
  private simulateFileUpload = async (
    fileProgress: DropzoneFileProgress,
    signal: AbortSignal
  ): Promise<DropzoneFileProgress> => {
    const totalSize = fileProgress.file.size;
    let uploadedSize = 0;
    const startTime = Date.now();
    
    // Update status to uploading
    this.setState(prevState => ({
      progress: prevState.progress.map(p => 
        p.id === fileProgress.id 
          ? { ...p, status: 'uploading' as const }
          : p
      )
    }));
    
    return new Promise((resolve, reject) => {
      const uploadInterval = setInterval(() => {
        if (signal.aborted) {
          clearInterval(uploadInterval);
          reject(new Error('Upload cancelled'));
          return;
        }
        
        // Simulate upload progress
        const chunkSize = 1024 * 100; // 100KB chunks
        uploadedSize = Math.min(uploadedSize + chunkSize, totalSize);
        const progress = (uploadedSize / totalSize) * 100;
        const elapsed = (Date.now() - startTime) / 1000;
        const speed = uploadedSize / elapsed;
        const remaining = totalSize - uploadedSize;
        const eta = remaining / speed;
        
        // Update progress
        this.setState(prevState => ({
          progress: prevState.progress.map(p => 
            p.id === fileProgress.id 
              ? { ...p, progress, speed, eta }
              : p
          )
        }));
        
        if (uploadedSize >= totalSize) {
          clearInterval(uploadInterval);
          
          const completedFile = {
            ...fileProgress,
            status: 'success' as const,
            progress: 100,
            speed,
            eta: 0
          };
          
          this.setState(prevState => ({
            progress: prevState.progress.map(p => 
              p.id === fileProgress.id 
                ? completedFile
                : p
            )
          }));
          
          resolve(completedFile);
        }
      }, 100);
    });
  };

  /**
   * Handle file remove
   */
  private handleFileRemove = (file: DropzoneFileProgress): void => {
    const { onFileRemoved } = this.props;
    
    // Cancel upload if in progress
    const abortController = this.activeUploads.get(file.id);
    if (abortController) {
      abortController.abort();
    }
    
    // Remove from progress
    this.setState(prevState => ({
      progress: prevState.progress.filter(p => p.id !== file.id)
    }));
    
    if (onFileRemoved) {
      onFileRemoved(file);
    }
  };

  /**
   * Handle file retry
   */
  private handleFileRetry = async (file: DropzoneFileProgress): Promise<void> => {
    // Remove from progress and re-upload
    this.handleFileRemove(file);
    await this.handleFileUpload([file.file]);
  };

  /**
   * Handle file cancel
   */
  private handleFileCancel = (file: DropzoneFileProgress): void => {
    this.handleFileRemove(file);
  };

  /**
   * Handle file pause
   */
  private handleFilePause = (file: DropzoneFileProgress): void => {
    this.setState(prevState => ({
      progress: prevState.progress.map(p => 
        p.id === file.id 
          ? { ...p, status: 'paused' as const }
          : p
      )
    }));
  };

  /**
   * Handle file resume
   */
  private handleFileResume = async (file: DropzoneFileProgress): Promise<void> => {
    // Resume upload
    this.setState(prevState => ({
      progress: prevState.progress.map(p => 
        p.id === file.id 
          ? { ...p, status: 'uploading' as const }
          : p
      )
    }));
    
    // Continue upload simulation
    await this.simulateFileUpload(file, new AbortController().signal);
  };

  /**
   * Trigger file input
   */
  private triggerFileInput = (): void => {
    if (this.fileInputRef.current) {
      this.fileInputRef.current.click();
    }
  };

  /**
   * Validate files
   */
  private validateFiles = (files: File[]): string[] => {
    const { config } = this.props;
    const errors: string[] = [];
    
    if (!config) return errors;
    
    // Check file count
    if (config.maxFiles && files.length > config.maxFiles) {
      errors.push(`Maximum ${config.maxFiles} files allowed`);
    }
    
    // Check total size
    if (config.maxTotalSize) {
      const totalSize = files.reduce((sum, file) => sum + file.size, 0);
      if (totalSize > config.maxTotalSize) {
        errors.push(`Total size exceeds maximum limit of ${this.formatFileSize(config.maxTotalSize)}`);
      }
    }
    
    // Check individual files
    files.forEach(file => {
      // Check file size
      if (config.maxFileSize && file.size > config.maxFileSize) {
        errors.push(`File ${file.name} exceeds maximum size of ${this.formatFileSize(config.maxFileSize)}`);
      }
      
      // Check file types
      if (config.accept && config.accept.length > 0) {
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
        if (!config.accept.includes(fileExtension) && !config.accept.includes(file.type)) {
          errors.push(`File type ${fileExtension} is not allowed`);
        }
      }
      
      // Check image dimensions
      if (config.imageDimensions && file.type.startsWith('image/')) {
        // This would require actual image loading to check dimensions
        // For now, we'll skip dimension validation
      }
      
      // Custom validation rules
      if (config.validation) {
        config.validation.forEach(rule => {
          if (!rule.validate(file)) {
            errors.push(rule.message);
          }
        });
      }
    });
    
    return errors;
  };

  /**
   * Cancel all uploads
   */
  private cancelAllUploads = (): void => {
    this.activeUploads.forEach((controller, id) => {
      controller.abort();
    });
    this.activeUploads.clear();
  };

  /**
   * Calculate total progress
   */
  private calculateTotalProgress = (progress: DropzoneFileProgress[]): number => {
    if (progress.length === 0) return 0;
    
    const totalSize = progress.reduce((sum, p) => sum + p.file.size, 0);
    const uploadedSize = progress.reduce((sum, p) => {
      return sum + (p.file.size * (p.progress / 100));
    }, 0);
    
    return totalSize > 0 ? (uploadedSize / totalSize) * 100 : 0;
  };

  /**
   * Calculate total speed
   */
  private calculateTotalSpeed = (progress: DropzoneFileProgress[]): number => {
    const uploadingFiles = progress.filter(p => p.status === 'uploading');
    if (uploadingFiles.length === 0) return 0;
    
    const totalSpeed = uploadingFiles.reduce((sum, p) => sum + (p.speed || 0), 0);
    return totalSpeed / uploadingFiles.length;
  };

  /**
   * Calculate total ETA
   */
  private calculateTotalEta = (progress: DropzoneFileProgress[]): number => {
    const uploadingFiles = progress.filter(p => p.status === 'uploading');
    if (uploadingFiles.length === 0) return 0;
    
    const totalEta = uploadingFiles.reduce((sum, p) => sum + (p.eta || 0), 0);
    return totalEta / uploadingFiles.length;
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
   * Validates component props
   */
  private validateProps = (props: IDropzoneProps): boolean => {
    return true; // All props are optional
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('Dropzone component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): React.ReactNode => {
    const { theme, emptyState } = this.props;
    
    if (emptyState) {
      return <div>{emptyState}</div>;
    }
    
    return (
      <div style={{ textAlign: 'center', padding: theme.spacing.xl }}>
        <div style={{ fontSize: '3rem', marginBottom: theme.spacing.md, opacity: 0.5 }}>
          📁
        </div>
        <div style={{ fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.medium, marginBottom: theme.spacing.sm }}>
          Drag & Drop Files Here
        </div>
        <div style={{ fontSize: theme.typography.fontSize.base, color: theme.colors.text.secondary }}>
          or click to browse
        </div>
      </div>
    );
  };

  /**
   * Render file list
   */
  private renderFileList = (): React.ReactNode => {
    const { theme, config, progress } = this.props;
    
    if (!config?.showFileList || progress.length === 0) return null;
    
    const fileListStyles = createFileListStyles(theme, {
      variant: 'default',
      showPreviews: config.showPreview,
      showProgress: config.showProgress,
      showActions: true
    });
    
    return (
      <div className={fileListStyles}>
        {progress.map(file => (
          <div key={file.id} className="file-item">
            {config.showPreview && (
              <div className="preview-image">
                {file.metadata?.type?.startsWith('image/') ? (
                  <img 
                    src={file.preview} || ''} 
                    alt={file.metadata?.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  '📄'
                )}
              </div>
            )}
            
            <div className="preview-info">
              <div className="file-name">{file.metadata?.name || file.file.name}</div>
              <div className="file-size">{this.formatFileSize(file.file.size)}</div>
              <div className={`file-status status-${file.status}`}>
                {file.status === 'pending' && '⏳'}
                {file.status === 'uploading' && '⬆️'}
                {file.status === 'success' && '✅'}
                {file.status === 'error' && '❌'}
                {file.status === 'paused' && '⏸️'}
              </div>
            </div>
            
            <div className="preview-actions">
              {file.status === 'uploading' && (
                <button 
                  className="action-button cancel"
                  onClick={() => this.handleFileCancel(file)}
                  title="Cancel upload"
                >
                  ✕
                </button>
              )}
              
              {file.status === 'paused' && (
                <button 
                  className="action-button resume"
                  onClick={() => this.handleFileResume(file)}
                  title="Resume upload"
                >
                  ▶️
                </button>
              )}
              
              {file.status === 'error' && (
                <button 
                  className="action-button retry"
                  onClick={() => this.handleFileRetry(file)}
                  title="Retry upload"
                >
                  🔄
                </button>
              )}
              
              <button 
                className="action-button remove"
                onClick={() => this.handleFileRemove(file)}
                title="Remove file"
              >
                🗑️
              </button>
            </div>
          </div>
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
      config,
      variant,
      size,
      disabled,
      readonly,
      className,
      testId,
      children,
      emptyState
    } = this.props;

    const { isDragActive, isValidDrop, isUploading, progress } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const dropzoneTheme = this.getTheme();

    // Generate styles
    const dropzoneStyles = createDropzoneStyles(dropzoneTheme, {
      variant,
      size,
      active: isDragActive,
      isValid: isValidDrop,
      disabled,
      readonly
    });
    
    const overlayStyles = createDropzoneOverlayStyles(dropzoneTheme, {
      active: isDragActive,
      isValid: isValidDrop,
      type: isDragActive ? 'drag' : undefined
    });

    // Combine class names
    const combinedClassName = [
      dropzoneStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        ref={this.dropzoneRef}
        className={combinedClassName}
        data-testid={testId}
        onDragEnter={this.handleDragEnter}
        onDragOver={this.handleDragOver}
        onDragLeave={this.handleDragLeave}
        onDrop={this.handleDrop}
        onClick={config?.clickToBrowse !== false ? this.triggerFileInput : undefined}
      >
        {/* Hidden file input */}
        <input
          ref={this.fileInputRef}
          type="file"
          multiple={config?.multiple}
          accept={config?.accept?.join(',')}
          onChange={this.handleFileInputChange}
          style={{ display: 'none' }}
        />
        
        {/* Drag overlay */}
        {isDragActive && (
          <div className={overlayStyles}>
            <div className="overlay-content">
              <div className="overlay-icon">
                {isValidDrop ? '📁' : '🚫'}
              </div>
              <div className="overlay-text">
                {isValidDrop ? 'Drop files here' : 'Invalid file type'}
              </div>
            </div>
          </div>
        )}
        
        {/* Dropzone content */}
        {progress.length === 0 ? (
          children || this.renderEmptyState()
        ) : (
          this.renderFileList()
        )}
      </div>
    );
  }
}

export default Dropzone;
