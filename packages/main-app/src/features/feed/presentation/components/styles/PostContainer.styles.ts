/**
 * PostContainer Styles - Enterprise Emotion CSS Implementation
 * 
 * Enterprise-grade styling system with direct theme access patterns.
 * Follows 2025-2026 style standards with composable functions.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates post container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createPostContainerStyles = ({ 
  theme 
}: { 
  theme: ThemeTokens; 
}): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};
  max-width: 1000px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};

  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
    margin: ${theme.spacing.sm};
  }
`;
