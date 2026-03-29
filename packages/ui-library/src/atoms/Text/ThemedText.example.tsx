/**
 * Example: Complete Theme-Enhanced Text Component
 * 
 * Demonstrates full usage of the working @quiet-space/core-theming system
 */

import * as React from 'react';
import { Text as RNText } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { textNativeStyles } from './Text.native.styles';

// ✅ Theme-aware component interface
export interface ThemedTextProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'body1' | 'body2' | 'caption';
  color?: 'primary' | 'secondary' | 'accent' | 'error' | 'warning' | 'success';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  style?: any;
  testID?: string;
}

// ✅ Complete theme-aware component
export const ThemedText: React.FC<ThemedTextProps> = ({
  children,
  variant = 'body1',
  color = 'primary',
  weight = 'normal',
  align = 'auto',
  style,
  testID,
}) => {
  // ✅ Hook into the theme system
  const { theme } = useUnistyles<ThemeTokens>();
  const styles = textNativeStyles(theme);

  // ✅ Get variant styles
  const getVariantStyles = () => {
    switch (variant) {
      case 'h1': return styles.textH1;
      case 'h2': return styles.textH2;
      case 'h3': return styles.textH3;
      case 'body1': return styles.textBody1;
      case 'body2': return styles.textBody2;
      case 'caption': return styles.textCaption;
      default: return styles.textBody1;
    }
  };

  // ✅ Get color from theme tokens
  const getColorFromTheme = () => {
    switch (color) {
      case 'primary': return theme.colors.textPrimary;
      case 'secondary': return theme.colors.textSecondary;
      case 'accent': return theme.colors.primary;
      case 'error': return theme.colors.error;
      case 'warning': return theme.colors.warning;
      case 'success': return theme.colors.success;
      default: return theme.colors.textPrimary;
    }
  };

  // ✅ Get font weight from theme
  const getFontWeight = () => {
    switch (weight) {
      case 'light': return '300';
      case 'normal': return '400';
      case 'medium': return '500';
      case 'semibold': return '600';
      case 'bold': return '700';
      default: return '400';
    }
  };

  return (
    <RNText
      testID={testID}
      style={[
        styles.textBase,
        getVariantStyles(),
        {
          color: getColorFromTheme(),
          fontWeight: getFontWeight(),
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
};

// ✅ Usage examples:
/*
<ThemedText variant="h1" color="primary" weight="bold">
  Hello World
</ThemedText>

<ThemedText variant="body2" color="secondary">
  This uses the working theme system
</ThemedText>

<ThemedText variant="caption" color="accent" align="center">
  Fully type-safe theming
</ThemedText>
*/
