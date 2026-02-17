/** @jsxImportSource @emotion/react */
import React from 'react';
import { useTheme } from '../../styles';
import { IContainerProps } from './interfaces';
import {
  containerAlignmentStyles,
  containerAppearanceStyles,
  containerBaseStyles,
  containerDimensionStyles,
  containerMarginStyles,
  containerOverflowStyles,
  containerResponsiveStyles,
  containerSizeStyles,
  containerSpacingStyles,
  containerVariantStyles
} from './styles';

/**
 * Container Component
 * 
 * Enterprise-grade layout container that provides consistent spacing,
 * positioning, and layout utilities across application with comprehensive
 * variant support and responsive design.
 */
export const Container: React.FC<IContainerProps> = ({
  children,
  variant = 'default',
  size,
  padding,
  margin,
  className,
  testId,
  id,
  onClick,
  style,
  maxWidth,
  minWidth,
  fullHeight,
  verticalAlign,
  horizontalAlign,
  overflow,
  backgroundColor,
  borderRadius,
  boxShadow,
  containerClassName
}) => {
  const theme = useTheme();

  return (
    <div
      css={[
        containerBaseStyles(theme),
        containerVariantStyles(theme, variant),
        containerSizeStyles(theme, size),
        containerSpacingStyles(theme, padding),
        containerMarginStyles(theme, margin),
        containerAlignmentStyles(verticalAlign, horizontalAlign),
        containerResponsiveStyles(theme, variant),
        containerDimensionStyles(fullHeight, maxWidth, minWidth),
        containerAppearanceStyles(theme, backgroundColor, borderRadius, boxShadow),
        containerOverflowStyles(overflow)
      ]}
      className={`${className || ''} ${containerClassName || ''}`}
      id={id?.toString()}
      data-testid={testId}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
};

export default Container;
