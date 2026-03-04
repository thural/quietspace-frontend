/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * WithAuth Styles
 * 
 * Enterprise-grade @emotion/css styles with theme dependency injection
 * for withAuth HOC following 2025-2026 style standards.
 * 
 * Features:
 * - Direct theme token access (zero utility function overhead)
 * - Responsive design with theme breakpoints
 * - Accessibility-first styling with proper focus states
 * - Animation and transition support
 * - Enterprise color system integration
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */

/**
 * Create withAuth container styles with theme integration.
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for withAuth container
 */
export const createWithAuthStyles = (theme: ThemeTokens): { container: string } => {
  const container = css`
    /* Base container styles with DIRECT theme access */
    display: block;
    position: relative;
    width: 100%;
    height: 100%;

    /* Theme integration with direct token access */
    background-color: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};

    /* Responsive design with DIRECT theme breakpoints */
    @media (max-width: ${theme.breakpoints.sm}) {
      padding: ${theme.spacing.xs};
    }

    @media (max-width: ${theme.breakpoints.md}) {
      padding: ${theme.spacing.sm};
    }

    /* State-based styling */
    &[data-state="loading"] {
      pointer-events: none;
      opacity: 0.7;
    }

    &[data-state="fallback"] {
      background-color: ${theme.colors.background.secondary};
      border: 1px solid ${theme.colors.border.medium};
    }

    &[data-state="error"] {
      background-color: ${theme.colors.background.secondary};
      border: 1px solid ${theme.colors.semantic.error};
    }

    /* Authentication state indicators */
    &[data-authenticated="true"] {
      border: 1px solid ${theme.colors.semantic.success};
    }

    &[data-authorized="true"] {
      background-color: ${theme.colors.background.primary};
    }

    /* Focus styles for accessibility */
    &:focus-within {
      outline: 2px solid ${theme.colors.brand['500']};
      outline-offset: 2px;
    }
  `;

  return {
    container
  };
};

/**
 * Create withAuth loading styles.
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for loading state
 */
export const createWithAuthLoadingStyles = (theme: ThemeTokens): string => css`
  /* Loading container positioning */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.xl};

  /* Theme integration */
  background-color: ${theme.colors.background.overlay};
  color: ${theme.colors.text.secondary};

  /* Typography */
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};

  /* Animation */
  animation: fadeIn 0.3s ease-in-out;
`;

/**
 * Create withAuth error styles.
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for error state
 */
export const createWithAuthErrorStyles = (theme: ThemeTokens): string => css`
  /* Error container positioning */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.xl};

  /* Theme integration */
  background-color: ${theme.colors.background.secondary};
  border: 2px solid ${theme.colors.semantic.error};
  border-radius: ${theme.radius.lg};
  color: ${theme.colors.semantic.error};

  /* Typography */
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};

  /* Shadow for elevation */
  box-shadow: ${theme.shadows.md};

  /* Animation */
  animation: slideIn 0.3s ease-out;

  /* Focus styles for accessibility */
  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: 2px;
  }
`;
