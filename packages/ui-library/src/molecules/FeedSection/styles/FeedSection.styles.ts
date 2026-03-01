/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IFeedSectionStyleConfig, FeedSectionVariant, FeedSectionLayout } from '../interfaces/IFeedSection';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for FeedSection component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IFeedSectionStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createFeedSectionStyles = (theme: ThemeTokens, config: IFeedSectionStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; height: string; iconSize: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, height: '24px', iconSize: '14px' },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, height: '32px', iconSize: '16px' },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, height: '40px', iconSize: '18px' },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, height: '48px', iconSize: '20px' },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, height: '56px', iconSize: '24px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      focus: theme.colors.brand[200],
      selected: theme.colors.brand[100],
      selectedBorder: theme.colors.brand[600],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      focus: theme.colors.semantic.success + '20',
      selected: theme.colors.semantic.success + '10',
      selectedBorder: theme.colors.semantic.success,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  // Layout styles
  const layoutStyles: Record<FeedSectionLayout, string> = {
    grid: css`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: ${theme.spacing.md};
      align-items: start;
    `,
    list: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.md};
    `,
    masonry: css`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      grid-auto-rows: max-content;
      gap: ${theme.spacing.md};
    `,
    carousel: css`
      display: flex;
      overflow-x: auto;
      gap: ${theme.spacing.md};
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      
      &::-webkit-scrollbar {
        height: 8px;
      }
      
      &::-webkit-scrollbar-track {
        background: ${colors.border};
        border-radius: ${theme.radius.sm};
      }
      
      &::-webkit-scrollbar-thumb {
        background: ${colors.icon};
        border-radius: ${theme.radius.sm};
      }
    `,
    timeline: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.lg};
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        left: 20px;
        top: 0;
        bottom: 0;
        width: 2px;
        background: ${colors.border};
      }
    `
  };

  return css`
    .feed-section {
      display: flex;
      flex-direction: column;
      width: 100%;
      position: relative;
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      ${config.layout ? layoutStyles[config.layout] : ''}
      
      .feed-section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-bottom: 1px solid ${colors.border};
        
        .feed-section-title {
          font-size: ${size.fontSize};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
          margin: 0;
        }
        
        .feed-section-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .feed-section-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
      }
      
      .feed-section-content {
        display: flex;
        flex: 1;
        position: relative;
        min-height: 200px;
        
        .feed-section-posts {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
          padding: ${theme.spacing.md};
          
          .feed-section-post {
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md};
            transition: all 0.2s ease;
            cursor: pointer;
            
            &:hover {
              background: ${colors.hover};
              border-color: ${colors.focus};
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            
            &.selected {
              background: ${colors.selected};
              border-color: ${colors.selectedBorder};
            }
            
            .feed-section-post-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              margin-bottom: ${theme.spacing.sm};
              
              .feed-section-post-author {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                
                .feed-section-post-avatar {
                  width: 40px;
                  height: 40px;
                  border-radius: 50%;
                  overflow: hidden;
                  
                  .feed-section-post-avatar-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                  }
                  
                  .feed-section-post-avatar-placeholder {
                    width: 100%;
                    height: 100%;
                    background: ${colors.border};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: ${theme.typography.fontSize.lg};
                    color: ${colors.textSecondary};
                  }
                }
                
                .feed-section-post-author-info {
                  display: flex;
                  flex-direction: column;
                  gap: ${theme.spacing.xs};
                  
                  .feed-section-post-author-name {
                    font-size: ${theme.typography.fontSize.sm};
                    font-weight: ${theme.typography.fontWeight.semibold};
                    color: ${colors.text};
                    margin: 0;
                    display: flex;
                    align-items: center;
                    gap: ${theme.spacing.xs};
                  }
                  
                  .feed-section-post-author-username {
                    font-size: ${theme.typography.fontSize.xs};
                    color: ${colors.textSecondary};
                    margin: 0;
                  }
                  
                  .feed-section-post-verification-badge {
                    width: 14px;
                    height: 14px;
                    background: ${colors.info};
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 8px;
                    color: ${theme.colors.text.inverse};
                  }
                }
              }
              
              .feed-section-post-timestamp {
                font-size: ${theme.typography.fontSize.xs};
                color: ${colors.textSecondary};
                white-space: nowrap;
              }
            }
            
            .feed-section-post-content {
              margin-bottom: ${theme.spacing.sm};
              
              .feed-section-post-text {
                font-size: ${theme.typography.fontSize.base};
                color: ${colors.text};
                line-height: 1.5;
                margin: 0 0 ${theme.spacing.sm} 0;
                word-wrap: break-word;
              }
              
              .feed-section-post-images {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: ${theme.spacing.sm};
                margin-bottom: ${theme.spacing.sm};
                
                .feed-section-post-image {
                  width: 100%;
                  border-radius: ${theme.radius.md};
                  overflow: hidden;
                  cursor: pointer;
                  transition: transform 0.2s ease;
                  
                  &:hover {
                    transform: scale(1.05);
                  }
                  
                  img {
                    width: 100%;
                    height: auto;
                    object-fit: cover;
                  }
                }
              }
              
              .feed-section-post-videos {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: ${theme.spacing.sm};
                margin-bottom: ${theme.spacing.sm};
                
                .feed-section-post-video {
                  width: 100%;
                  border-radius: ${theme.radius.md};
                  overflow: hidden;
                  cursor: pointer;
                  transition: transform 0.2s ease;
                  
                  &:hover {
                    transform: scale(1.05);
                  }
                  
                  video {
                    width: 100%;
                    height: auto;
                    object-fit: cover;
                  }
                }
              }
              
              .feed-section-post-links {
                display: flex;
                flex-direction: column;
                gap: ${theme.spacing.sm};
                margin-bottom: ${theme.spacing.sm};
                
                .feed-section-post-link {
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.sm};
                  padding: ${theme.spacing.sm};
                  background: ${colors.hover};
                  border: 1px solid ${colors.border};
                  border-radius: ${theme.radius.md};
                  text-decoration: none;
                  color: ${colors.text};
                  transition: all 0.2s ease;
                  
                  &:hover {
                    background: ${colors.focus};
                    border-color: ${colors.info};
                  }
                  
                  .feed-section-post-link-thumbnail {
                    width: 60px;
                    height: 60px;
                    border-radius: ${theme.radius.sm};
                    object-fit: cover;
                  }
                  
                  .feed-section-post-link-info {
                    flex: 1;
                    
                    .feed-section-post-link-title {
                      font-size: ${theme.typography.fontSize.sm};
                      font-weight: ${theme.typography.fontWeight.semibold};
                      color: ${colors.text};
                      margin: 0 0 ${theme.spacing.xs} 0;
                    }
                    
                    .feed-section-post-link-description {
                      font-size: ${theme.typography.fontSize.xs};
                      color: ${colors.textSecondary};
                      margin: 0;
                      display: -webkit-box;
                      -webkit-line-clamp: 2;
                      -webkit-box-orient: vertical;
                      overflow: hidden;
                    }
                  }
                }
              }
            }
            
            .feed-section-post-footer {
              display: flex;
              align-items: center;
              justify-content: space-between;
              margin-top: ${theme.spacing.sm};
              
              .feed-section-post-stats {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.md};
                
                .feed-section-post-stat {
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.xs};
                  font-size: ${theme.typography.fontSize.xs};
                  color: ${colors.textSecondary};
                  cursor: pointer;
                  transition: color 0.2s ease;
                  
                  &:hover {
                    color: ${colors.text};
                  }
                  
                  &.liked {
                    color: ${colors.success};
                  }
                  
                  &.bookmarked {
                    color: ${colors.warning};
                  }
                }
              }
              
              .feed-section-post-categories {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                
                .feed-section-post-category {
                  padding: ${theme.spacing.xs} ${theme.spacing.sm};
                  background: ${colors.info};
                  color: ${theme.colors.text.inverse};
                  border-radius: ${theme.radius.sm};
                  font-size: ${theme.typography.fontSize.xs};
                  font-weight: ${theme.typography.fontWeight.semibold};
                  text-transform: uppercase;
                }
              }
              
              .feed-section-post-tags {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                flex-wrap: wrap;
                
                .feed-section-post-tag {
                  padding: ${theme.spacing.xs} ${theme.spacing.sm};
                  background: ${colors.border};
                  color: ${colors.textSecondary};
                  border-radius: ${theme.radius.sm};
                  font-size: ${theme.typography.fontSize.xs};
                }
              }
            }
          }
        }
      }
      
      .feed-section-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-top: 1px solid ${colors.border};
        
        .feed-section-pagination {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          
          .feed-section-pagination-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
            
            &.active {
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.info};
            }
          }
        }
        
        .feed-section-load-more {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.md};
          background: ${colors.info};
          color: ${theme.colors.text.inverse};
          border: none;
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
      }
    }
    
    .feed-section-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .feed-section-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .feed-section-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .feed-section-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .feed-section-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for FeedSection
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .feed-section {
      .feed-section-header {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
        
        .feed-section-title {
          font-size: ${theme.typography.fontSize.base};
        }
      }
      
      .feed-section-content {
        min-height: 150px;
        
        .feed-section-posts {
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm};
          
          .feed-section-post {
            padding: ${theme.spacing.sm};
            
            .feed-section-post-header {
              .feed-section-post-author {
                .feed-section-post-avatar {
                  width: 32px;
                  height: 32px;
                }
              }
            }
            
            .feed-section-post-content {
              .feed-section-post-images {
                grid-template-columns: 1fr;
              }
              
              .feed-section-post-videos {
                grid-template-columns: 1fr;
              }
            }
          }
        }
      }
      
      .feed-section-footer {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .feed-section {
      .feed-section-content {
        .feed-section-posts {
          .feed-section-post {
            .feed-section-post-header {
              flex-direction: column;
              align-items: flex-start;
              gap: ${theme.spacing.xs};
            }
            
            .feed-section-post-footer {
              flex-direction: column;
              align-items: flex-start;
              gap: ${theme.spacing.sm};
            }
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for feed section
 * @returns {string} CSS string for animations
 */
export const createFeedSectionAnimations = (): string => css`
  @keyframes feed-section-fade-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes feed-section-slide-in {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes feed-section-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes feed-section-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes feed-section-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;
