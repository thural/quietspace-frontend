/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { SystemStatusType } from '../interfaces';

export const getStatusColor = (theme: ThemeTokens, status: SystemStatusType): string => {
    const colors: Record<SystemStatusType, string> = {
        healthy: '#10b981',
        degraded: '#f59e0b',
        down: '#ef4444',
        unknown: theme.colors.text.secondary
    };

    return colors[status] || colors.unknown;
};

export const getStatusIcon = (status: SystemStatusType): string => {
    const icons: Record<SystemStatusType, string> = {
        healthy: '✅',
        degraded: '⚠️',
        down: '❌',
        unknown: '❓'
    };

    return icons[status] || icons.unknown;
};

export const getStatusText = (status: SystemStatusType): string => {
    const texts: Record<SystemStatusType, string> = {
        healthy: 'Healthy',
        degraded: 'Degraded',
        down: 'Down',
        unknown: 'Unknown'
    };

    return texts[status] || texts.unknown;
};

export const createContainerStyles = (
    theme: ThemeTokens,
    options: {
        variant?: 'dots' | 'cards' | 'list';
        orientation?: 'horizontal' | 'vertical';
        size?: 'sm' | 'md' | 'lg';
        compact?: boolean;
    } = {}
): string => {
    const { variant = 'dots', orientation = 'horizontal', size = 'md', compact = false } = options;
    const isHorizontal = orientation === 'horizontal';

    const gapMap = {
        sm: compact ? theme.spacing.xs : theme.spacing.sm,
        md: compact ? theme.spacing.sm : theme.spacing.md,
        lg: compact ? theme.spacing.md : theme.spacing.lg
    };

    return css`
    display: flex;
    ${isHorizontal ? 'flex-direction: row;' : 'flex-direction: column;'}
    gap: ${gapMap[size]};
    align-items: ${isHorizontal ? 'center' : 'flex-start'};
    
    ${variant === 'list' && css`
      flex-direction: column;
      align-items: stretch;
    `}
  `;
};

export const createStatusDotStyles = (
    theme: ThemeTokens,
    status: SystemStatusType,
    options: {
        size?: 'sm' | 'md' | 'lg';
    } = {}
): string => {
    const { size = 'md' } = options;

    const sizeMap = {
        sm: theme.spacing.xs,
        md: theme.spacing.sm,
        lg: theme.spacing.md
    };

    return css`
    width: ${sizeMap[size]};
    height: ${sizeMap[size]};
    border-radius: ${theme.radius.full};
    background-color: ${getStatusColor(theme, status)};
    border: ${theme.border.sm} solid ${theme.colors.background.primary};
    box-shadow: ${theme.shadows.sm};
    flex-shrink: 0;
    
    &:hover {
      transform: scale(1.1);
      box-shadow: ${theme.shadows.md};
    }
  `;
};

export const createStatusCardStyles = (
    theme: ThemeTokens,
    status: SystemStatusType,
    options: {
        size?: 'sm' | 'md' | 'lg';
        hovered?: boolean;
    } = {}
): string => {
    const { size = 'md', hovered = false } = options;

    const paddingMap = {
        sm: `${theme.spacing.xs} ${theme.spacing.sm}`,
        md: `${theme.spacing.sm} ${theme.spacing.md}`,
        lg: `${theme.spacing.md} ${theme.spacing.lg}`
    };

    const fontSizeMap = {
        sm: theme.typography.fontSize.sm,
        md: theme.typography.fontSize.base,
        lg: theme.typography.fontSize.lg
    };

    return css`
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    padding: ${paddingMap[size]};
    background-color: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.sm};
    font-size: ${fontSizeMap[size]};
    color: ${theme.colors.text.primary};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    ${hovered && css`
      border-color: ${getStatusColor(theme, status)};
      box-shadow: ${theme.shadows.md};
      transform: translateY(-1px);
    `}
    
    .status-dot {
      width: ${theme.spacing.xs};
      height: ${theme.spacing.xs};
      border-radius: ${theme.radius.full};
      background-color: ${getStatusColor(theme, status)};
      flex-shrink: 0;
    }
    
    .status-icon {
      font-size: ${size === 'sm' ? theme.typography.fontSize.base : size === 'md' ? theme.typography.fontSize.lg : theme.typography.fontSize.xl};
    }
    
    .status-label {
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
    }
    
    .status-text {
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
    }
  `;
};

export const createStatusListStyles = (
    theme: ThemeTokens,
    options: {
        size?: 'sm' | 'md' | 'lg';
    } = {}
): string => {
    const { size = 'md' } = options;

    const paddingMap = {
        sm: `${theme.spacing.xs} ${theme.spacing.sm}`,
        md: `${theme.spacing.sm} ${theme.spacing.md}`,
        lg: `${theme.spacing.md} ${theme.spacing.lg}`
    };

    return css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${paddingMap[size]};
    background-color: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-radius: ${theme.radius.sm};
    font-size: ${size === 'sm' ? theme.typography.fontSize.base : size === 'md' ? theme.typography.fontSize.lg : theme.typography.fontSize.xl};
    
    &:hover {
      background-color: ${theme.colors.background.secondary};
      border-color: ${theme.colors.border.dark};
    }
    
    .status-left {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
    }
    
    .status-right {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .status-indicator {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
    }
    
    .status-dot {
      width: ${theme.spacing.xs};
      height: ${theme.spacing.xs};
      border-radius: ${theme.radius.full};
      background-color: ${theme.colors.text.secondary};
    }
    
    .status-label {
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
    }
    
    .status-details {
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
    }
  `;
};

export const createLabelStyles = (
    theme: ThemeTokens,
    options: {
        size?: 'sm' | 'md' | 'lg';
        showLabels?: boolean;
    } = {}
): string => {
    const { size = 'md', showLabels = true } = options;

    if (!showLabels) return css`display: none;`;

    const fontSizeMap = {
        sm: theme.typography.fontSize.sm,
        md: theme.typography.fontSize.base,
        lg: theme.typography.fontSize.lg
    };

    return css`
    font-size: ${fontSizeMap[size]};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.primary};
    margin-left: ${theme.spacing.xs};
  `;
};

export const createDetailsStyles = (
    theme: ThemeTokens,
    options: {
        size?: 'sm' | 'md' | 'lg';
        showDetails?: boolean;
    } = {}
): string => {
    const { size = 'md', showDetails = true } = options;

    if (!showDetails) return css`display: none;`;

    const fontSizeMap = {
        sm: theme.typography.fontSize.xs,
        md: theme.typography.fontSize.sm,
        lg: theme.typography.fontSize.base
    };

    return css`
    font-size: ${fontSizeMap[size]};
    color: ${theme.colors.text.secondary};
    margin-top: ${theme.spacing.xs};
    line-height: 1.4;
  `;
};

export const createLastCheckedStyles = (
    theme: ThemeTokens,
    options: {
        size?: 'sm' | 'md' | 'lg';
        showLastChecked?: boolean;
    } = {}
): string => {
    const { size = 'md', showLastChecked = true } = options;

    if (!showLastChecked) return css`display: none;`;

    const fontSizeMap = {
        sm: theme.typography.fontSize.xs,
        md: theme.typography.fontSize.sm,
        lg: theme.typography.fontSize.base
    };

    return css`
    font-size: ${fontSizeMap[size]};
    color: ${theme.colors.text.tertiary};
    font-style: italic;
    margin-top: ${theme.spacing.xs};
  `;
};
