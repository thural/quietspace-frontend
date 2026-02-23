/**
 * SearchBar Component Styles
 * 
 * Enterprise Emotion CSS styles for SearchBar component with
 * comprehensive theme integration and responsive design.
 * Following 2025-2026 style standards with direct theme access.
 */

/** @jsxImportSource @emotion/css */
import { css, keyframes, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Animation keyframes
const pulseKeyframes = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const spinKeyframes = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

/**
 * Base search bar styles
 */
export const searchBarBase = css`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
`;

/**
 * Search input styles
 */
export const searchInput = css`
  width: 100%;
  border: 1px solid;
  outline: none;
  transition: all 0.2s ease;
  
  &:disabled {
    cursor: not-allowed;
  }
  
  &::placeholder {
    transition: opacity 0.2s ease;
  }
`;

/**
 * Search icon styles
 */
export const searchIcon = css`
  position: absolute;
  pointer-events: none;
  transition: color 0.2s ease;
`;

/**
 * Clear button styles
 */
export const clearButton = css`
  position: absolute;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
  
  &:focus {
    outline: 2px solid;
    outline-offset: 2px;
  }
`;

/**
 * Microphone button styles
 */
export const microphoneButton = css`
  position: absolute;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
  
  &:focus {
    outline: 2px solid;
    outline-offset: 2px;
  }
  
  &.listening {
    animation: ${pulseKeyframes} 1.5s infinite;
  }
`;

/**
 * Loading spinner styles
 */
export const loadingSpinner = css`
  position: absolute;
  border: 2px solid;
  border-radius: 50%;
  animation: ${spinKeyframes} 1s linear infinite;
`;

/**
 * Size variants
 */
export const sizeVariants = {
  xs: {
    input: css`
      padding: 4px 8px;
      font-size: 12px;
    `,
    icon: css`
      font-size: 12px;
    `,
    button: css`
      font-size: 12px;
    `
  },
  sm: {
    input: css`
      padding: 6px 12px;
      font-size: 14px;
    `,
    icon: css`
      font-size: 14px;
    `,
    button: css`
      font-size: 14px;
    `
  },
  md: {
    input: css`
      padding: 8px 16px;
      font-size: 16px;
    `,
    icon: css`
      font-size: 16px;
    `,
    button: css`
      font-size: 16px;
    `
  },
  lg: {
    input: css`
      padding: 12px 20px;
      font-size: 18px;
    `,
    icon: css`
      font-size: 18px;
    `,
    button: css`
      font-size: 18px;
    `
  },
  xl: {
    input: css`
      padding: 16px 24px;
      font-size: 20px;
    `,
    icon: css`
      font-size: 20px;
    `,
    button: css`
      font-size: 20px;
    `
  }
};

/**
 * Variant styles
 */
export const variantStyles = {
  default: (theme: ThemeTokens) => css`
    ${searchInput} {
      border-color: ${theme.colors.border.medium};
      color: ${theme.colors.text.primary};
      background-color: ${theme.colors.background.primary};
      
      &:focus {
        border-color: ${theme.colors.brand?.[500] || '#3b82f6'};
        box-shadow: 0 0 0 1px ${theme.colors.brand?.[500] || '#3b82f6'};
      }
      
      &:disabled {
        background-color: ${theme.colors.background.tertiary};
      }
      
      &::placeholder {
        color: ${theme.colors.text.tertiary};
      }
    }
    
    ${searchIcon} {
      color: ${theme.colors.text.secondary};
    }
    
    ${clearButton}, ${microphoneButton} {
      color: ${theme.colors.text.secondary};
      
      &:hover {
        background-color: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
      }
      
      &:focus {
        outline-color: ${theme.colors.brand?.[500] || '#3b82f6'};
      }
    }
    
    ${loadingSpinner} {
      border-color: ${theme.colors.border.light};
      border-top-color: ${theme.colors.brand?.[500] || '#3b82f6'};
    }
    
    ${microphoneButton}.listening {
      color: #ef4444;
    }
  `,

  secondary: (theme: ThemeTokens) => css`
    ${searchInput} {
      background-color: ${theme.colors.background.secondary};
      border-color: transparent;
      
      &:focus {
        background-color: ${theme.colors.background.primary};
        border-color: ${theme.colors.border.medium};
      }
    }
  `,

  minimal: (theme: ThemeTokens) => css`
    ${searchInput} {
      border: none;
      background: transparent;
      
      &:focus {
        background-color: ${theme.colors.background.tertiary};
      }
    }
    
    ${clearButton}, ${microphoneButton} {
      display: none;
    }
  `
};

/**
 * Creates search bar container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Search bar configuration options
 * @param {'default' | 'secondary' | 'minimal'} options.variant - Search bar variant
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} options.size - Search bar size
 * @returns {string} CSS string for search bar container styling
 */
export const createSearchBarContainerStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'secondary' | 'minimal';
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  } = {}
): string => {
  const { variant = 'default', size = 'md' } = options;

  return cx(
    searchBarBase,
    variantStyles[variant](theme),
    sizeVariants[size].input
  );
};

/**
 * Creates search input styles with dynamic padding
 */
export const createSearchInputStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  options: {
    showIcon?: boolean;
    showClear?: boolean;
    showMicrophone?: boolean;
    isListening?: boolean;
  } = {}
): string => {
  const { showIcon = false, showClear = false, showMicrophone = false, isListening = false } = options;

  // Calculate padding based on visible elements
  let paddingLeft = theme.spacing.md;
  let paddingRight = theme.spacing.md;

  if (showIcon) paddingLeft = theme.spacing.xl;
  if (showClear || showMicrophone) paddingRight = theme.spacing.xl;
  if (showClear && showMicrophone) paddingRight = theme.spacing.xl;
  if (isListening) paddingRight = theme.spacing.xl;

  return cx(
    searchInput,
    sizeVariants[size].input,
    css`
      padding-left: ${paddingLeft};
      padding-right: ${paddingRight};
    `
  );
};

/**
 * Creates search icon styles with positioning
 */
export const createSearchIconStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md'
): string => {
  const positions: Record<string, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl
  };

  return cx(
    searchIcon,
    sizeVariants[size].icon,
    css`
      left: ${positions[size] || positions.md};
    `
  );
};

/**
 * Creates clear button styles with positioning
 */
export const createClearButtonStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md'
): string => {
  const positions: Record<string, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl
  };

  return cx(
    clearButton,
    sizeVariants[size].button,
    css`
      right: ${positions[size] || positions.md};
    `
  );
};

/**
 * Creates microphone button styles with positioning
 */
export const createMicrophoneButtonStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md'
): string => {
  const positions: Record<string, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl
  };

  return cx(
    microphoneButton,
    sizeVariants[size].button,
    css`
      right: ${positions[size] || positions.md};
    `
  );
};

/**
 * Creates search form styles with full width
 */
export const createSearchFormStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  display: flex;
  align-items: center;
`;

/**
 * Creates loading spinner styles with positioning
 */
export const createLoadingSpinnerStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md'
): string => {
  const positions: Record<string, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl
  };

  return cx(
    loadingSpinner,
    sizeVariants[size].button,
    css`
      right: ${positions[size] || positions.md};
    `
  );
};

/**
 * Legacy export for backward compatibility
 */
export const SearchBarContainerStyles = createSearchBarContainerStyles;
