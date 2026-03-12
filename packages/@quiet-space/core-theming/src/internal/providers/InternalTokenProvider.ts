/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Internal Token Provider Implementation
 *
 * Internal implementation of token operations.
 * Wraps shared services but provides internal abstraction.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/../public/tokens';
import type { ValidationResult } from '../public/../public/validation/ThemeValidators';
import type { IInternalTokenProvider, IInternalEnhancementProvider, IInternalErrorProvider } from '../public/interfaces/IInternalTokenProvider';
import type { IEnhancementService } from '../public/../public/shared/services/EnhancementService';
import { ITokenService, tokenService } from '../public/../public/shared/services/TokenService';
import { ThemeErrorFactory } from '../public/../public/errors/ThemeErrorFactory';

/**
 * Internal Token Provider
 * 
 * Wraps shared TokenService for internal use.
 * Maintains single responsibility while reducing cross-layer dependencies.
 */
export class InternalTokenProvider implements IInternalTokenProvider {
    private readonly tokenService: ITokenService;

    constructor(_tokenService?: ITokenService) {
        this.tokenService = _tokenService || tokenService;
    }

    /**
     * Get default theme tokens
     */
    public getDefaultTokens(): ThemeTokens {
        return this.tokenService.getDefaultTokens();
    }

    /**
     * Validate theme tokens
     */
    public validateTokens(tokens: Partial<ThemeTokens>): ValidationResult {
        return this.tokenService.validateTokens(tokens);
    }

    /**
     * Merge theme tokens
     */
    public mergeTokens(base: ThemeTokens, override: Partial<ThemeTokens>): ThemeTokens {
        return this.tokenService.mergeTokens(base, override);
    }

    /**
     * Clone theme tokens
     */
    public cloneTokens(tokens: ThemeTokens): ThemeTokens {
        return this.tokenService.cloneTokens(tokens);
    }
}

/**
 * Internal Enhancement Provider
 * 
 * Wraps shared EnhancementService for internal use.
 * Maintains single responsibility while reducing cross-layer dependencies.
 */
export class InternalEnhancementProvider implements IInternalEnhancementProvider {
    private readonly enhancementService: IEnhancementService;

    constructor(enhancementService: IEnhancementService) {
        this.enhancementService = enhancementService;
    }

    /**
     * Enhance theme with additional features
     */
    public enhance(theme: any): any {
        return this.enhancementService.enhance(theme);
    }

    /**
     * Add utilities to theme
     */
    public addUtilities(theme: any): any {
        return this.enhancementService.addUtilities(theme);
    }

    /**
     * Add computed values to theme
     */
    public addComputedValues(theme: any): any {
        return this.enhancementService.addComputedValues(theme);
    }
}

/**
 * Internal Error Provider
 * 
 * Wraps ThemeErrorFactory for internal use.
 * Maintains single responsibility while reducing cross-layer dependencies.
 */
export class InternalErrorProvider implements IInternalErrorProvider {
    private readonly errorFactory: typeof ThemeErrorFactory;

    constructor(errorFactory?: typeof ThemeErrorFactory) {
        this.errorFactory = errorFactory || ThemeErrorFactory;
    }

    /**
     * Create validation error
     */
    public createValidationError(context: string, message: string, errors: any[]): never {
        throw this.errorFactory.createValidationError(context, message, errors);
    }

    /**
     * Create composition error
     */
    public createCompositionError(message: string, context: string, details?: any): never {
        throw this.errorFactory.createThemeCompositionError(message, context, details);
    }

    /**
     * Create generic error
     */
    public createError(message: string, context: string, details?: any): never {
        throw this.errorFactory.createThemeError(message, context, details);
    }
}

/**
 * Factory for creating internal providers
 */
export class InternalProviderFactory {
    /**
     * Create internal token provider
     */
    public static createTokenProvider(tokenService?: ITokenService): IInternalTokenProvider {
        return new InternalTokenProvider(tokenService);
    }

    /**
     * Create internal enhancement provider
     */
    public static createEnhancementProvider(enhancementService: IEnhancementService): IInternalEnhancementProvider {
        return new InternalEnhancementProvider(enhancementService);
    }

    /**
     * Create internal error provider
     */
    public static createErrorProvider(errorFactory?: typeof ThemeErrorFactory): IInternalErrorProvider {
        return new InternalErrorProvider(errorFactory);
    }
}
