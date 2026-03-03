/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';

export interface IFilePreviewProps {
  /** File object to preview */
  file: File;
  /** Preview URL (for images) */
  previewUrl?: string;
  /** Whether to show file details */
  showDetails?: boolean;
  /** Whether to show remove button */
  showRemove?: boolean;
  /** Callback when remove is clicked */
  onRemove?: () => void;
  /** Preview size */
  size?: 'sm' | 'md' | 'lg';
  /** Additional CSS class name */
  className?: string;
}

/**
 * File Preview Molecule Component
 * 
 * Displays file preview with image thumbnails or file icons and details
 */
export class FilePreview extends PureComponent<IFilePreviewProps> {
  private isImageFile = (file: File): boolean => {
    return file.type.startsWith('image/');
  };

  private getFileIcon = (file: File): string => {
    const extension = file.name.split('.').pop()?.toLowerCase();

    switch (extension) {
      case 'pdf': return '📄';
      case 'doc':
      case 'docx': return '📝';
      case 'xls':
      case 'xlsx': return '📊';
      case 'ppt':
      case 'pptx': return '📑';
      case 'txt': return '📃';
      case 'zip':
      case 'rar':
      case '7z': return '📦';
      case 'mp4':
      case 'avi':
      case 'mov': return '🎬';
      case 'mp3':
      case 'wav':
      case 'flac': return '🎵';
      case 'js':
      case 'ts':
      case 'jsx':
      case 'tsx': return '📜';
      case 'html':
      case 'css': return '🌐';
      default: return '📎';
    }
  };

  private formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  private getPreviewSize = (size: string): string => {
    switch (size) {
      case 'sm': return '60px';
      case 'md': return '100px';
      case 'lg': return '150px';
      default: return '100px';
    }
  };

  public override render(): ReactNode {
    const {
      file,
      previewUrl,
      showDetails = true,
      showRemove = false,
      onRemove,
      size = 'md',
      className = ''
    } = this.props;

    const isImage = this.isImageFile(file);
    const previewSize = this.getPreviewSize(size);

    return (
      <Container className={`${this.getContainerStyles()} ${className}`}>
        <Container className={this.getPreviewContainerStyles()}>
          {isImage && previewUrl ? (
            <img
              src={previewUrl}
              alt={file.name}
              className={this.getImageStyles(previewSize)}
            />
          ) : (
            <Container className={this.getFileIconContainerStyles(previewSize)}>
              <Text size="32px">{this.getFileIcon(file)}</Text>
            </Container>
          )}

          {showRemove && (
            <button
              onClick={onRemove}
              className={this.getRemoveButtonStyles()}
              aria-label="Remove file"
            >
              <Text size="14px" color="white">×</Text>
            </button>
          )}
        </Container>

        {showDetails && (
          <Container className={this.getDetailsStyles()}>
            <Text className={this.getFileNameStyles()} size="14px" weight="medium" color="#374151">
              {file.name}
            </Text>
            <Text className={this.getFileSizeStyles()} size="12px" color="#6b7280">
              {this.formatFileSize(file.size)}
            </Text>
          </Container>
        )}
      </Container>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    margin-bottom: 12px;
  `;

  private getPreviewContainerStyles = (): string => css`
    position: relative;
    flex-shrink: 0;
  `;

  private getImageStyles = (size: string): string => css`
    width: ${size};
    height: ${size};
    object-fit: cover;
    border-radius: 4px;
    border: 1px solid #e5e7eb;
  `;

  private getFileIconContainerStyles = (size: string): string => css`
    width: ${size};
    height: ${size};
    background: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  private getRemoveButtonStyles = (): string => css`
    position: absolute;
    top: -6px;
    right: -6px;
    background: #ef4444;
    border: 2px solid white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.2s ease;
    
    &:hover {
      background: #dc2626;
    }
    
    &:focus {
      outline: 2px solid #3b82f6;
      outline-offset: 1px;
    }
  `;

  private getDetailsStyles = (): string => css`
    flex: 1;
    min-width: 0;
  `;

  private getFileNameStyles = (): string => css`
    margin: 0 0 4px 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `;

  private getFileSizeStyles = (): string => css`
    margin: 0;
  `;
}

export default FilePreview;
