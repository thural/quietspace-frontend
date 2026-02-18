/** @jsxImportSource @emotion/react */
import React from 'react';
import { boxContainerStyles } from './styles/BoxStyled.styles';
import { IBoxStyledProps, IBoxStyledState } from './interfaces/IBoxStyled';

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
  ...props
}) => {
  return (
    <div
      css={boxContainerStyles()}
      ref={forwardedRef}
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
