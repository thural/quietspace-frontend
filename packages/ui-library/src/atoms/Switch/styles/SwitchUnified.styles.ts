/**
 * Unified Switch Component Styles
 * 
 * Consolidated styling functions combining features from both
 * Switch and SwitchStyled implementations with theme integration.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates container styles for the unified Switch component
 * 
 * @param theme - Theme tokens object
 * @param size - Switch size ('sm', 'md', 'lg')
 * @param disabled - Whether the switch is disabled
 * @param focused - Whether the switch is focused
 * @returns CSS class name for container styling
 */
export const createSwitchContainerStyles = (
  theme?: ThemeTokens,
  size: 'sm' | 'md' | 'lg' = 'md',
  disabled?: boolean,
  focused?: boolean
): string => {
  const switchSize = {
    sm: {
      width: theme?.spacing?.xl || '2rem',
      height: theme?.spacing?.md || '1rem'
    },
    md: {
      width: theme?.spacing?.['3xl'] || '3rem',
      height: theme?.spacing?.lg || '1.5rem'
    },
    lg: {
      width: theme?.spacing?.['4xl'] || '4rem',
      height: theme?.spacing?.xl || '2rem'
    }
  };

  const currentSize = switchSize[size] || switchSize.md;
  const opacity = disabled ? 0.6 : 1;
  const cursor = disabled ? 'not-allowed' : 'pointer';
  const focusRing = focused ? `0 0 0 2px #007bff` : 'none';

  return css`
    display: inline-flex;
    align-items: center;
    gap: ${theme?.spacing?.sm || '0.5rem'};
    opacity: ${opacity};
    cursor: ${cursor};
    transition: all 0.2s ease-in-out;
    box-shadow: ${focusRing};
    
    &:hover {
      opacity: ${disabled ? opacity : 0.8};
    }
    
    .switch-input {
      position: relative;
      display: inline-block;
      width: ${currentSize.width};
      height: ${currentSize.height};
      cursor: ${cursor};
      
      input {
        opacity: 0;
        width: 0;
        height: 0;
        position: absolute;
      }
      
      .switch-slider {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: ${disabled ? '#8ab4f8' : '#ddd'};
        border-radius: ${currentSize.height};
        transition: all 0.3s ease-in-out;
        cursor: ${cursor};
        
        &:before {
          position: absolute;
          content: "";
          height: calc(${currentSize.height} - 8px);
          width: calc(${currentSize.height} - 8px);
          left: 4px;
          bottom: 4px;
          background-color: white;
          border-radius: 50%;
          transition: all 0.3s ease-in-out;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      }
      
      input:checked + .switch-slider {
        background-color: ${disabled ? '#8ab4f8' : '#007bff'};
        
        &:before {
          transform: translateX(calc(${currentSize.width} - ${currentSize.height}));
        }
      }
      
      input:focus + .switch-slider {
        box-shadow: 0 0 0 3px #cce5ff';
      }
      
      input:disabled + .switch-slider {
        cursor: not-allowed;
        opacity: 0.6;
      }
    }
    
    .switch-label {
      font-size: 0.875rem;
      font-weight: 400;
      color: ${disabled ? '#999' : '#333'};
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      user-select: none;
      
      .required-indicator {
        color: '#dc3545';
        margin-left: 2px;
      }
    }
  `;
};

/**
 * Creates size-specific styles for the switch slider
 * 
 * @param theme - Theme tokens object
 * @param size - Switch size
 * @returns CSS styles object
 */
export const createSwitchSliderStyles = (
  theme?: ThemeTokens,
  size: 'sm' | 'md' | 'lg' = 'md'
): React.CSSProperties => {
  const switchSize = {
    sm: {
      width: theme?.spacing?.xl || '2rem',
      height: theme?.spacing?.md || '1rem'
    },
    md: {
      width: theme?.spacing?.['3xl'] || '3rem',
      height: theme?.spacing?.lg || '1.5rem'
    },
    lg: {
      width: theme?.spacing?.['4xl'] || '4rem',
      height: theme?.spacing?.xl || '2rem'
    }
  };

  const currentSize = switchSize[size] || switchSize.md;

  return {
    width: currentSize.width,
    height: currentSize.height,
  };
};

/**
 * Creates label styles for the switch
 * 
 * @param theme - Theme tokens object
 * @param disabled - Whether the switch is disabled
 * @returns CSS class name for label styling
 */
export const createSwitchLabelStyles = (
  theme?: ThemeTokens,
  disabled?: boolean
): string => {
  return css`
    font-size: 0.875rem;
    font-weight: 400;
    color: ${disabled ? '#999' : '#333'};
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    user-select: none;
    transition: color 0.2s ease-in-out;
    
    &:hover {
      color: ${disabled ? '#999' : '#222'};
    }
  `;
};
