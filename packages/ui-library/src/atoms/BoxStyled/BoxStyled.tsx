
import React from 'react';
import { boxContainerStyles } from './styles/BoxStyled.styles';
import { IBoxStyledProps, IBoxStyledState } from './interfaces/IBoxStyled';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Enterprise BoxStyled Component
 * 
 * A versatile box container component with enterprise-grade styling,
 * theme integration, and responsive design. Built with Emotion CSS
 * for optimal performance and consistency.
 * 
 * @example
 * ```tsx
 * <BoxStyled className="custom-box">
 *   <Content />
 * </BoxStyled>
 * ```
 */
export const BoxStyled: React.FC<IBoxStyledProps> = ({
  forwardedRef,
  children,
  className,
  testId,
  theme,
  ...props
}) => {
  if (!theme) {
    throw new Error('BoxStyled component requires a theme prop');
  }

  return (
    <div
      css={boxContainerStyles(theme)}
      ref={forwardedRef as React.Ref<HTMLDivElement>}
      className={className}
      data-testid={testId}
      {...props}
    >
      {children}
    </div>
  );
};

BoxStyled.displayName = 'BoxStyled';

export default BoxStyled;
