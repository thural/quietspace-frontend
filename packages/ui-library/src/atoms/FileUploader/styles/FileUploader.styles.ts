/**
 * FileUploader Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for FileUploader component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * FileUploader status type
 */
type FileUploaderStatus = 'success' | 'error' | 'uploading';

/**
 * Creates container styles for file uploader
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createFileUploaderContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.primary};
`;

/**
 * Creates file info styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file info styling
 */
export const createFileUploaderInfoStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.sm};
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates status message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FileUploaderStatus} status - Upload status
 * @returns {string} CSS string for status styling
 */
export const createFileUploaderStatusStyles = (theme: ThemeTokens, status: FileUploaderStatus): string => {
  const statusStyles = {
    success: css`
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.semantic.success};
      border: ${theme.border.sm} solid ${theme.colors.semantic.success};
    `,
    error: css`
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.semantic.error};
      border: ${theme.border.sm} solid ${theme.colors.semantic.error};
    `,
    uploading: css`
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.semantic.warning};
      border: ${theme.border.sm} solid ${theme.colors.semantic.warning};
    `
  };

  return css`
    padding: ${theme.spacing.sm};
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    ${statusStyles[status]}
  `;
};

/**
 * Creates file input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file input styling
 */
export const createFileInputStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates upload button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} disabled - Whether button is disabled
 * @returns {string} CSS string for upload button styling
 */
export const createUploadButtonStyles = (theme: ThemeTokens, disabled: boolean): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  background-color: ${disabled ? theme.colors.background.tertiary : theme.colors.brand[500]};
  color: ${disabled ? theme.colors.text.tertiary : theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  margin-bottom: ${theme.spacing.sm};
  font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover:not(:disabled) {
    background-color: ${theme.colors.brand[600]};
    transform: translateY(-1px);
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
`;

// Legacy exports for backward compatibility
/** @deprecated Use createFileUploaderContainerStyles instead */
export const FileUploaderContainer = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme?.spacing?.md || '12px'};
  padding: ${theme?.spacing?.lg || '16px'};
  border: 1px solid ${theme?.colors?.border?.medium || '#ccc'};
  border-radius: ${theme?.radius?.md || '6px'};
  background: ${theme?.colors?.background?.primary || '#fff'};
`;

/** @deprecated Use createFileUploaderInfoStyles instead */
export const FileInfoStyles = (theme: ThemeTokens) => css`
  padding: ${theme?.spacing?.sm || '8px'};
  background: ${theme?.colors?.background?.secondary || '#f8f9fa'};
  border-radius: ${theme?.radius?.sm || '4px'};
  font-size: ${theme?.typography?.fontSize?.sm || '14px'};
  color: ${theme?.colors?.text?.secondary || '#666'};
`;

/** @deprecated Use createFileUploaderStatusStyles instead */
export const StatusStyles = (theme: ThemeTokens, status: FileUploaderStatus) => css`
  padding: ${theme?.spacing?.sm || '8px'};
  border-radius: ${theme?.radius?.sm || '4px'};
  font-size: ${theme?.typography?.fontSize?.sm || '14px'};
  font-weight: ${theme?.typography?.fontWeight?.medium || '500'};
  
  ${status === 'success' && css`
    background: ${theme?.colors?.semantic?.successBg || '#d4edda'};
    color: ${theme?.colors?.semantic?.success || '#155724'};
    border: 1px solid ${theme?.colors?.semantic?.success || '#c3e6cb'};
  `}
  
  ${status === 'error' && css`
    background: ${theme?.colors?.semantic?.errorBg || '#f8d7da'};
    color: ${theme?.colors?.semantic?.error || '#721c24'};
    border: 1px solid ${theme?.colors?.semantic?.error || '#f5c6cb'};
  `}
  
  ${status === 'uploading' && css`
    background: ${theme?.colors?.semantic?.warningBg || '#fff3cd'};
    color: ${theme?.colors?.semantic?.warning || '#856404'};
    border: 1px solid ${theme?.colors?.semantic?.warning || '#ffeaa7'};
  `}
`;

// Legacy exports for backward compatibility
/** @deprecated Use createFileUploaderContainerStyles instead */
export const FileUploaderContainer = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme?.spacing?.md || '12px'};
  padding: ${theme?.spacing?.lg || '16px'};
  border: 1px solid ${theme?.colors?.border?.medium || '#ccc'};
  border-radius: ${theme?.radius?.md || '6px'};
  background: ${theme?.colors?.background?.primary || '#fff'};
`;

/** @deprecated Use createFileUploaderInfoStyles instead */
export const FileInfoStyles = (theme: ThemeTokens) => css`
  padding: ${theme?.spacing?.sm || '8px'};
  background: ${theme?.colors?.background?.secondary || '#f8f9fa'};
  border-radius: ${theme?.radius?.sm || '4px'};
  font-size: ${theme?.typography?.fontSize?.sm || '14px'};
  color: ${theme?.colors?.text?.secondary || '#666'};
`;

/** @deprecated Use createFileUploaderStatusStyles instead */
export const StatusStyles = (theme: ThemeTokens, status: FileUploaderStatus) => css`
  padding: ${theme?.spacing?.sm || '8px'};
  border-radius: ${theme?.radius?.sm || '4px'};
  font-size: ${theme?.typography?.fontSize?.sm || '14px'};
  font-weight: ${theme?.typography?.fontWeight?.medium || '500'};
  
  ${status === 'success' && css`
    background: ${theme?.colors?.semantic?.successBg || '#d4edda'};
    color: ${theme?.colors?.semantic?.success || '#155724'};
    border: 1px solid ${theme?.colors?.semantic?.success || '#c3e6cb'};
  `}
  
  ${status === 'error' && css`
    background: ${theme?.colors?.semantic?.errorBg || '#f8d7da'};
    color: ${theme?.colors?.semantic?.error || '#721c24'};
    border: 1px solid ${theme?.colors?.semantic?.error || '#f5c6cb'};
  `}
  
  ${status === 'uploading' && css`
    background: ${theme?.colors?.semantic?.warningBg || '#fff3cd'};
    color: ${theme?.colors?.semantic?.warning || '#856404'};
    border: 1px solid ${theme?.colors?.semantic?.warning || '#ffeaa7'};
  `}
`;
