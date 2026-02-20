/**
 * Enterprise Base Styled Components - Working Version
 * 
 * Simple styled components that work with the existing theme system.
 */

import { css } from '@emotion/react';

/**
 * Simple base container component
 */
export const createBaseContainerStyles = () => css`
  box-sizing: border-box;
`;

/**
 * Simple base button component
 */
export const createBaseButtonStyles = () => css`
  box-sizing: border-box;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  
  /* Default styling */
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  border-radius: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    opacity: 0.8;
  }
  
  &:focus {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }
`;

/**
 * Simple base input component
 */
export const createBaseInputStyles = () => css`
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 0.25rem;
  padding: 0.75rem 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: currentColor;
    box-shadow: 0 0 0 2px currentColor20;
  }
`;

/**
 * Simple base text component
 */
export const createBaseTextStyles = () => css`
  box-sizing: border-box;
  
  /* Default body text */
  font-size: 1rem;
  line-height: 1.5;
`;

/**
 * Simple base flex container component
 */
export const createBaseFlexStyles = () => css`
  box-sizing: border-box;
  display: flex;
`;

/**
 * Simple base center container component
 */
export const createBaseCenterStyles = () => css`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Simple base skeleton component for loading states
 */
export const createBaseSkeletonStyles = () => css`
  box-sizing: border-box;
  background-color: #f0f0f0;
  border-radius: 0.25rem;
  
  /* Animation for skeleton loading */
  @keyframes skeleton-loading {
    0% { background-color: #f0f0f0; }
    50% { background-color: #e0e0e0; }
    100% { background-color: #f0f0f0; }
  }
  
  animation: skeleton-loading 1.5s ease-in-out infinite;
`;

/**
 * Simple base loading overlay component
 */
export const createBaseLoadingOverlayStyles = () => css`
  box-sizing: border-box;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

/**
 * Simple base spinner component
 */
export const createBaseSpinnerStyles = () => css`
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  border: 2px solid #ccc;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  animation: spin 1s linear infinite;
`;
