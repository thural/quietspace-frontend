/**
 * PureChatSidebar Styles - Enterprise Emotion CSS Implementation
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
import { IChatStatus } from '../interfaces/IPureChatSidebar';

/**
 * Creates main chat sidebar styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const createChatSidebarStyles = ({ 
  theme 
}: { 
  theme: ThemeTokens; 
}): string => css`
  display: flex;
  flex-direction: column;
  width: 320px;
  height: 100%;
  background: ${theme.colors.background.primary};
  border-right: 1px solid ${theme.colors.border.light};
  overflow: hidden;

  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    width: 100%;
    height: auto;
    max-height: 50vh;
  }
`;

/**
 * Sidebar container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const sidebar = ({ theme }: { theme: ThemeTokens }): string => css`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
`;

/**
 * Header styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const header = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border.light};
`;

/**
 * Title styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const title = ({ theme }: { theme: ThemeTokens }): string => css`
  padding: ${theme.spacing.lg};
  border-bottom: 1px solid ${theme.colors.border.light};
`;

/**
 * Search container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const searchContainer = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.sm};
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

/**
 * Chat list styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const chatList = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  flex-direction: column;
`;

/**
 * Chat item styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {boolean} params.isActive - Whether the chat is active
 * @returns {string} CSS string for styling
 */
export const chatItem = ({ theme, isActive }: { theme: ThemeTokens; isActive?: boolean }): string => css`
  display: flex;
  align-items: center;
  padding: ${theme.spacing.md};
  cursor: pointer;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;

  &:hover {
    background: ${theme.colors.background.secondary};
  }

  ${isActive && css`
    background: ${theme.colors.background.secondary};
    border-left-color: ${theme.colors.brand['500']};
  `}

  &:focus {
    outline: 2px solid ${theme.colors.brand['500']};
    outline-offset: -2px;
  }
`;

/**
 * Chat avatar styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const chatAvatar = ({ theme }: { theme: ThemeTokens }): string => css`
  position: relative;
  margin-right: ${theme.spacing.md};
  flex-shrink: 0;
`;

/**
 * Chat info styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const chatInfo = ({ theme }: { theme: ThemeTokens }): string => css`
  flex: 1;
  min-width: 0;
`;

/**
 * Chat name styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const chatName = ({ theme }: { theme: ThemeTokens }): string => css`
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Chat last message styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const chatLastMessage = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

/**
 * Chat status styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const chatStatus = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  align-items: center;
  margin-left: ${theme.spacing.sm};
  flex-shrink: 0;
`;

/**
 * Status indicator styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {IChatStatus} params.status - Chat status
 * @returns {string} CSS string for styling
 */
export const statusIndicator = ({ theme, status }: { theme: ThemeTokens; status: IChatStatus }): string => css`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid ${theme.colors.background.primary};

  ${status === IChatStatus.ONLINE && css`
    background: ${theme.colors.semantic.success};
  `}

  ${status === IChatStatus.AWAY && css`
    background: ${theme.colors.semantic.warning};
  `}

  ${status === IChatStatus.BUSY && css`
    background: ${theme.colors.semantic.error};
  `}

  ${status === IChatStatus.OFFLINE && css`
    background: ${theme.colors.text.secondary};
  `}

  ${status === IChatStatus.INVISIBLE && css`
    background: transparent;
    border-color: ${theme.colors.text.secondary};
  `}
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
  padding: ${theme.spacing.xl};
  text-align: center;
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
