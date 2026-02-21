/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base search input container styles
 */
export const base = css`
  position: relative;
  width: 100%;
`;

/**
 * Search input field base styles
 */
export const inputBase = css`
  width: 100%;
  padding: var(--spacing-md);
  font-size: var(--font-size-base);
  font-family: var(--font-family-sans);
  color: var(--color-text-primary);
  background: var(--color-background-primary);
  border: var(--border-sm) solid var(--color-border-medium);
  border-radius: var(--radius-md);
  transition: var(--animation-duration-normal) var(--animation-easing-ease);
  
  &::placeholder {
    color: var(--color-text-tertiary);
  }
  
  &:focus {
    outline: none;
    border-color: var(--color-brand-500);
    box-shadow: 0 0 0 var(--spacing-xs) solid var(--color-brand-200);
  }
  
  &:hover:not(:focus) {
    border-color: var(--color-border-dark);
  }
  
  &:disabled {
    background: var(--color-background-tertiary);
    color: var(--color-text-tertiary);
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  // Responsive design
  @media (max-width: var(--breakpoint-sm)) {
    padding: var(--spacing-sm);
    font-size: var(--font-size-sm);
  }
`;

/**
 * Search input variants
 */
export const variants = {
  default: ({ theme }: { theme: ThemeTokens }): string => css`
    ${inputBase};
    border-color: ${theme.colors.border.medium};
    
    &:focus {
      border-color: ${theme.colors.brand?.['500'] || '#007bff'};
      box-shadow: 0 0 0 ${theme.spacing.xs} solid ${theme.colors.brand?.['200'] || '#e3f2fd'};
    }
  `,

  outlined: ({ theme }: { theme: ThemeTokens }): string => css`
    ${inputBase};
    background: transparent;
    border-color: ${theme.colors.border.light};
    
    &:focus {
      border-color: ${theme.colors.brand?.['500'] || '#007bff'};
      background: ${theme.colors.background.primary};
    }
  `,

  filled: ({ theme }: { theme: ThemeTokens }): string => css`
    ${inputBase};
    background: ${theme.colors.background.secondary};
    border-color: transparent;
    
    &:focus {
      background: ${theme.colors.background.primary};
      border-color: ${theme.colors.brand?.['500'] || '#007bff'};
    }
  `,
};

/**
 * Search input sizes
 */
export const sizes = {
  sm: css`
    padding: var(--spacing-sm);
    font-size: var(--font-size-sm);
  `,

  md: css`
    padding: var(--spacing-md);
    font-size: var(--font-size-base);
  `,

  lg: css`
    padding: var(--spacing-lg);
    font-size: var(--font-size-lg);
  `,
};

/**
 * Composable search input field styles
 */
export const searchInputField = ({
  variant = 'default',
  size = 'md',
  theme,
}: {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  theme: ThemeTokens;
}): string => css`
  ${base};
  ${variants[variant]({ theme })};
  ${sizes[size]};
`;

/**
 * Search input container styles
 */
export const searchInputContainer = ({ theme }: { theme: ThemeTokens }): string => css`
  ${base};
  position: relative;
  width: 100%;
`;

/**
 * Suggestions dropdown base styles
 */
export const dropdownBase = css`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--color-background-primary);
  border: var(--border-sm) solid var(--color-border-medium);
  border-radius: var(--radius-md);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  max-height: 300px;
  overflow-y: auto;
`;

/**
 * Suggestions dropdown variants
 */
export const dropdownVariants = {
  default: ({ theme }: { theme: ThemeTokens }): string => css`
    ${dropdownBase};
    background: ${theme.colors.background.primary};
    border-color: ${theme.colors.border.medium};
  `,

  elevated: ({ theme }: { theme: ThemeTokens }): string => css`
    ${dropdownBase};
    box-shadow: ${theme.shadows.lg};
    border-color: ${theme.colors.border.light};
  `,
};

/**
 * Composable suggestions dropdown styles
 */
export const suggestionsDropdown = ({
  variant = 'default',
  theme,
}: {
  variant?: keyof typeof dropdownVariants;
  theme: ThemeTokens;
}): string => css`
  ${dropdownVariants[variant]({ theme })};
`;

/**
 * Suggestion item base styles
 */
export const suggestionBase = css`
  padding: var(--spacing-sm) var(--spacing-md);
  cursor: pointer;
  border-bottom: var(--border-xs) solid var(--color-border-light);
  transition: var(--animation-duration-fast) var(--animation-easing-ease);
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: var(--color-background-secondary);
  }
`;

/**
 * Suggestion item variants
 */
export const suggestionVariants = {
  default: ({ theme }: { theme: ThemeTokens }): string => css`
    ${suggestionBase};
    border-color: ${theme.colors.border.light};
    
    &:hover {
      background: ${theme.colors.background.secondary};
    }
  `,

  selected: ({ theme }: { theme: ThemeTokens }): string => css`
    ${suggestionBase};
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.medium};
  `,
};

/**
 * Composable suggestion item styles
 */
export const suggestionItem = ({
  isSelected = false,
  theme,
}: {
  isSelected?: boolean;
  theme: ThemeTokens;
}): string => css`
  ${isSelected
    ? suggestionVariants.selected({ theme })
    : suggestionVariants.default({ theme })
  };
`;

/**
 * Loading container base styles
 */
export const loadingBase = css`
  position: absolute;
  right: var(--spacing-md);
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Loading container variants
 */
export const loadingVariants = {
  default: ({ theme }: { theme: ThemeTokens }): string => css`
    ${loadingBase};
    color: ${theme.colors.text.tertiary};
  `,

  overlay: ({ theme }: { theme: ThemeTokens }): string => css`
    ${loadingBase};
    background: rgba(255, 255, 255, 0.9);
    border-radius: var(--radius-md);
    padding: var(--spacing-sm);
  `,
};

/**
 * Composable loading container styles
 */
export const loadingContainer = ({
  variant = 'default',
  theme,
}: {
  variant?: keyof typeof loadingVariants;
  theme: ThemeTokens;
}): string => css`
  ${loadingVariants[variant]({ theme })};
`;

/**
 * No suggestions message styles
 */
export const noSuggestions = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.tertiary};
  text-align: center;
`;

/**
 * Error message styles
 */
export const errorMessage = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.semantic.error};
  background: ${theme.colors.background.tertiary};
  border-left: 3px solid ${theme.colors.semantic.error};
  margin-top: ${theme.spacing.sm};
`;
