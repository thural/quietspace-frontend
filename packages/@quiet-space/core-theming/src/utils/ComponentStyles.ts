/**
 * Component Style Utilities
 * 
 * Utility functions for creating component styles using theme tokens.
 * Moved from ui-library to establish proper architectural boundaries.
 */

import { css, SerializedStyles } from '@emotion/react';
import type { ThemeTokens } from '../tokens';

/**
 * Create text input styles using theme tokens
 */
export const createTextInputStyles = (theme: ThemeTokens, options?: {
    error?: boolean;
    disabled?: boolean;
    multiline?: boolean;
}): SerializedStyles => {
    return css`
        width: 100%;
        padding: ${theme?.spacing?.md || '12px'};
        font-size: ${theme?.typography?.fontSize?.base || '16px'};
        font-family: ${theme?.typography?.fontFamily?.sans?.join(',') || 'system-ui, sans-serif'};
        color: ${theme?.colors?.text?.primary || '#000'};
        background: ${theme?.colors?.background?.primary || '#fff'};
        border: 1px solid ${theme?.colors?.border?.medium || '#ccc'};
        border-radius: ${theme?.radius?.md || '6px'};
        transition: all ${theme?.animation?.duration?.normal || '0.2s'} ${theme?.animation?.easing?.ease || 'ease'};
        
        &::placeholder {
            color: ${theme?.colors?.text?.tertiary || '#999'};
        }
        
        &:focus {
            outline: none;
            border-color: ${theme?.colors?.brand?.[500] || '#007bff'};
            box-shadow: 0 0 0 3px ${theme?.colors?.brand?.[200] || '#b3d9ff'};
        }
        
        &:hover:not(:focus) {
            border-color: ${theme?.colors?.border?.dark || '#999'};
        }
        
        &:disabled {
            background: ${theme?.colors?.background?.tertiary || '#f5f5f5'};
            color: ${theme?.colors?.text?.tertiary || '#999'};
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        ${options?.multiline && css`
            min-height: 120px;
            resize: vertical;
        `}
        
        ${options?.error && css`
            border-color: ${theme?.colors?.brand?.[500] || '#dc3545'};
            box-shadow: 0 0 0 3px ${theme?.colors?.brand?.[200] || '#f8d7da'};
        `}
    `;
};

/**
 * Create tabs styles using theme tokens
 */
export const createTabsStyles = (theme: ThemeTokens, variant: 'start' | 'vertical' | 'pills' | 'compact' = 'start') => {
    const baseStyles = css`
        display: flex;
        background-color: ${theme?.colors?.background?.secondary || '#f8f9fa'};
        border-radius: ${theme?.radius?.md || '6px'};
    `;

    const variantStyles = {
        start: css`
            flex-direction: row;
            border-bottom: 2px solid ${theme?.colors?.border?.medium || '#ccc'};
        `,
        vertical: css`
            flex-direction: column;
            border-right: 2px solid ${theme?.colors?.border?.medium || '#ccc'};
        `,
        pills: css`
            gap: ${theme?.spacing?.sm || '8px'};
            background-color: transparent;
            border-bottom: none;
        `,
        compact: css`
            padding: ${theme?.spacing?.xxs || theme?.spacing?.xs || '4px'};
            gap: ${theme?.spacing?.xxs || theme?.spacing?.xs || '4px'};
        `
    };

    return css`
        ${baseStyles}
        ${variantStyles[variant]}
    `;
};

/**
 * Create text area styles using theme tokens
 */
export const createTextAreaStyles = (theme: ThemeTokens, options?: {
    error?: boolean;
    disabled?: boolean;
}): SerializedStyles => {
    return css`
        width: 100%;
        padding: ${theme?.spacing?.md || '12px'};
        font-family: ${theme?.typography?.fontFamily?.sans?.join(',') || 'system-ui, sans-serif'};
        font-size: ${theme?.typography?.fontSize?.base || '16px'};
        color: ${theme?.colors?.text?.primary || '#000'};
        background: ${theme?.colors?.background?.primary || '#fff'};
        border: 1px solid ${theme?.colors?.border?.medium || '#ccc'};
        border-radius: ${theme?.radius?.md || '6px'};
        transition: all ${theme?.animation?.duration?.normal || '0.2s'} ${theme?.animation?.easing?.ease || 'ease'};
        resize: vertical;
        min-height: 120px;
        
        &::placeholder {
            color: ${theme?.colors?.text?.tertiary || '#999'};
        }
        
        &:focus {
            outline: none;
            border-color: ${theme?.colors?.brand?.[500] || '#007bff'};
            box-shadow: 0 0 0 3px ${theme?.colors?.brand?.[200] || '#b3d9ff'};
        }
        
        &:hover:not(:focus) {
            border-color: ${theme?.colors?.border?.dark || '#999'};
        }
        
        &:disabled {
            background: ${theme?.colors?.background?.tertiary || '#f5f5f5'};
            color: ${theme?.colors?.text?.tertiary || '#999'};
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        ${options?.error && css`
            border-color: ${theme?.colors?.semantic?.error || '#dc3545'};
            box-shadow: 0 0 0 3px ${theme?.colors?.semantic?.error || '#dc3545'};
        `}
    `;
};

