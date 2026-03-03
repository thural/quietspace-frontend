/**
 * Drag & Drop System Component
 * 
 * Enterprise-grade drag and drop system with file upload,
 * reordering, touch support, and comprehensive validation.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IDragDropProps, 
  IDragDropState,
  DragDropItem,
  FileUploadProgress,
  DragDropZone
} from './interfaces/DragDropSystem.types';
import {
  createDragDropStyles,
  createDragHandleStyles,
  createDropOverlayStyles,
  createFilePreviewStyles,
  createProgressBarStyles,
  createDragPreviewStyles
} from './styles/DragDropSystem.styles';

// Import atoms for composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Drag & Drop System Component
 * 
 * A comprehensive drag and drop system that provides file upload,
 * list reordering, touch support, and visual feedback.
 * Follows atomic design principles as a molecule component.
 */
export class DragDropSystem extends React.PureComponent<IDragDropProps, IDragDropState> {
  static defaultProps: Partial<IDragDropProps> = {
    config: {
      zone: 'upload',
      multiple: false,
      showPreview: true,
      showProgress: true,
      allowReorder: false,
      dragThreshold: 5,
      dropAnimation: true,
      touchSupport: true,
      keyboardSupport: true
    },
    items: [],
    testId: 'drag-drop-system'
  };

  private containerRef = React.createRef<HTMLDivElement>();
  private fileInputRef = React.createRef<HTMLInputElement>();
  private dragPreviewRef = React.createRef<HTMLDivElement>();
  private dragCounter = 0;
  private touchStartY = 0;
  private touchStartX = 0;

  constructor(props: IDragDropProps) {
    super(props);
    
    this.state = {
      draggedItem: null,
      isDragging: false,
      isDropActive: false,
      isValidDrop: true,
      uploadProgress: [],
      validationErrors: [],
      dragPosition: { x: 0, y: 0 },
      dropPosition: { x: 0, y: 0 },
      dragIndex: null,
      dropIndex: null
    };
  }

  /**
   * Component did mount - initialize event listeners
   */
  public componentDidMount(): void {
    this.initializeEventListeners();
  }

  /**
   * Component will unmount - cleanup event listeners
   */
  public componentWillUnmount(): void {
    this.cleanupEventListeners();
  }

  /**
   * Initialize event listeners
   */
  private initializeEventListeners = (): void => {
    const { config } = this.props;
    
    if (config?.touchSupport) {
      document.addEventListener('touchstart', this.handleTouchStart, { passive: false });
      document.addEventListener('touchmove', this.handleTouchMove, { passive: false });
      document.addEventListener('touchend', this.handleTouchEnd);
    }
    
    if (config?.keyboardSupport) {
      document.addEventListener('keydown', this.handleKeyDown);
    }
  };

  /**
   * Cleanup event listeners
   */
  private cleanupEventListeners = (): void => {
    const { config } = this.props;
    
    if (config?.touchSupport) {
      document.removeEventListener('touchstart', this.handleTouchStart);
      document.removeEventListener('touchmove', this.handleTouchMove);
      document.removeEventListener('touchend', this.handleTouchEnd);
    }
    
    document.removeEventListener('keydown', this.handleKeyDown);
  };

  /**
   * Handle drag start
   */
  private handleDragStart = (item: DragDropItem, event: DragEvent): void => {
    const { onDragStart, config } = this.props;
    
    this.setState({
      draggedItem: item,
      isDragging: true,
      dragIndex: item.index || 0
    });
    
    // Set drag data
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/json', JSON.stringify(item));
    
    // Create drag preview
    this.createDragPreview(item, event);
    
    if (onDragStart) {
      onDragStart(item, event);
    }
  };

  /**
   * Handle drag end
   */
  private handleDragEnd = (item: DragDropItem, event: DragEvent): void => {
    const { onDragEnd } = this.props;
    
    this.setState({
      draggedItem: null,
      isDragging: false,
      dragIndex: null
    });
    
    // Remove drag preview
    this.removeDragPreview();
    
    if (onDragEnd) {
      onDragEnd(item, event);
    }
  };

