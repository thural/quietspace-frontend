/**
 * EmojiInput Component Styles
 * 
 * Provides styling functions for the EmojiInput component
 * using Emotion CSS with comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IEmojiInputProps, EmojiInputVariant, EmojiInputSize } from './interfaces';

/**
 * Create emoji input wrapper styles using theme tokens
 */
export const createEmojiInputWrapperStyles = (
    theme: ThemeTokens,
    variant?: EmojiInputVariant,
    size?: EmojiInputSize
): string => {
    return css`
        position: relative;
        
        .react-input-emoji--container {
            background: ${theme.colors.background.primary};
            border: ${theme.border.sm} solid ${theme.colors.border.medium};
            border-radius: ${theme.radius.md};
            transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
            
            &:focus-within {
                border-color: ${theme.colors.brand[500]};
                box-shadow: 0 0 0 3px solid ${theme.colors.brand[200]};
            }
        }
        
        .react-emoji-picker--wrapper {
            position: absolute;
            top: 48px;
            right: 0;
            height: 435px;
            width: 352px;
            overflow: hidden;
            z-index: 10;
            background: ${theme.colors.background.primary};
            border: ${theme.border.sm} solid ${theme.colors.border.medium};
            border-radius: ${theme.radius.lg};
            box-shadow: ${theme.shadows.xl};
        }
        
        .react-input-emoji--button {
            color: ${theme.colors.text.secondary};
            right: 0;
            width: fit-content;
            display: flex;
            padding: ${theme.spacing.md};
            position: absolute;
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            z-index: 1;
            background: none;
            border: none;
            cursor: pointer;
            border-radius: ${theme.radius.md};
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            &:hover {
                background: ${theme.colors.background.tertiary};
                color: ${theme.colors.text.primary};
            }
            
            &:active {
                transform: scale(0.95);
            }
        }
        
        .react-input-emoji--input {
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
            font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
            color: ${theme.colors.text.primary};
            background: transparent;
            border: none;
            outline: none;
            width: 100%;
            
            &::placeholder {
                color: ${theme.colors.text.tertiary};
            }
        }
        
        // Responsive design using theme breakpoints
        @media (max-width: ${theme.breakpoints.sm}) {
            .react-emoji-picker--wrapper {
                width: 280px;
                height: 350px;
            }
        }
    `;
};