/**
 * Create search input styles using theme tokens
 */
export const createSearchInputStyles = (theme: ThemeTokens) => {
    return css`
        position: relative;
        width: 100%;
        
        .input-field {
            width: 100%;
            padding: ${theme?.spacing?.md || '12px'};
            font-size: ${theme?.typography?.fontSize?.base || '16px'};
            font-family: ${theme?.typography?.fontFamily?.sans?.join(',') || 'system-ui, sans-serif'};
            color: ${theme?.colors?.text?.primary || '#000'};
            background: ${theme?.colors?.background?.primary || '#fff'};
            border: 1px solid ${theme?.colors?.border?.light || '#ddd'};
            border-radius: ${theme?.radius?.sm || '4px'};
            transition: all ${theme?.animation?.duration?.normal || '0.2s'} ${theme?.animation?.easing?.ease || 'ease'};
        }
        
        .suggestions-dropdown {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: ${theme?.colors?.background?.primary || '#fff'};
            border: 1px solid ${theme?.colors?.border?.light || '#ddd'};
            border-radius: ${theme?.radius?.sm || '4px'};
            box-shadow: ${theme?.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
        }
        
        .suggestion-item {
            padding: ${theme?.spacing?.sm || '8px'} ${theme?.spacing?.md || '12px'};
            cursor: pointer;
            border-bottom: 1px solid ${theme?.colors?.border?.light || '#ddd'};
            transition: all ${theme?.animation?.duration?.fast || '0.15s'} ${theme?.animation?.easing?.ease || 'ease'};
            
            &:hover {
                background: ${theme?.colors?.background?.secondary || '#f8f9fa'};
            }
            
            &:last-child {
                border-bottom: none;
            }
        }
        
        .loading-container {
            position: absolute;
            right: ${theme?.spacing?.md || '12px'};
            top: 50%;
            transform: translateY(-50%);
        }
    `;
};

/**
 * Create emoji input styles using theme tokens
 */
export const createEmojiInputStyles = (theme: ThemeTokens) => {
    return css`
        position: relative;
        
        .react-input-emoji--container {
            position: relative;
        }
        
        .input-field {
            width: 100%;
            padding: ${theme?.spacing?.md || '12px'};
            font-size: ${theme?.typography?.fontSize?.base || '16px'};
            font-family: ${theme?.typography?.fontFamily?.sans?.join(',') || 'system-ui, sans-serif'};
            color: ${theme?.colors?.text?.primary || '#000'};
            background: ${theme?.colors?.background?.primary || '#fff'};
            border: 1px solid ${theme?.colors?.border?.light || '#ddd'};
            border-radius: ${theme?.radius?.sm || '4px'};
            transition: all ${theme?.animation?.duration?.normal || '0.2s'} ${theme?.animation?.easing?.ease || 'ease'};
            padding-right: ${theme?.spacing?.lg || '16px'};
        }
    `;
};

/**
 * Create segmented control styles using theme tokens
 */
export const createSegmentedControlStyles = (theme: ThemeTokens, variant: 'default' | 'compact' | 'pills' = 'default', _color: string = 'brand.500') => {
    const baseStyles = css`
        display: flex;
        background-color: ${theme?.colors?.background?.secondary || '#f8f9fa'};
        border-radius: ${theme?.radius?.sm || '4px'};
        gap: ${theme?.spacing?.sm || '8px'};
    `;

    const variantStyles = {
        default: css`
            padding: ${theme?.spacing?.md || '12px'} ${theme?.spacing?.lg || '16px'};
            gap: ${theme?.spacing?.sm || '8px'};
        `,
        compact: css`
            padding: ${theme?.spacing?.xxs || theme?.spacing?.xs || '4px'};
            gap: ${theme?.spacing?.xxs || theme?.spacing?.xs || '4px'};
        `,
        pills: css`
            background-color: transparent;
            gap: ${theme?.spacing?.sm || '8px'};
            border-bottom: none;
        `
    };

    return css`
        ${baseStyles}
        ${variantStyles[variant]}
    `;
};

/**
 * Create loading spinner styles using theme tokens
 */