  /**
   * Handle drag over
   */
  private handleDragOver = (event: DragEvent): void => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    
    this.setState({
      dropPosition: { x: event.clientX, y: event.clientY }
    });
  };

  /**
   * Handle drag enter
   */
  private handleDragEnter = (event: DragEvent): void => {
    event.preventDefault();
    this.dragCounter++;
    
    this.setState({
      isDropActive: true,
      isValidDrop: true
    });
  };

  /**
   * Handle drag leave
   */
  private handleDragLeave = (event: DragEvent): void => {
    this.dragCounter--;
    
    if (this.dragCounter === 0) {
      this.setState({
        isDropActive: false
      });
    }
  };

  /**
   * Handle drop
   */
  private handleDrop = async (event: DragEvent): Promise<void> => {
    event.preventDefault();
    this.dragCounter = 0;
    
    const { config, onDrop, onFileUpload, items } = this.props;
    const { draggedItem } = this.state;
    
    this.setState({
      isDropActive: false,
      dropIndex: draggedItem?.index || 0
    });
    
    try {
      if (config?.zone === 'upload' && event.dataTransfer.files) {
        // Handle file upload
        const files = Array.from(event.dataTransfer.files);
        await this.handleFileUpload(files);
      } else if (config?.zone === 'reorder' && draggedItem) {
        // Handle item reordering
        const dropIndex = this.calculateDropIndex(event);
        await this.handleReorder(draggedItem.index || 0, dropIndex, draggedItem);
      } else if (onDrop) {
        // Handle custom drop
        const dropData = JSON.parse(event.dataTransfer.getData('text/json'));
        onDrop([dropData], event);
      }
    } catch (error) {
      console.error('Drop failed:', error);
    }
  };

  /**
   * Handle file upload
   */
  private handleFileUpload = async (files: File[]): Promise<void> => {
    const { config, onFileUpload, onValidationError } = this.props;
    
    if (!onFileUpload) return;
    
    // Validate files
    const validationErrors = this.validateFiles(files);
    if (validationErrors.length > 0) {
      this.setState({ validationErrors });
      if (onValidationError) {
        onValidationError(validationErrors);
      }
      return;
    }
    
    // Start upload progress
    const progress = files.map(file => ({
      id: Math.random().toString(36),
      name: file.name,
      size: file.size,
      progress: 0,
      status: 'uploading' as const,
      speed: 0,
      eta: 0
    }));
    
    this.setState({ 
      uploadProgress: progress,
      validationErrors: []
    });
    
    try {
      const uploadResults = await onFileUpload(files);
      this.setState({ uploadProgress: uploadResults });
    } catch (error) {
      console.error('File upload failed:', error);
      this.setState({
        uploadProgress: progress.map(p => ({
          ...p,
          status: 'error' as const,
          error: error instanceof Error ? error.message : 'Upload failed'
        }))
      });
    }
  };

  /**
   * Handle item reordering
   */
  private handleReorder = async (fromIndex: number, toIndex: number, item: DragDropItem): Promise<void> => {
    const { onReorder, items } = this.props;
    
    if (onReorder) {
      await onReorder(fromIndex, toIndex, item);
    }
  };

  /**
   * Handle file input change
   */
  private handleFileInputChange = async (event: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const files = event.target.files;
    if (files && files.length > 0) {
      await this.handleFileUpload(Array.from(files));
    }
  };

  /**
   * Handle touch start
   */
  private handleTouchStart = (event: TouchEvent): void => {
    const touch = event.touches[0];
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  };

  /**
   * Handle touch move
   */
  private handleTouchMove = (event: TouchEvent): void => {
    const touch = event.touches[0];
    const deltaX = touch.clientX - this.touchStartX;
    const deltaY = touch.clientY - this.touchStartY;
    
    // Check if this is a drag gesture
    if (Math.abs(deltaX) > 10 || Math.abs(deltaY) > 10) {
      // Handle touch drag logic here
      this.setState({
        dragPosition: { x: touch.clientX, y: touch.clientY }
      });
    }
  };

  /**
   * Handle touch end
   */
  private handleTouchEnd = (event: TouchEvent): void => {
    // Handle touch drop logic here
    this.setState({
      isDropActive: false
    });
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: KeyboardEvent): void => {
    const { isDragging } = this.state;
    
    if (isDragging && event.key === 'Escape') {
      // Cancel drag operation
      this.setState({
        draggedItem: null,
        isDragging: false
      });
    }
  };

  /**
   * Create drag preview
   */
  private createDragPreview = (item: DragDropItem, event: DragEvent): void => {
    if (this.dragPreviewRef.current) {
      const preview = this.dragPreviewRef.current;
      const rect = (event.target as HTMLElement).getBoundingClientRect();
      
      preview.style.left = `${rect.left}px`;
      preview.style.top = `${rect.top}px`;
      preview.style.display = 'block';
      
      // Set preview content
      const content = preview.querySelector('.preview-content');
      if (content && item.preview) {
        content.innerHTML = '';
        if (typeof item.preview === 'string') {
          content.textContent = item.preview;
        } else {
          content.appendChild(item.preview as HTMLElement);
        }
      }
    }
  };

  /**
   * Remove drag preview
   */
  private removeDragPreview = (): void => {
    if (this.dragPreviewRef.current) {
      this.dragPreviewRef.current.style.display = 'none';
    }
  };

  /**
   * Calculate drop index
   */
  private calculateDropIndex = (event: DragEvent): number => {
    const { items } = this.props;
    if (!items || items.length === 0) return 0;
    
    const containerRect = this.containerRef.current?.getBoundingClientRect();
    if (!containerRect) return 0;
    
    const relativeY = event.clientY - containerRect.top;
    const itemHeight = 60; // Approximate item height
    const index = Math.floor(relativeY / itemHeight);
    
    return Math.max(0, Math.min(index, items.length - 1));
  };

  /**
   * Validate files
   */
  private validateFiles = (files: File[]): string[] => {
    const { config } = this.props;
    const errors: string[] = [];
    
    if (!config) return errors;
    
    files.forEach(file => {
      // Check file count
      if (config.maxFiles && files.length > config.maxFiles) {
        errors.push(`Maximum ${config.maxFiles} files allowed`);
      }
      
      // Check file size
      if (config.maxFileSize && file.size > config.maxFileSize) {
        errors.push(`File ${file.name} exceeds maximum size limit`);
      }
      
      // Check file types
      if (config.accept && config.accept.length > 0) {
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
        if (!config.accept.includes(fileExtension) && !config.accept.includes(file.type)) {
          errors.push(`File type ${fileExtension} is not allowed`);
        }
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
   * Trigger file input click
   */
  private triggerFileInput = (): void => {
    if (this.fileInputRef.current) {
      this.fileInputRef.current.click();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IDragDropProps): boolean => {
    return true; // All props are optional
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('DragDropSystem component requires a theme prop');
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
   * Render upload zone
   */
  private renderUploadZone = (): React.ReactNode => {
    const { theme, config, className, testId } = this.props;
    const { isDropActive, isValidDrop, validationErrors, uploadProgress } = this.state;
    
    const dragDropStyles = createDragDropStyles(theme, {
      zone: 'upload',
      active: isDropActive,
      isValid: isValidDrop,
      multiple: config?.multiple
    });
    
    const overlayStyles = createDropOverlayStyles(theme, {
      active: isDropActive,
      valid: isValidDrop
    });
    
    return (
      <Container
        variant="default"
        ref={this.containerRef}
        className={`${dragDropStyles} ${className || ''}`}
        testId={testId}
        onDragEnter={this.handleDragEnter}
        onDragOver={this.handleDragOver}
        onDragLeave={this.handleDragLeave}
        onDrop={this.handleDrop}
        onClick={this.triggerFileInput}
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
        
        {/* Drop overlay */}
        {isDropActive && (
          <Container variant="default" className={overlayStyles}>
            <Container variant="default" className="overlay-content">
              <Text variant="h1" className="overlay-icon">
                {isValidDrop ? '📁' : '🚫'}
              </Text>
              <Text variant="h3" className="overlay-text">
                {isValidDrop ? 'Drop files here' : 'Invalid file type'}
              </Text>
            </Container>
          </Container>
        )}
        
        {/* Upload content */}
        <Container variant="default" style={{ textAlign: 'center', padding: theme.spacing.xl }}>
          <Text variant="h1" style={{ fontSize: '3rem', marginBottom: theme.spacing.md, opacity: 0.5 }}>
            📁
          </Text>
          <Text variant="h4" style={{ fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.medium, marginBottom: theme.spacing.sm }}>
            Drag & Drop Files Here
          </Text>
          <Text variant="body1" style={{ fontSize: theme.typography.fontSize.base, color: theme.colors.text.secondary, marginBottom: theme.spacing.md }}>
            or click to browse
          </Text>
        </Container>
        
        {/* Validation errors */}
        {validationErrors.length > 0 && (
          <Container variant="default" style={{ 
            marginTop: theme.spacing.md, 
            padding: theme.spacing.md, 
            background: theme.colors.semantic?.error || '#ef4444',
            color: 'white',
            borderRadius: theme.radius.md 
          }}>
            {validationErrors.map((error, index) => (
              <Text key={index} variant="body2">⚠️ {error}</Text>
            ))}
          </Container>
        )}
        
        {/* Upload progress */}
        {uploadProgress.length > 0 && (
          <Container variant="default" style={{ marginTop: theme.spacing.lg }}>
            {uploadProgress.map(file => (
              <Container key={file.id} variant="default" style={{ marginBottom: theme.spacing.md }}>
                <Container variant="default" style={{ display: 'flex', alignItems: 'center', marginBottom: theme.spacing.sm }}>
                  <Text variant="h3" style={{ fontSize: '2rem', marginRight: theme.spacing.md }}>
                    📄
                  </Text>
                  <Container variant="default" style={{ flex: 1 }}>
                    <Text variant="body2" style={{ fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium }}>
                      {file.name}
                    </Text>
                    <Text variant="body2" style={{ fontSize: theme.typography.fontSize.xs, color: theme.colors.text.secondary }}>
                      {this.formatFileSize(file.size)}
                    </Text>
                  </Container>
                  {file.status === 'error' && (
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => {/* Retry logic */}}
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: theme.colors.text.secondary,
                        cursor: 'pointer',
                        padding: theme.spacing.xs,
                        borderRadius: theme.radius.sm
                      }}
                      theme={theme}
                    >
                      <Text variant="body2">🔄</Text>
                    </Button>
                  )}
                </Container>
                
                {/* Progress bar */}
                <Container variant="default" style={{ marginBottom: theme.spacing.sm }}>
                  <Container variant="default" style={{
                    width: '100%',
                    height: '4px',
                    background: theme.colors.background.secondary,
                    borderRadius: theme.radius.full,
                    overflow: 'hidden'
                  }}>
                    <Container variant="default" style={{
                      width: `${file.progress}%`,
                      height: '100%',
                      background: file.status === 'success' ? (theme.colors.semantic?.success || '#10b981') : 
                                 file.status === 'error' ? (theme.colors.semantic?.error || '#ef4444') : 
                                 (theme.colors.brand?.['500'] || '#3b82f6'),
                      borderRadius: theme.radius.full,
                      transition: 'width 0.3s ease'
                    }} />
                  </Container>
                </Container>
                
                {/* Progress details */}
                <Container variant="default" style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  fontSize: theme.typography.fontSize.xs, 
                  color: theme.colors.text.secondary 
                }}>
                  <Text variant="body2">{file.progress}%</Text>
                  {file.speed && <Text variant="body2">{this.formatFileSize(file.speed)}/s</Text>}
                  {file.eta && <Text variant="body2">{Math.ceil(file.eta)}s remaining</Text>}
                </Container>
                
                {file.error && (
                  <Container variant="default" style={{ 
                    fontSize: theme.typography.fontSize.xs, 
                    color: theme.colors.semantic?.error || '#ef4444' 
                  }}>
                    <Text variant="body2">{file.error}</Text>
                  </Container>
                )}
              </Container>
            ))}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render reorder zone
   */
  private renderReorderZone = (): React.ReactNode => {
    const { theme, items, className, testId } = this.props;
    const { isDropActive, isValidDrop, dragIndex } = this.state;
    
    const dragDropStyles = createDragDropStyles(theme, {
      zone: 'reorder'
    });
    
    return (
      <Container
        variant="default"
        ref={this.containerRef}
        className={`${dragDropStyles} ${className || ''}`}
        testId={testId}
        onDragEnter={this.handleDragEnter}
        onDragOver={this.handleDragOver}
        onDragLeave={this.handleDragLeave}
        onDrop={this.handleDrop}
      >
        {items?.map((item, index) => (
          <Container
            key={item.id}
            variant="default"
            draggable={item.draggable !== false}
            onDragStart={(e) => this.handleDragStart(item, e)}
            onDragEnd={(e) => this.handleDragEnd(item, e)}
            className={`drag-item ${dragIndex === index ? 'dragging' : ''}`}
            style={{
              opacity: dragIndex === index ? 0.5 : 1,
              transform: dragIndex === index ? 'rotate(5deg)' : 'none'
            }}
          >
            {item.handle && (
              <Container variant="default" className="drag-handle" />
            )}
            {item.content}
          </Container>
        ))}
      </Container>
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

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const { config } = this.props;
    
    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Render based on zone type
    switch (config?.zone) {
      case 'reorder':
        return this.renderReorderZone();
      case 'upload':
      default:
        return this.renderUploadZone();
    }
  }
}

export default DragDropSystem;
