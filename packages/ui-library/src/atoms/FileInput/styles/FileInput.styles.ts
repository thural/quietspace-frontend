/**
 * FileInput Component Styles
 * 
 * Enterprise-grade CSS-in-JS styles for the FileInput component with file handling.
 * Refactored to use @emotion/css with clean theme access and semantic colors.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Size variants for file input component
 */
type FileInputSize = 'sm' | 'md' | 'lg';

/**
 * Size configuration object for file input buttons
 */
interface FileInputSizeConfig {
    padding: string;
    fontSize: string;
}

/**
 * File input state variants
 */
type FileInputState = 'default' | 'hover' | 'focus' | 'disabled' | 'error' | 'success';

/**
 * Creates file input container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file input container styling
 */
export const createFileInputContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  display: inline-block;
  width: 100%;
`;

/**
 * Creates file input button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FileInputSize} size - Size variant for file input (default: 'md')
 * @param {boolean} disabled - Whether the file input is disabled (default: false)
 * @param {FileInputState} state - Current state of the file input (default: 'default')
 * @returns {string} CSS string for file input button styling
 */
export const createFileInputButtonStyles = (
    theme: ThemeTokens,
    size: FileInputSize = 'md',
    disabled: boolean = false,
    state: FileInputState = 'default'
): string => {
    const sizeStyles: Record<FileInputSize, FileInputSizeConfig> = {
        sm: { padding: `${theme.spacing.xs} ${theme.spacing.sm}`, fontSize: theme.typography.fontSize.sm },
        md: { padding: `${theme.spacing.sm} ${theme.spacing.md}`, fontSize: theme.typography.fontSize.base },
        lg: { padding: `${theme.spacing.md} ${theme.spacing.lg}`, fontSize: theme.typography.fontSize.lg }
    };

    const currentSize = sizeStyles[size] ?? sizeStyles.md;

    const getStateStyles = () => {
        switch (state) {
            case 'error':
                return css`
          border-color: ${theme.colors.semantic.error};
          background-color: ${theme.colors.semantic.error}08;
        `;
            case 'success':
                return css`
          border-color: ${theme.colors.semantic.success};
          background-color: ${theme.colors.semantic.success}08;
        `;
            case 'focus':
                return css`
          border-color: ${theme.colors.brand[500]};
          box-shadow: 0 0 0 3px ${theme.colors.brand[200]}33;
        `;
            default:
                return css``;
        }
    };

    return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: ${currentSize.padding};
    font-size: ${currentSize.fontSize};
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${disabled ? theme.colors.text.tertiary : theme.colors.text.primary};
    background: ${disabled ? theme.colors.background.tertiary : theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    outline: none;
    gap: ${theme.spacing.xs};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.background.secondary};
      border-color: ${theme.colors.border.dark};
    }
    
    &:focus {
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]}33;
    }
    
    ${disabled && css`
      opacity: 0.6;
      cursor: not-allowed;
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.tertiary};
    `}
    
    ${getStateStyles()}
  `;
};

/**
 * Creates file input hidden styles
 * @returns {string} CSS string for hidden file input styling
 */
export const createFileInputHiddenStyles = (): string => css`
  position: absolute;
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
  top: 0;
  left: 0;
`;

/**
 * Creates file input wrapper styles for layout
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file input wrapper styling
 */
export const createFileInputWrapperStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  width: 100%;
`;

/**
 * Creates file input label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file input label styling
 */
export const createFileInputLabelStyles = (theme: ThemeTokens): string => css`
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates file input helper text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FileInputState} state - Current state for helper text styling
 * @returns {string} CSS string for file input helper text styling
 */
export const createFileInputHelperStyles = (theme: ThemeTokens, state: FileInputState = 'default'): string => {
    const getColor = () => {
        switch (state) {
            case 'error':
                return theme.colors.semantic.error;
            case 'success':
                return theme.colors.semantic.success;
            default:
                return theme.colors.text.tertiary;
        }
    };

    return css`
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-size: ${theme.typography.fontSize.xs};
    color: ${getColor()};
    margin-top: ${theme.spacing.xs};
  `;
};

/**
 * Creates file input preview styles for selected files
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file input preview styling
 */
export const createFileInputPreviewStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.sm};
  padding: ${theme.spacing.sm};
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates file input item styles for individual files
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file input item styling
 */
export const createFileInputItemStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates file input remove button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for file input remove button styling
 */
export const createFileInputRemoveStyles = (theme: ThemeTokens): string => css`
  background: none;
  border: none;
  color: ${theme.colors.semantic.error};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.semantic.error}08;
  }
`;

// Legacy exports for backward compatibility
/**
 * @deprecated Use createFileInputContainerStyles instead
 */
export const createContainerStyles = createFileInputContainerStyles;

/**
 * @deprecated Use createFileInputButtonStyles instead
 */
export const createButtonStyles = createFileInputButtonStyles;

/**
 * @deprecated Use createFileInputHiddenStyles instead
 */
export const createHiddenStyles = createFileInputHiddenStyles;
