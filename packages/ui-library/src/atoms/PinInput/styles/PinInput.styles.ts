/**
 * PinInput Component Styles
 * 
 * Enterprise-grade CSS-in-JS styles for the PinInput component with PIN code functionality.
 * Refactored to use @emotion/css with clean theme access and semantic colors.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Size variants for the PIN input component
 */
type PinInputSize = 'sm' | 'md' | 'lg';

/**
 * Size configuration object for PIN input fields
 */
interface PinInputSizeConfig {
    width: string;
    height: string;
    fontSize: string;
}

/**
 * Creates PIN input container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {PinInputSize} size - Size variant for the PIN input
 * @returns {string} CSS string for PIN input container styling
 */
export const createPinInputContainerStyles = (theme: ThemeTokens, size: PinInputSize): string => css`
  display: flex;
  gap: ${size === 'sm' ? theme.spacing.sm : size === 'lg' ? theme.spacing.lg : theme.spacing.md};
`;

/**
 * Creates PIN input field styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {PinInputSize} size - Size variant for the PIN input
 * @returns {string} CSS string for PIN input field styling
 */
export const createPinInputFieldStyles = (theme: ThemeTokens, size: PinInputSize): string => {
    const sizeStyles: Record<PinInputSize, PinInputSizeConfig> = {
        sm: { width: '2.5rem', height: '2.5rem', fontSize: theme.typography.fontSize.base },
        lg: { width: '3.5rem', height: '3.5rem', fontSize: theme.typography.fontSize.xl },
        md: { width: '3rem', height: '3rem', fontSize: theme.typography.fontSize.lg }
    };

    const currentSize = sizeStyles[size] ?? sizeStyles.md;

    return css`
    width: ${currentSize.width};
    height: ${currentSize.height};
    font-size: ${currentSize.fontSize};
    text-align: center;
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    outline: none;
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    
    &:focus {
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]}33;
    }
    
    &:disabled {
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.tertiary};
      cursor: not-allowed;
    }
    
    &:hover:not(:disabled) {
      border-color: ${theme.colors.border.dark};
    }
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
  `;
};

/**
 * Creates PIN input wrapper styles for layout
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for PIN input wrapper styling
 */
export const createPinInputWrapperStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

/**
 * Creates PIN input label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for PIN input label styling
 */
export const createPinInputLabelStyles = (theme: ThemeTokens): string => css`
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates PIN input error styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for PIN input error styling
 */
export const createPinInputErrorStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.semantic.error};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates PIN input success styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for PIN input success styling
 */
export const createPinInputSuccessStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.semantic.success};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

// Legacy exports for backward compatibility
/**
 * @deprecated Use createPinInputContainerStyles instead
 */
export const createContainerStyles = createPinInputContainerStyles;

/**
 * @deprecated Use createPinInputFieldStyles instead
 */
export const createFieldStyles = createPinInputFieldStyles;
