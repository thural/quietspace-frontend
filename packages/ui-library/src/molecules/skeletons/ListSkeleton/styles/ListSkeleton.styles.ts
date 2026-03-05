/**
 * List Skeleton Styles
 * 
 * Enterprise-grade styling for the ListSkeleton molecule with
 * theme integration and variant support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ListSkeletonVariant } from '../interfaces';

/**
 * Create list skeleton styles
 */
export const createListSkeletonStyles = (
  theme: ThemeTokens,
  variant: ListSkeletonVariant = 'default'
) => ({
  container: css`
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing?.sm || '8px'};
    padding: ${theme.spacing?.md || '16px'};
  `,
  
  header: css`
    display: flex;
    align-items: center;
    gap: ${theme.spacing?.md || '16px'};
    padding: ${theme.spacing?.md || '16px'};
    border-bottom: 2px solid ${theme.colors?.border?.light || '#e2e8f0'};
    margin-bottom: ${theme.spacing?.md || '16px'};
  `,
  
  item: css`
    display: flex;
    align-items: flex-start;
    gap: ${theme.spacing?.md || '16px'};
    padding: ${theme.spacing?.md || '16px'};
    border-radius: ${theme.radius?.md || '8px'};
    background: ${theme.colors?.background?.secondary || '#f8fafc'};
    transition: all 0.2s ease-in-out;
  `,
  
  image: css`
    flex-shrink: 0;
    width: 60px;
    height: 60px;
    border-radius: ${theme.radius?.md || '8px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,
  
  imageSmall: css`
    width: 40px;
    height: 40px;
  `,
  
  imageLarge: css`
    width: 80px;
    height: 80px;
  `,
  
  content: css`
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing?.xs || '4px'};
    min-width: 0;
  `,
  
  line: css`
    height: 16px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,
  
  lineShort: css`
    width: 60%;
  `,
  
  lineMedium: css`
    width: 80%;
  `,
  
  lineLong: css`
    width: 100%;
  `,
  
  title: css`
    height: 20px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
    width: 70%;
  `,
  
  subtitle: css`
    height: 16px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
    width: 50%;
  `,
  
  actions: css`
    display: flex;
    gap: ${theme.spacing?.xs || '4px'};
    margin-top: ${theme.spacing?.sm || '8px'};
  `,
  
  actionButton: css`
    width: 80px;
    height: 32px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,
  
  footer: css`
    display: flex;
    justify-content: center;
    padding: ${theme.spacing?.lg || '24px'};
    border-top: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
    margin-top: ${theme.spacing?.md || '16px'};
  `,
  
  pagination: css`
    display: flex;
    gap: ${theme.spacing?.xs || '4px'};
  `,
  
  paginationItem: css`
    width: 32px;
    height: 32px;
    border-radius: ${theme.radius?.sm || '4px'};
    background: ${theme.colors?.border?.light || '#e2e8f0'};
  `,
  
  variants: {
    default: css`
      .list-skeleton-item {
        border: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
      }
      
      .list-skeleton-line {
        height: 16px;
      }
    `,
    
    card: css`
      .list-skeleton-container {
        gap: ${theme.spacing?.md || '16px'};
      }
      
      .list-skeleton-item {
        flex-direction: column;
        align-items: stretch;
        padding: ${theme.spacing?.lg || '24px'};
        border: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      }
      
      .list-skeleton-image {
        width: 100%;
        height: 120px;
        margin-bottom: ${theme.spacing?.md || '16px'};
      }
      
      .list-skeleton-title {
        height: 24px;
        width: 80%;
        margin-bottom: ${theme.spacing?.sm || '8px'};
      }
      
      .list-skeleton-content {
        gap: ${theme.spacing?.sm || '8px'};
      }
    `,
    
    table: css`
      .list-skeleton-container {
        gap: 0;
        padding: 0;
      }
      
      .list-skeleton-header {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: ${theme.spacing?.md || '16px'};
        padding: ${theme.spacing?.md || '16px'};
        background: ${theme.colors?.background?.tertiary || '#f1f5f9'};
        border-radius: ${theme.radius?.md || '8px'} ${theme.radius?.md || '8px'} 0 0;
      }
      
      .list-skeleton-item {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: ${theme.spacing?.md || '16px'};
        padding: ${theme.spacing?.md || '16px'};
        border-radius: 0;
        border-left: none;
        border-right: none;
        border-top: none;
        align-items: center;
      }
      
      .list-skeleton-item:last-child {
        border-radius: 0 0 ${theme.radius?.md || '8px'} ${theme.radius?.md || '8px'};
        border-bottom: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
      }
      
      .list-skeleton-image {
        display: none;
      }
    `,
    
    feed: css`
      .list-skeleton-container {
        gap: ${theme.spacing?.lg || '24px'};
      }
      
      .list-skeleton-item {
        flex-direction: column;
        align-items: stretch;
        padding: ${theme.spacing?.lg || '24px'};
        border: none;
        border-bottom: 1px solid ${theme.colors?.border?.light || '#e2e8f0'};
        border-radius: 0;
      }
      
      .list-skeleton-item:last-child {
        border-bottom: none;
      }
      
      .list-skeleton-image {
        width: 80px;
        height: 80px;
        margin-bottom: ${theme.spacing?.md || '16px'};
      }
      
      .list-skeleton-title {
        height: 22px;
        width: 75%;
        margin-bottom: ${theme.spacing?.sm || '8px'};
      }
      
      .list-skeleton-content {
        gap: ${theme.spacing?.sm || '8px'};
      }
      
      .list-skeleton-actions {
        margin-top: ${theme.spacing?.md || '16px'};
      }
    `
  }
});

/**
 * Get skeleton animation styles
 */
export const getListSkeletonAnimationStyles = () => css`
  @keyframes list-skeleton-pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
    100% {
      opacity: 1;
    }
  }
  
  animation: list-skeleton-pulse 1.5s ease-in-out infinite;
`;
