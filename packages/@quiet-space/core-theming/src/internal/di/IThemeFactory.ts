/**
 * @internal
 * Internal use only - not part of public API
 */

//**
 * @internal
 * Internal use only - not part of public API
 */
/
/**
 * Theme Factory Interface
 *
 * Interface for theme factory operations.
 * Provides theme creation with dependency injection support.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/public/tokens';
import type { EnhancedTheme } from '../public/public/internal/types';

/**
 * Theme Factory Interface
 * 
 * Creates theme instances with proper dependency injection.
 */
export interface IThemeFactory {
    /**
     * Create a theme with variant and optional overrides
     */
    createTheme(variant: string, overrides?: Partial<ThemeTokens>): EnhancedTheme;

    /**
     * Create a theme variant based on existing theme
     */
    createVariant(name: string, base: EnhancedTheme, overrides?: Partial<ThemeTokens>): EnhancedTheme;

    /**
     * Get available theme variants
     */
    getAvailableVariants(): string[];
}
