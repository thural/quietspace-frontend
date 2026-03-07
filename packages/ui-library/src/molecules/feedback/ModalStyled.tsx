
import { GenericWrapperWithRef } from '../types';
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { getSpacing, getColor, getRadius, getBorderWidth } from '../../utils';
import type { ThemeTokens } from '@quiet-space/core-theming';

const modalContainerStyles = (theme?: ThemeTokens) => css`
  gap: ${getSpacing(theme, 'md')};
  top: 50%;
  left: 50%;
  color: ${getColor(theme, 'text.primary')};
  width: 640px; // Fixed modal width
  max-width: 90vw;
  max-height: 100vh;
  border: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  margin: auto;
  display: flex;
  padding: ${getSpacing(theme, 'lg')};
  z-index: ${theme?.zIndex?.modal || 1000};
  position: fixed;
  flex-direction: column;
  transform: translate(-50%, -50%);
  border-radius: ${getRadius(theme, 'md')};
  background: ${getColor(theme, 'background.primary')};
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  
  @media (max-width: 720px) {
    gap: ${getSpacing(theme, 'md')};
    width: 95vw;
    padding: ${getSpacing(theme, 'md')};
  }
`;

const modalOverlayStyles = (theme?: ThemeTokens) => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: ${getColor(theme, 'text.primary')}20; // 20% opacity
  z-index: ${theme?.zIndex?.overlay || 999};
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface IModalStyledProps extends GenericWrapperWithRef {
  children?: ReactNode;
}

class ModalStyled extends PureComponent<IModalStyledProps> {
  public override render(): ReactNode {
    const { children, forwardedRef } = this.props;
    return (
      <div className={modalOverlayStyles(undefined)}>
        <div className={modalContainerStyles(undefined)} ref={forwardedRef}>
          {children}
        </div>
      </div>
    );
  }
}

export default ModalStyled;
// Export all types for easy importing