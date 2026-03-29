
import { css } from '@emotion/css';

/**
 * Creates chart container styles using theme tokens
 * @param {number | string} width - Chart width
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming'
 * @param {number | string} height - Chart height
 * @param {boolean} responsive - Whether chart is responsive
 * @param {string} className - Additional CSS class name
 * @returns {string} CSS string for chart container styling
 */
export const createChartContainerStyles = (
    width: number | string,
    height: number | string,
    responsive: boolean = false,
    className: string = ''
): string => css`
    position: relative;
    width: ${typeof width === 'number' ? `${width}px` : width || '100%'};
    height: ${typeof height === 'number' ? `${height}px` : height || '400px'};
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    overflow: hidden;
    
    ${responsive && css`
        width: 100%;
        height: auto;
        aspect-ratio: 16/9;
        
        @media (max-width: 768px) {
            aspect-ratio: 4/3;
        }
        
        @media (max-width: 480px) {
            aspect-ratio: 1/1;
        }
    `}
    
    ${className}
`;

/**
 * Creates chart canvas styles
 * @returns {string} CSS string for chart canvas styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    width: 100%;
    height: 100%;
    display: block;
`;

/**
 * Creates chart loading overlay styles
 * @returns {string} CSS string for loading overlay styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    
    .spinner {
        width: 2rem;
        height: 2rem;
        border: 2px solid #e5e7eb;
        border-top: 2px solid #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

/**
 * Creates chart error styles
 * @returns {string} CSS string for chart error styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #fef2f2;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    
    .error-content {
        text-align: center;
        color: #dc2626;
        
        .error-icon {
            font-size: 2rem;
            margin-bottom: 0.5rem;
        }
        
        .error-title {
            font-size: 1rem;
            font-weight: 600;
            margin-bottom: 0.25rem;
        }
        
        .error-message {
            font-size: 0.875rem;
            color: #7f1d1d;
        }
    }
`;

/**
 * Creates chart tooltip styles
 * @returns {string} CSS string for tooltip styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    position: absolute;
    background-color: rgba(0, 0, 0, 0.8);
    color: #ffffff;
    padding: 0.5rem 0.75rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    pointer-events: none;
    z-index: 20;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    
    .tooltip-title {
        font-weight: 600;
        margin-bottom: 0.25rem;
    }
    
    .tooltip-value {
        font-size: 0.75rem;
        opacity: 0.9;
    }
`;

/**
 * Creates chart legend styles
 * @param {'top' | 'bottom' | 'left' | 'right'} position - Legend position
 * @param {'horizontal' | 'vertical'} orientation - Legend orientation
 * @returns {string} CSS string for legend styling
 */
export const createLegendStyles = (
    position: 'top' | 'bottom' | 'left' | 'right' = 'bottom',
    orientation: 'horizontal' | 'vertical' = 'horizontal'
): string => {
    const positionStyles = {
        top: css`top: 0; left: 0; right: 0;`,
        bottom: css`bottom: 0; left: 0; right: 0;`,
        left: css`left: 0; top: 0; bottom: 0;`,
        right: css`right: 0; top: 0; bottom: 0;`
    };

    const orientationStyles = {
        horizontal: css`
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 1rem;
            padding: 0.75rem;
        `,
        vertical: css`
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            gap: 0.5rem;
            padding: 0.75rem;
        `
    };

    return css`
        position: absolute;
        ${positionStyles[position]}
        background-color: rgba(255, 255, 255, 0.95);
        border: 1px solid #e5e7eb;
        ${orientationStyles[orientation]}
        
        .legend-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
            color: #374151;
            
            .legend-color {
                width: 0.75rem;
                height: 0.75rem;
                border-radius: 0.125rem;
                flex-shrink: 0;
            }
            
            .legend-label {
                font-weight: 500;
            }
        }
    `;
};

/**
 * Creates chart grid styles
 * @returns {string} CSS string for grid styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    stroke: #e5e7eb;
    stroke-width: 1;
    stroke-dasharray: 2, 2;
    opacity: 0.5;
`;

/**
 * Creates chart axis styles
 * @returns {string} CSS string for axis styling
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS): string => css`
    stroke: #6b7280;
    stroke-width: 1;
    
    .axis-label {
        fill: #374151;
        font-size: 0.875rem;
        font-weight: 500;
    }
    
    .axis-tick {
        fill: #6b7280;
        font-size: 0.75rem;
    }
`;

/**
 * Creates chart data point styles
 * @param {string} color - Data point color
 * @param {number} size - Data point size
 * @param {boolean} hovered - Whether point is hovered
 * @returns {string} CSS string for data point styling
 */
export const createDataPointStyles = (
    color: string,
    size: number = 4,
    hovered: boolean = false
): string => css`
    fill: ${color};
    stroke: ${color};
    stroke-width: 2;
    r: ${hovered ? size + 2 : size}px;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
        r: ${size + 3}px;
        stroke-width: 3;
    }
`;

/**
 * Creates chart line styles
 * @param {string} color - Line color
 * @param {number} strokeWidth - Line stroke width
 * @param {number} strokeOpacity - Line stroke opacity
 * @param {string} dashArray - Line dash array
 * @returns {string} CSS string for line styling
 */
export const createLineStyles = (
    color: string,
    strokeWidth: number = 2,
    strokeOpacity: number = 1,
    dashArray?: string
): string => css`
    stroke: ${color};
    stroke-width: ${strokeWidth}px;
    stroke-opacity: ${strokeOpacity};
    fill: none;
    ${dashArray && css`stroke-dasharray: ${dashArray};`}
    transition: all 0.2s ease;
`;

/**
 * Creates chart area styles
 * @param {string} color - Area color
 * @param {number} fillOpacity - Area fill opacity
 * @returns {string} CSS string for area styling
 */
export const createAreaStyles = (
    color: string,
    fillOpacity: number = 0.3
): string => css`
    fill: ${color};
    fill-opacity: ${fillOpacity};
    stroke: none;
    transition: all 0.2s ease;
`;

/**
 * Creates chart bar styles
 * @param {string} color - Bar color
 * @param {boolean} hovered - Whether bar is hovered
 * @returns {string} CSS string for bar styling
 */
export const createBarStyles = (
    color: string,
    hovered: boolean = false
): string => css`
    fill: ${color};
    stroke: ${color};
    stroke-width: 1;
    cursor: pointer;
    transition: all 0.2s ease;
    opacity: ${hovered ? 0.8 : 1};
    
    &:hover {
        opacity: 0.7;
        filter: brightness(1.1);
    }
`;
