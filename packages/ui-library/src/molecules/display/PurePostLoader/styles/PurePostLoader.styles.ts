/**
 * PurePostLoader Styles - Enterprise Emotion CSS Implementation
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
 * Creates main post loader styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createPostLoaderStyles = ({ 
  theme 
}: { 
  theme: ThemeTokens; 
}): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};
  max-width: 800px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};

  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
    margin: ${theme.spacing.sm};
  }
`;

/**
 * Container styles for post content
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const container = ({ theme }: { theme: ThemeTokens }): string => css`
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.border.light};
  box-shadow: ${theme.shadows.md};
  overflow: hidden;
`;

/**
 * Post content styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const postContent = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.xl};
`;

/**
 * Post header styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const postHeader = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.lg};
  padding-bottom: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border.light};
`;

/**
 * Post title styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const postTitle = ({ theme }: { theme: ThemeTokens }): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0 0 ${theme.spacing.sm} 0;
  line-height: 1.2;
`;

/**
 * Post metadata styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const postMeta = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

/**
 * Loading overlay styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const loadingOverlay = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.border.light};
`;

/**
 * Error container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const errorContainer = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.border.light};
  padding: ${theme.spacing.xl};
`;

/**
 * Empty state styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const emptyState = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.border.light};
  padding: ${theme.spacing.xl};
  text-align: center;
`;
