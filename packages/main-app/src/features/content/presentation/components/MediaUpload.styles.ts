/**
 * Media Upload Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from CSSProperties objects to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates container styles for media upload component
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
  overflow: hidden;
  max-width: 600px;
  margin: 0 auto;
`;

/**
 * Creates header section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createHeaderStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  background-color: ${theme.colors.background.secondary};
`;

/**
 * Creates title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.xs} 0;
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates subtitle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for subtitle styling
 */
export const createSubtitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates error message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createErrorStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.semantic.error};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  margin: ${theme.spacing.md};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates upload area styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for upload area styling
 */
export const createUploadAreaStyles = (theme: ThemeTokens): string => css`
  border: ${theme.border.md} dashed ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.xl} ${theme.spacing.lg};
  text-align: center;
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  background-color: ${theme.colors.background.tertiary};

  &:hover {
    border-color: ${theme.colors.brand[500]};
    background-color: ${theme.colors.semantic.info};
  }
`;

/**
 * Creates active upload area styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for active upload area styling
 */
export const createUploadAreaActiveStyles = (theme: ThemeTokens): string => css`
  border-color: ${theme.colors.brand[500]};
  background-color: ${theme.colors.semantic.info};
`;

/**
 * Creates upload content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for upload content styling
 */
export const createUploadContentStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
`;

/**
 * Creates upload icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for upload icon styling
 */
export const createUploadIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['3xl']};
  margin-bottom: ${theme.spacing.sm};
  color: ${theme.colors.text.tertiary};
`;

/**
 * Creates upload text styles
 * @returns {string} CSS string for upload text styling
 */
export const createUploadTextStyles = (): string => css`
  text-align: center;
`;

/**
 * Creates upload title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for upload title styling
 */
export const createUploadTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates upload subtitle styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for upload subtitle styling
 */
export const createUploadSubtitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates file input styles
 * @returns {string} CSS string for file input styling
 */
export const createFileInputStyles = (): string => css`
  display: none;
`;

/**
 * Creates file list styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file list styling
 */
export const createFileListStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates file list title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file list title styling
 */
export const createFileListTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0 0 ${theme.spacing.md} 0;
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates file item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file item styling
 */
export const createFileItemStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates file icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file icon styling
 */
export const createFileIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xl};
  width: 32px;
  text-align: center;
  color: ${theme.colors.text.tertiary};
`;

/**
 * Creates file info styles
 * @returns {string} CSS string for file info styling
 */
export const createFileInfoStyles = (): string => css`
  flex: 1;
  min-width: 0;
`;

/**
 * Creates file name styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file name styling
 */
export const createFileNameStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/**
 * Creates file size styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file size styling
 */
export const createFileSizeStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates remove button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for remove button styling
 */
export const createRemoveButtonStyles = (theme: ThemeTokens): string => css`
  background: none;
  border: none;
  color: ${theme.colors.semantic.error};
  cursor: pointer;
  font-size: ${theme.typography.fontSize.lg};
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates actions section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createActionsStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  text-align: center;
`;

/**
 * Creates button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} disabled - Whether the button is disabled
 * @returns {string} CSS string for button styling
 */
export const createButtonStyles = (theme: ThemeTokens, disabled: boolean = false): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  background-color: ${disabled ? theme.colors.text.tertiary : theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: background-color ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${disabled ? theme.colors.text.tertiary : theme.colors.brand[600]};
  }
`;

/**
 * Creates progress section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for progress styling
 */
export const createProgressStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates progress bar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for progress bar styling
 */
export const createProgressBarStyles = (theme: ThemeTokens): string => css`
  height: 4px;
  background-color: ${theme.colors.border.light};
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates progress fill styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} progress - Progress percentage (0-100)
 * @returns {string} CSS string for progress fill styling
 */
export const createProgressFillStyles = (theme: ThemeTokens, progress: number = 0): string => css`
  height: 100%;
  background-color: ${theme.colors.brand[500]};
  width: ${progress}%;
  transition: width ${theme.animation.duration.normal} ${theme.animation.easing.ease};
`;

/**
 * Creates progress text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for progress text styling
 */
export const createProgressTextStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

// Legacy export for backward compatibility
/** @deprecated Use createContainerStyles instead */
export const styles = {
  container: 'legacy-container-style',
  header: 'legacy-header-style',
  title: 'legacy-title-style',
  subtitle: 'legacy-subtitle-style',
  error: 'legacy-error-style',
  uploadArea: 'legacy-upload-area-style',
  uploadAreaActive: 'legacy-upload-area-active-style',
  uploadContent: 'legacy-upload-content-style',
  uploadIcon: 'legacy-upload-icon-style',
  uploadText: 'legacy-upload-text-style',
  uploadTitle: 'legacy-upload-title-style',
  uploadSubtitle: 'legacy-upload-subtitle-style',
  fileInput: 'legacy-file-input-style',
  fileList: 'legacy-file-list-style',
  fileListTitle: 'legacy-file-list-title-style',
  fileItem: 'legacy-file-item-style',
  fileIcon: 'legacy-file-icon-style',
  fileInfo: 'legacy-file-info-style',
  fileName: 'legacy-file-name-style',
  fileSize: 'legacy-file-size-style',
  removeButton: 'legacy-remove-button-style',
  actions: 'legacy-actions-style',
  button: 'legacy-button-style',
  buttonDisabled: 'legacy-button-disabled-style',
  progress: 'legacy-progress-style',
  progressBar: 'legacy-progress-bar-style',
  progressFill: 'legacy-progress-fill-style',
  progressText: 'legacy-progress-text-style'
};
