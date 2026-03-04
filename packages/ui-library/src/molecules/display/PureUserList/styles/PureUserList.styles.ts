/**
 * PureUserList Styles - Enterprise Emotion CSS Implementation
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
import { UserListLayout } from '../interfaces/IPureUserList';

/**
 * Creates main user list styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createUserListStyles = ({ 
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
 * List container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {UserListLayout} params.layout - Layout variant
 * @returns {string} CSS string for styling
 */
export const list = ({ theme, layout = 'default' }: { theme: ThemeTokens; layout?: UserListLayout }): string => css`
  flex: 1;
  overflow-y: auto;
  padding: ${theme.spacing.md};

  ${layout === 'grid' && css`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: ${theme.spacing.md};
    padding: ${theme.spacing.lg};
  `}

  ${layout === 'masonry' && css`
    column-count: 2;
    column-gap: ${theme.spacing.md};
    padding: ${theme.spacing.lg};
  `}

  ${layout === 'list' && css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  `}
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
  color: ${theme.colors.text.primary};
`;

/**
 * User item styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const userItem = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.md};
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

/**
 * Search container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const searchContainer = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border.light};
`;

/**
 * Search input styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const searchInput = ({ theme }: { theme: ThemeTokens }): string => css`
  width: 100%;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.secondary};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand['500']};
    box-shadow: 0 0 0 2px ${theme.colors.brand['200']};
  }

  &::placeholder {
    color: ${theme.colors.text.secondary};
  }
`;
