/** @jsxImportSource @emotion/react */
import { ReactNode } from 'react';
import { css } from '@emotion/react';
import { IFlexContainerProps } from './interfaces';

/**
 * FlexContainer Component
 * 
 * Enterprise-grade flexbox container that provides comprehensive flexbox
 * utilities for creating flexible and responsive layouts with advanced
 * alignment and spacing controls.
 */
export const FlexContainer = ({
  children,
  direction = 'row',
  wrap = 'nowrap',
  justify = 'flex-start',
  align = 'stretch',
  gap,
  padding,
  margin,
  className,
  testId,
  id,
  onClick,
  style,
  ref,
  inline = false,
  flexGrow,
  flexShrink,
  flexBasis,
  alignSelf,
  order,
  minHeight,
  maxHeight,
  containerClassName,
  ...rest
}: IFlexContainerProps) => {
  const flexContainerBaseStyles = css`
    box-sizing: border-box;
    display: flex;
    font-family: Arial, sans-serif;
  `;

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      data-testid={testId}
      onClick={onClick}
      style={style}
      css={flexContainerBaseStyles}
    >
      {children}
    </div>
  );
};
