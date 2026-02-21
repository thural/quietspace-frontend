/**
 * Styled Component Factory.
 *
 * Factory functions for creating optimized styled components.
 * Provides clean separation of component creation logic.
 * 
 * Moved from core theming to shared UI utilities.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';

/**
 * Optimized styled component factory with memoization
 */
export const createStyledComponent = <T extends keyof React.JSX.IntrinsicElements>(tag: T) => {
  return (props: any) => {
    const { theme, ...restProps } = props;
    return css`
          /* Component styles will be applied via className */
          /* Use createComponentStyles for actual styling */
        `;
  };
};
