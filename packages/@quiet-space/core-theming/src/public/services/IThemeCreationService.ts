/**
 * Theme Creation Service Interface
 *
 * Interface for theme creation and variant management.
 * Handles theme composition, enhancement, and variant operations.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import type { EnhancedTheme } from '../public/internal/types';

/**
 * Theme Creation Service Interface
 * 
 * Manages theme creation, variant generation, and theme enhancement.
 */
export interface IThemeCreationService {
    /**
     * Create a theme with variant and optional overrides
     */
    createTheme(variant: string, overrides?: Partial<ThemeTokens>): EnhancedTheme | null;

    /**
     * Create a theme variant based on existing theme
     */
    createVariant(name: string, base: EnhancedTheme, overrides?: Partial<ThemeTokens>): EnhancedTheme | null;

    /**
     * Get available theme variants
     */
    getAvailableVariants(): string[];
}
