/** @jsxImportSource @emotion/css */
import type { ThemeTokens } from '@quiet-space/core-theming';
import { createContainerInlineStyles } from './ContainerInline.styles';
import { IContainerProps } from './interfaces';

/**
 * Container Component
 * 
 * Enterprise-grade layout container that provides consistent spacing,
 * positioning, and layout utilities across application with comprehensive
 * variant support and responsive design.
 */
export const Container: React.FC<IContainerProps> = ({
  children,
  className = '',
  id,
  testId,
  onClick,
  style,
  variant = 'default',
  size = 'md',
  padding = 'md',
  margin = 'none',
  maxWidth,
  minWidth,
  fullHeight,
  verticalAlign = 'center',
  horizontalAlign = 'stretch',
  overflow = 'visible',
  backgroundColor,
  borderRadius,
  boxShadow,
  containerClassName,
  theme
}) => {
  const currentTheme = theme || ({} as ThemeTokens);

  const containerStyles = createContainerInlineStyles(
    currentTheme,
    verticalAlign,
    horizontalAlign,
    padding,
    size,
    margin,
    overflow,
    borderRadius,
    variant,
    boxShadow,
    backgroundColor
  );

  return (
    <div
      className={`${className || ''} ${variant || ''}`}
      css={containerStyles}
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
