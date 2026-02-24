/**
 * PostCardMobile Styles - Enterprise Emotion CSS Implementation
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
 * Creates post card mobile styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createPostCardMobileStyles = ({ 
  theme 
}: { 
  theme: ThemeTokens; 
}): string => css`
  display: flex;
  flex-direction: column;
  width: 100%;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.medium};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }

  &:active {
    transform: translateY(0);
    box-shadow: ${theme.shadows.sm};
  }
`;
