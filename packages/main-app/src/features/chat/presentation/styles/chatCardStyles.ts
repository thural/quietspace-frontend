/**
 * Chat Card Component Styles - Emotion CSS Version
 * 
 * Migrated from styled-components to emotion while maintaining
 * the same styling behavior and enhanced theme integration.
 */

/** @jsxImportSource @emotion/react */
import { css, SerializedStyles } from '@emotion/react';

// Basic theme interface for migration
interface EnhancedTheme {
  colors: {
    background: {
      secondary: string;
      transparent: string;
    };
  };
  spacing: {
    sm: string;
  };
  radius: {
    md: string;
  };
  animation: {
    duration: {
      fast: string;
    };
    easing: {
      ease: string;
    };
  };
}

export const chatCardStyles = (theme: EnhancedTheme, isSelected?: boolean): SerializedStyles => css`
  display: flex;
  align-items: center;
  flex-flow: row nowrap;
  justify-items: flex-start;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm};
  background-color: ${isSelected ? theme.colors.background.secondary : theme.colors.background.transparent};
  border-radius: ${theme.radius.md} 0 0 ${theme.radius.md};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

export const chatCardAltStyles = (theme: EnhancedTheme): SerializedStyles => css`
  padding-left: 0;
  border-radius: ${theme.radius.md} 0 0 ${theme.radius.md};
  margin-left: ${theme.spacing.sm};
`;

// Legacy styled-component exports for backward compatibility
export const ChatCard = chatCardStyles;
export const ChatCardAlt = chatCardAltStyles;
padding: ${ props => props.theme.spacing.xs } 0;
background - color: ${ props => props.theme.colors.background.transparent };
transition: all ${ props => props.theme.animation.duration.fast } ${ props => props.theme.animation.easing.ease };
  
  &:hover {
  background - color: ${ props => props.theme.colors.background.secondary };
}
`;

export const ChatDetails = styled.div<{ theme: EnhancedTheme }>`
display: flex;
flex - direction: column;
gap: ${ props => props.theme.spacing.xs };
  
  & p {
  line - height: ${ props => props.theme.typography.lineHeight.tight };
  font - weight: inherit;
  color: ${ props => props.theme.colors.text.secondary };
  margin: 0;
}
`;

// Legacy export for backward compatibility during migration
export const chatCardStyles = {
  chatCard: ChatCard,
  chatCardAlt: ChatCardAlt,
  chatDetails: ChatDetails,
};

export default chatCardStyles;