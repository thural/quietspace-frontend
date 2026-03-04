/**
 * FormStyled Styles
 * 
 * Enterprise Emotion CSS styles for FormStyled component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base form container styles
 */
export const formBase = css`
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
`;

/**
 * Form size variants
 */
export const formSizes = {
  sm: css`
    gap: var(--spacing-sm);
    padding: var(--spacing-md);
  `,
  md: css`
    gap: var(--spacing-md);
    padding: var(--spacing-lg);
  `,
  lg: css`
    gap: var(--spacing-lg);
    padding: var(--spacing-xl);
  `,
};

/**
 * Form state variants
 */
export const formStates = {
  default: ({ theme }: { theme: ThemeTokens }) => css`
    background: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    box-shadow: ${theme.shadows.sm};
    
    &:hover {
      border-color: ${theme.colors.border.dark};
    }
  `,
  focus: ({ theme }: { theme: ThemeTokens }) => css`
    border-color: ${theme.colors.brand?.['500'] || '#007bff'};
    box-shadow: 0 0 0 3px ${theme.colors.brand?.['200'] || '#e3f2fd'}40;
  `,
};

/**
 * Composable form container styles
 */
export const formContainerStyles = ({
  theme,
  size = 'md'
}: {
  theme: ThemeTokens;
  size?: 'sm' | 'md' | 'lg';
}): string => css`
  ${formBase};
  ${formSizes[size]};
  ${formStates.default({ theme })};
  
  &:focus-within {
    ${formStates.focus({ theme })};
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    ${size === 'sm' ? css`padding: ${theme.spacing.sm}; gap: ${theme.spacing.xs};` :
    size === 'lg' ? css`padding: ${theme.spacing.xl}; gap: ${theme.spacing.md};` :
      css`padding: ${theme.spacing.md}; gap: ${theme.spacing.sm};`}
  }
`;