export const createLoadingSpinnerStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeMap = {
        sm: '16px',
        md: '24px',
        lg: '32px'
    };

    return css`
        position: absolute;
        right: ${theme?.spacing?.md || '12px'};
        top: 50%;
        transform: translateY(-50%);
        width: ${sizeMap[size]};
        height: ${sizeMap[size]};
        border: 2px solid ${theme?.colors?.border?.medium || '#ccc'};
        border-top: ${sizeMap[size]} solid ${theme?.colors?.brand?.[500] || '#007bff'};
        border-radius: 50%;
        background: linear-gradient(
            to bottom,
            ${theme?.colors?.brand?.[400] || '#007bff'},
            ${theme?.colors?.brand?.[600] || '#0056b3'}
        );
        animation: spin 1.5s infinite linear;
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
};

/**
 * Create post list styles using theme tokens
 */
export const createPostListStyles = (theme: ThemeTokens) => {
    return css`
        display: flex;
        flex-direction: column;
        gap: ${theme?.spacing?.md || '12px'};
        
        .post-item {
            padding: ${theme?.spacing?.md || '12px'};
            border-radius: ${theme?.radius?.md || '6px'};
            background: ${theme?.colors?.background?.primary || '#fff'};
            border: 1px solid ${theme?.colors?.border?.light || '#ddd'};
            transition: all ${theme?.animation?.duration?.normal || '0.2s'} ${theme?.animation?.easing?.ease || 'ease'};
            
            &:hover {
                background: ${theme?.colors?.background?.secondary || '#f8f9fa'};
                transform: translateY(-2px);
                box-shadow: ${theme?.shadows?.lg || '0 4px 6px rgba(0, 0, 0, 0.1)'};
            }
        }
        
        .post-skeleton {
            padding: ${theme?.spacing?.md || '12px'};
            border-radius: ${theme?.radius?.md || '6px'};
            background: ${theme?.colors?.background?.secondary || '#f8f9fa'};
            background-size: 200% 100%;
            background-position: -200% 0;
            animation: loading 1.5s infinite;
            
            @keyframes loading {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 100%; }
            }
        }
        
        .post-loading {
            display: flex;
            flex-direction: column;
            gap: ${theme?.spacing?.md || '12px'};
            width: 100%;
            
            .spinner {
                align-self: center;
            }
        }
        
        .post-empty {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: ${theme?.spacing?.md || '12px'};
            width: 100%;
            padding: ${theme?.spacing?.lg || '16px'};
        }
    `;
};

/**
 * Create post card styles using theme tokens
 */
export const createPostCardStyles = (theme: ThemeTokens) => {
    return css`
        padding: ${theme?.spacing?.md || '12px'};
        border-radius: ${theme?.radius?.md || '6px'};
        background: ${theme?.colors?.background?.primary || '#fff'};
        border: 1px solid ${theme?.colors?.border?.light || '#ddd'};
        transition: all ${theme?.animation?.duration?.normal || '0.2s'} ${theme?.animation?.easing?.ease || 'ease'};
        
        .post-header {
            display: flex;
            flex-direction: column;
            gap: ${theme?.spacing?.xs || '4px'};
            margin-bottom: ${theme?.spacing?.md || '12px'};
            
            .author {
                display: flex;
                align-items: center;
                gap: ${theme?.spacing?.xs || '4px'};
                
                .avatar {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: ${theme?.colors?.background?.tertiary || '#e9ecef'};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: ${theme?.typography?.fontWeight?.bold || '700'};
                    color: ${theme?.colors?.text?.inverse || '#fff'};
                }
                
                .author-info {
                    display: flex;
                    flex-direction: column;
                    gap: ${theme?.spacing?.xs || '4px'};
                }
                
                .author-name {
                    font-size: ${theme?.typography?.fontSize?.sm || '14px'};
                    font-weight: ${theme?.typography?.fontWeight?.medium || '500'};
                    color: ${theme?.colors?.text?.primary || '#000'};
                }
                
                .author-meta {
                    font-size: ${theme?.typography?.fontSize?.xs || '12px'};
                    color: ${theme?.colors?.text?.tertiary || '#999'};
                }
            }
        }
        
        .post-content {
            margin-bottom: ${theme?.spacing?.md || '12px'};
            
            p {
                line-height: ${theme?.typography?.lineHeight?.normal || '1.5'};
                color: ${theme?.colors?.text?.primary || '#000'};
                margin-bottom: ${theme?.spacing?.sm || '8px'};
            }
        }
        
        .post-meta {
            display: flex;
            align-items: center;
            gap: ${theme?.spacing?.xs || '4px'};
            margin-top: ${theme?.spacing?.sm || '8px'};
            
            .timestamp {
                font-size: ${theme?.typography?.fontSize?.xs || '12px'};
                color: ${theme?.colors?.text?.tertiary || '#999'};
            }
        }
    `;
};
