/**
 * Size Utilities
 * 
 * Centralized size and spacing utilities to eliminate DRY violations
 * across all enterprise components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - DRY Principle Implementation
 */

import type { ComponentSize } from '../../utils/types';

/**
 * Size Utilities Class
 * 
 * Provides centralized size mappings and spacing calculations
 * for consistent styling across all components.
 */
export class SizeUtils {
  
  /**
   * Size to pixel/rem mapping
   */
  private static readonly sizeMap: Record<ComponentSize, string> = {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem'
  };

  /**
   * Spacing size mapping (padding/margins)
   */
  private static readonly spacingMap: Record<ComponentSize, string> = {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem'
  };

  /**
   * Font size mapping for typography
   */
  private static readonly fontSizeMap: Record<ComponentSize, string> = {
    xs: '0.625rem',
    sm: '0.75rem',
    md: '0.875rem',
    lg: '1rem',
    xl: '1.125rem'
  };

  /**
   * Border radius mapping
   */
  private static readonly radiusMap: Record<ComponentSize, string> = {
    xs: '0.125rem',
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem'
  };

  /**
   * Icon size mapping
   */
  private static readonly iconSizeMap: Record<ComponentSize, string> = {
    xs: '12px',
    sm: '16px',
    md: '20px',
    lg: '24px',
    xl: '32px'
  };

  /**
   * Get size value with fallback to medium
   * @param {ComponentSize} size - Size input
   * @returns {string} Size value in rem
   */
  public static getSize(size?: ComponentSize): string {
    return this.sizeMap[size || 'md'] || this.sizeMap.md;
  }

  /**
   * Get spacing value with fallback to medium
   * @param {ComponentSize} size - Size input
   * @returns {string} Spacing value in rem
   */
  public static getSpacing(size?: ComponentSize): string {
    return this.spacingMap[size || 'md'] || this.spacingMap.md;
  }

  /**
   * Get font size value with fallback to medium
   * @param {ComponentSize} size - Size input
   * @returns {string} Font size value in rem
   */
  public static getFontSize(size?: ComponentSize): string {
    return this.fontSizeMap[size || 'md'] || this.fontSizeMap.md;
  }

  /**
   * Get border radius value with fallback to medium
   * @param {ComponentSize} size - Size input
   * @returns {string} Border radius value in rem
   */
  public static getRadius(size?: ComponentSize): string {
    return this.radiusMap[size || 'md'] || this.radiusMap.md;
  }

  /**
   * Get icon size value with fallback to medium
   * @param {ComponentSize} size - Size input
   * @returns {string} Icon size value in pixels
   */
  public static getIconSize(size?: ComponentSize): string {
    return this.iconSizeMap[size || 'md'] || this.iconSizeMap.md;
  }

  /**
   * Get component height based on size
   * @param {ComponentSize} size - Size input
   * @returns {string} Height value in rem
   */
  public static getHeight(size?: ComponentSize): string {
    const heightMap: Record<ComponentSize, string> = {
      xs: '1.5rem',
      sm: '2rem',
      md: '2.5rem',
      lg: '3rem',
      xl: '3.5rem'
    };
    return heightMap[size || 'md'] || heightMap.md;
  }

  /**
   * Get component width based on size
   * @param {ComponentSize} size - Size input
   * @returns {string} Width value in rem
   */
  public static getWidth(size?: ComponentSize): string {
    const widthMap: Record<ComponentSize, string> = {
      xs: '2rem',
      sm: '3rem',
      md: '4rem',
      lg: '5rem',
      xl: '6rem'
    };
    return widthMap[size || 'md'] || widthMap.md;
  }

  /**
   * Get line height based on size
   * @param {ComponentSize} size - Size input
   * @returns {string} Line height value
   */
  public static getLineHeight(size?: ComponentSize): string {
    const lineHeightMap: Record<ComponentSize, string> = {
      xs: '1.2',
      sm: '1.3',
      md: '1.4',
      lg: '1.5',
      xl: '1.6'
    };
    return lineHeightMap[size || 'md'] || lineHeightMap.md;
  }

  /**
   * Get responsive size array for media queries
   * @param {ComponentSize} baseSize - Base size
   * @returns {Record<string, string>} Responsive size mapping
   */
  public static getResponsiveSizes(baseSize?: ComponentSize): Record<string, string> {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as ComponentSize[];
    const responsive: Record<string, string> = {};
    
    sizes.forEach((size, index) => {
      const breakpoint = ['320px', '576px', '768px', '992px', '1200px'][index];
      responsive[`@media (min-width: ${breakpoint})`] = this.getSize(size);
    });
    
    return responsive;
  }

  /**
   * Validate size input
   * @param {ComponentSize} size - Size to validate
   * @returns {boolean} Whether size is valid
   */
  public static isValidSize(size: ComponentSize): boolean {
    return Object.keys(this.sizeMap).includes(size);
  }

  /**
   * Get all available sizes
   * @returns {ComponentSize[]} Array of available sizes
   */
  public static getAvailableSizes(): ComponentSize[] {
    return Object.keys(this.sizeMap) as ComponentSize[];
  }

  /**
   * Calculate proportional size based on multiplier
   * @param {ComponentSize} baseSize - Base size
   * @param {number} multiplier - Size multiplier
   * @returns {string} Calculated size
   */
  public static getProportionalSize(baseSize?: ComponentSize, multiplier: number = 1): string {
    const baseValue = this.getSize(baseSize);
    const numericValue = parseFloat(baseValue);
    const unit = baseValue.replace(/[0-9.]/g, '');
    return `${numericValue * multiplier}${unit}`;
  }
}

export default SizeUtils;
