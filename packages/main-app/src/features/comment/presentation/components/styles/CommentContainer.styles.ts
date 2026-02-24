/**
 * CommentContainer Styles - Enterprise Emotion CSS Implementation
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
 * Creates comment container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createCommentContainerStyles = ({ 
  theme 
}: { 
  theme: ThemeTokens; 
}): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  padding: ${theme.spacing.lg};
  background: ${theme.colors.background.primary};

  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
  }
`;
