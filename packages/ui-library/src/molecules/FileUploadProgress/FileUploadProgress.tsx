/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';

export interface IFileUploadProgressProps {
  /** Current upload progress percentage (0-100) */
  progress: number;
  /** Upload status */
  status?: 'uploading' | 'error' | 'success' | 'idle';
  /** Whether to show percentage text */
  showPercentage?: boolean;
  /** Progress bar height */
  height?: 'sm' | 'md' | 'lg';
  /** Progress bar color variant */
  variant?: 'primary' | 'success' | 'error' | 'warning';
  /** Additional CSS class name */
  className?: string;
}

/**
 * File Upload Progress Molecule Component
 * 
 * Displays upload progress with animated progress bar and status indicators
 */
export class FileUploadProgress extends PureComponent<IFileUploadProgressProps> {
  private getProgressColor = (variant: string): string => {
    switch (variant) {
      case 'primary': return '#3b82f6';
      case 'success': return '#10b981';
      case 'error': return '#ef4444';
      case 'warning': return '#f59e0b';
      default: return '#3b82f6';
    }
  };

  private getProgressHeight = (height: string): string => {
    switch (height) {
      case 'sm': return '4px';
      case 'md': return '8px';
      case 'lg': return '12px';
      default: return '8px';
    }
  };

  public override render(): ReactNode {
    const { 
      progress, 
      status = 'idle', 
      showPercentage = true, 
      height = 'md',
      variant = 'primary',
      className = '' 
    } = this.props;

    if (status === 'idle') {
      return null;
    }

    return (
      <Container className={`${this.getContainerStyles()} ${className}`}>
        <Container className={this.getProgressBarStyles()}>
          <Container 
            className={this.getProgressFillStyles()}
            style={{ 
              width: `${progress}%`,
              backgroundColor: this.getProgressColor(variant),
              height: this.getProgressHeight(height)
            }}
          />
        </Container>
        
        {showPercentage && (
          <Text className={this.getPercentageTextStyles()} size="12px" color="#6b7280">
            {progress}% Complete
          </Text>
        )}
      </Container>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    margin-bottom: 12px;
  `;

  private getProgressBarStyles = (): string => css`
    width: 100%;
    background: #e5e7eb;
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 4px;
  `;

  private getProgressFillStyles = (): string => css`
    height: 100%;
    transition: width 0.3s ease;
    border-radius: 4px;
  `;

  private getPercentageTextStyles = (): string => css`
    font-size: 12px;
    color: #6b7280;
    text-align: center;
  `;
}

export default FileUploadProgress;
