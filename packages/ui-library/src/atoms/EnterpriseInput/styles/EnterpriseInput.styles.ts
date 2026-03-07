/**
 * Enterprise Input Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for EnterpriseInput component following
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
 * Component size type
 */
type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Component variant type
 */
type ComponentVariant = 'default' | 'outlined' | 'filled';

/**
 * Component state type
 */
type ComponentState = 'default' | 'error' | 'success' | 'warning';

/**
 * Creates container styles for enterprise input
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createInputContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  display: flex;
  flex-direction: column;
`;

/**
 * Creates input field styles with variants and states
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Input variant
 * @param {ComponentSize} size - Input size
 * @param {ComponentState} state - Input state
 * @param {boolean} hasError - Whether input has error
 * @returns {string} CSS string for input styling
 */
export const createInputStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'default',
  size: ComponentSize = 'md',
  state: ComponentState = 'default',
  hasError: boolean = false
): string => {
  const sizeStyles = {
    xs: css`padding: ${theme.spacing.xs} ${theme.spacing.sm}; font-size: ${theme.typography.fontSize.xs};`,
    sm: css`padding: ${theme.spacing.sm} ${theme.spacing.md}; font-size: ${theme.typography.fontSize.sm};`,
    lg: css`padding: ${theme.spacing.lg} ${theme.spacing.xl}; font-size: ${theme.typography.fontSize.lg};`,
    xl: css`padding: ${theme.spacing.xl} ${theme.spacing.xl}; font-size: ${theme.typography.fontSize.xl};`,
    md: css`padding: ${theme.spacing.md} ${theme.spacing.lg}; font-size: ${theme.typography.fontSize.base};`
  };

  const variantStyles = {
    outlined: css`
      background: transparent;
      color: ${theme.colors.text.primary};
    `,
    filled: css`
      background: ${theme.colors.background.secondary};
      border-color: transparent;
      color: ${theme.colors.text.primary};
    `,
    default: css`
      background: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
    `
  };

  const borderColors = {
    error: theme.colors.semantic.error,
    success: theme.colors.semantic.success,
    warning: theme.colors.semantic.warning,
    default: theme.colors.border.medium
  };

  const borderColor = hasError ? borderColors.error : borderColors[state];

  return css`
    ${sizeStyles[size]}
    border-radius: ${theme.radius.md};
    border: ${theme.border.sm} solid ${borderColor};
    ${variantStyles[variant]}
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
    }
    
    &:disabled {
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.tertiary};
      cursor: not-allowed;
    }
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
  `;
};

/**
 * Creates label styles for input
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} required - Whether field is required
 * @returns {string} CSS string for label styling
 */
export const createLabelStyles = (theme: ThemeTokens, required: boolean = false): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
  
  ${required && css`
    &::after {
      content: ' *';
      color: ${theme.colors.semantic.error};
    }
  `}
`;

/**
 * Creates helper text styles for input
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentState} state - Input state
 * @returns {string} CSS string for helper text styling
 */
export const createHelperTextStyles = (theme: ThemeTokens, state: ComponentState = 'default'): string => {
  const stateColors = {
    error: theme.colors.semantic.error,
    success: theme.colors.semantic.success,
    warning: theme.colors.semantic.warning,
    default: theme.colors.text.secondary
  };

  return css`
    font-size: ${theme.typography.fontSize.xs};
    margin-top: ${theme.spacing.xs};
    color: ${stateColors[state]};
  `;
};

/**
 * Creates icon container styles for input
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'left' | 'right'} position - Icon position
 * @returns {string} CSS string for icon styling
 */
export const createIconStyles = (theme: ThemeTokens, position: 'left' | 'right' = 'left'): string => css`
  position: absolute;
  ${position === 'left' ? `left: ${theme.spacing.md};` : `right: ${theme.spacing.md};`}
  top: 50%;
  transform: translateY(-50%);
  color: ${theme.colors.text.tertiary};
  pointer-events: none;
`;

// Legacy exports for backward compatibility
/** @deprecated Use createInputContainerStyles instead */
export const InputContainer = (theme: ThemeTokens) => css`position: relative; display: flex; flex-direction: column;`;

/** @deprecated Use createInputStyles instead */
export const InputStyles = (theme: ThemeTokens, variant: ComponentVariant = 'default', size: ComponentSize = 'md', state: ComponentState = 'default', hasError: boolean = false) => css`
  border-radius: ${theme?.radius?.md || '6px'};
  border: 1px solid ${(() => {
    if (hasError) return theme?.colors?.semantic?.error || '#dc3545';
    if (state === 'success') return theme?.colors?.semantic?.success || '#28a745';
    if (state === 'warning') return theme?.colors?.semantic?.warning || '#ffc107';
    return theme?.colors?.border?.medium || '#ccc';
  })()};
  transition: all ${theme?.animation?.duration?.fast || '0.15s'} ${theme?.animation?.easing?.ease || 'ease'};
  &:focus { outline: none; border-color: ${theme?.colors?.brand?.[500] || '#007bff'}; }
  &:disabled { background: ${theme?.colors?.background?.tertiary || '#f5f5f5'}; }
`;

/** @deprecated Use createLabelStyles instead */
export const LabelStyles = (theme: ThemeTokens, required: boolean = false) => css`
  font-size: ${theme?.typography?.fontSize?.sm || '14px'};
  color: ${theme?.colors?.text?.primary || '#000'};
  ${required && css`&::after { content: ' *'; color: ${theme?.colors?.semantic?.error || '#dc3545'}; }`}
`;

/** @deprecated Use createHelperTextStyles instead */
export const HelperTextStyles = (theme: ThemeTokens, state: ComponentState = 'default') => css`
  font-size: ${theme?.typography?.fontSize?.xs || '12px'};
  ${state === 'error' ? css`color: ${theme?.colors?.semantic?.error || '#dc3545'};` :
    state === 'success' ? css`color: ${theme?.colors?.semantic?.success || '#28a745'};` :
      state === 'warning' ? css`color: ${theme?.colors?.semantic?.warning || '#ffc107'};` :
        css`color: ${theme?.colors?.text?.secondary || '#666'};`}
`;

/** @deprecated Use createIconStyles instead */
export const IconStyles = (theme: ThemeTokens, position: 'left' | 'right' = 'left') => css`
  position: absolute;
  ${position === 'left' ? 'left: 12px;' : 'right: 12px;'}
  top: 50%;
  transform: translateY(-50%);
  color: ${theme?.colors?.text?.tertiary || '#999'};
  pointer-events: none;
`;
