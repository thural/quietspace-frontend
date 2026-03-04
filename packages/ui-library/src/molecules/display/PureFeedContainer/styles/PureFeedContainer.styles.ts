/**
 * PureFeedContainer Styles - Enterprise Emotion CSS Implementation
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
import type { ThemeTokens } from '@quiet-space/core/theming';
import { FeedLayout } from '../interfaces/IPureFeedContainer';

/**
 * Creates main feed container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {FeedLayout} params.layout - Layout variant
 * @returns {string} CSS string for styling
 */
export const createFeedContainerStyles = ({ 
  theme, 
  layout = 'default' 
}: { 
  theme: ThemeTokens; 
  layout?: FeedLayout;
}): string => css`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background: ${theme.colors.background.primary};
  overflow: hidden;

  ${layout === 'grid' && css`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: ${theme.spacing.md};
  `}

  ${layout === 'list' && css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  `}

  ${layout === 'masonry' && css`
    column-count: 2;
    column-gap: ${theme.spacing.md};
  `}
`;

/**
 * Container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const container = ({ theme }: { theme: ThemeTokens }): string => css`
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
  display: flex;
  justify-content: space-between;
  align-items: center;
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
  color: ${theme.colors.text.primary};
`;

/**
 * Header actions styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const headerActions = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
`;

/**
 * Create post button styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createPostButton = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background: ${theme.colors.brand['500']};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${theme.colors.brand['600']};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: 2px;
  }
`;

/**
 * Refresh button styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const refreshButton = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background: ${theme.colors.semantic.success};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${theme.colors.semantic.successDark};
  }

  &:focus {
    outline: 2px solid ${theme.colors.semantic.success};
    outline-offset: 2px;
  }
`;

/**
 * Feed content styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const feedContent = ({ theme }: { theme: ThemeTokens }): string => css`
  flex: 1;
  overflow-y: auto;
  padding: ${theme.spacing.md};
`;

/**
 * Feed item styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {boolean} params.isActive - Whether the item is active
 * @returns {string} CSS string for styling
 */
export const feedItem = ({ theme, isActive }: { theme: ThemeTokens; isActive?: boolean }): string => css`
  padding: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.md};
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.border.light};
  cursor: pointer;
  transition: all 0.2s ease;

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
 * Post title styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const postTitle = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.sm};
  color: ${theme.colors.text.primary};
`;

/**
 * Post content styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const postContent = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.sm};
  line-height: 1.5;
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
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.xs};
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
  min-height: 300px;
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
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

/**
 * Create form overlay styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createFormOverlay = ({ theme }: { theme: ThemeTokens }): string => css`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

/**
 * Create form content styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createFormContent = ({ theme }: { theme: ThemeTokens }): string => css`
  background: ${theme.colors.background.primary};
  padding: ${theme.spacing.xl};
  border-radius: ${theme.radius.lg};
  max-width: 500px;
  width: 90%;
`;
