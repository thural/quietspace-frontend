/**
 * PureCommentPanel Styles - Enterprise Emotion CSS Implementation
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
 * Creates main comment panel styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createCommentPanelStyles = ({ 
  theme 
}: { 
  theme: ThemeTokens; 
}): string => css`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background: ${theme.colors.background.primary};
  overflow: hidden;
`;

/**
 * Panel container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const panel = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`;

/**
 * Header styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const header = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: 1px solid ${theme.colors.border.light};
  background: ${theme.colors.background.secondary};
`;

/**
 * Title styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const title = ({ theme }: { theme: ThemeTokens }): string => css`
  margin: 0;
`;

/**
 * Comment list styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const commentList = ({ theme }: { theme: ThemeTokens }): string => css`
  flex: 1;
  overflow-y: auto;
  padding: ${theme.spacing.md};
`;

/**
 * Comment item styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {boolean} params.isActive - Whether the comment is active
 * @returns {string} CSS string for styling
 */
export const commentItem = ({ theme, isActive }: { theme: ThemeTokens; isActive?: boolean }): string => css`
  display: flex;
  align-items: flex-start;
  padding: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.sm};
  border-radius: ${theme.radius.md};
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  &:hover {
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.medium};
  }

  ${isActive && css`
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.brand['500']};
  `}

  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: -2px;
  }
`;

/**
 * Comment avatar styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const commentAvatar = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-right: ${theme.spacing.md};
  flex-shrink: 0;
`;

/**
 * Comment content styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const commentContent = ({ theme }: { theme: ThemeTokens }): string => css`
  flex: 1;
  min-width: 0;
`;

/**
 * Comment author styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const commentAuthor = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Comment text styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const commentText = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.sm};
  line-height: 1.5;
`;

/**
 * Comment metadata styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const commentMeta = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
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
  text-align: center;
  padding: ${theme.spacing.xl};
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
  height: 200px;
  background: ${theme.colors.background.primary};
`;
