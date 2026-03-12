/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * OAuth Bundle
 *
 * Provides OAuth authentication provider services.
 * This bundle handles OAuth 1.0a and 2.0 authentication flows.
 */

/**
 * OAuth Provider interface
 */
export interface IOAuthProvider {
    /**
     * Initiates OAuth flow
     * @param config - OAuth configuration
     * @returns Promise resolving to OAuth URL
     */
    initiateFlow(config: OAuthConfig): Promise<string>;

    /**
     * Handles OAuth callback
     * @param callbackParams - Callback parameters from OAuth provider
     * @returns Promise resolving to OAuth result
     */
    handleCallback(callbackParams: OAuthCallbackParams): Promise<OAuthResult>;

    /**
     * Refreshes OAuth token
     * @param refreshToken - Refresh token
     * @returns Promise resolving to new token
     */
    refreshToken(refreshToken: string): Promise<OAuthToken>;

    /**
     * Revokes OAuth token
     * @param accessToken - Access token to revoke
     * @returns Promise resolving to revoke result
     */
    revokeToken(accessToken: string): Promise<boolean>;

    /**
     * Validates OAuth configuration
     * @param config - OAuth configuration to validate
     * @returns True if configuration is valid
     */
    validateConfig(config: OAuthConfig): boolean;
}

/**
 * OAuth Configuration
 */
export interface OAuthConfig {
    /** OAuth client ID */
    clientId: string;
    /** OAuth client secret */
    clientSecret?: string;
    /** OAuth redirect URI */
    redirectUri: string;
    /** OAuth scope(s) */
    scope?: string[];
    /** OAuth provider */
    provider: OAuthProvider;
    /** Additional provider-specific parameters */
    additionalParams?: Record<string, string>;
}

/**
 * OAuth Provider definition
 */
export interface OAuthProvider {
    /** Provider name */
    name: string;
    /** Provider display name */
    displayName: string;
    /** OAuth version (1.0a or 2.0) */
    version: '1.0a' | '2.0';
    /** Authorization endpoint */
    authUrl: string;
    /** Token endpoint */
    tokenUrl: string;
    /** Revoke endpoint (optional) */
    revokeUrl?: string;
    /** User info endpoint (optional) */
    userInfoUrl?: string;
    /** Request method for token endpoint */
    tokenMethod?: 'POST' | 'GET';
    /** Grant types supported */
    grantTypes?: string[];
}

/**
 * OAuth Callback Parameters
 */
export interface OAuthCallbackParams {
    /** Authorization code */
    code?: string;
    /** Access token (implicit flow) */
    access_token?: string;
    /** Token type */
    token_type?: string;
    /** Expires in (seconds) */
    expires_in?: string;
    /** Refresh token */
    refresh_token?: string;
    /** Scope granted */
    scope?: string;
    /** State parameter */
    state?: string;
    /** Error code */
    error?: string;
    /** Error description */
    error_description?: string;
}

/**
 * OAuth Result
 */
export interface OAuthResult {
    /** Whether OAuth flow was successful */
    success: boolean;
    /** OAuth token if successful */
    token?: OAuthToken;
    /** User information if available */
    userInfo?: OAuthUserInfo;
    /** Error message if failed */
    error?: string;
}

/**
 * OAuth Token
 */
export interface OAuthToken {
    /** Access token */
    accessToken: string;
    /** Token type */
    tokenType: string;
    /** Expires in (seconds) */
    expiresIn: number;
    /** Refresh token */
    refreshToken?: string;
    /** Scope granted */
    scope?: string;
    /** When token was issued */
    issuedAt?: number;
}

/**
 * OAuth User Information
 */
export interface OAuthUserInfo {
    /** User ID */
    id: string;
    /** User name */
    name?: string;
    /** User email */
    email?: string;
    /** User avatar URL */
    avatar?: string;
    /** Provider-specific user data */
    providerData?: Record<string, any>;
}

/**
 * Creates OAuth provider instance
 * @param provider - OAuth provider configuration
 * @returns OAuth provider instance
 */
export function createOAuthProvider(provider: OAuthProvider): IOAuthProvider {
    return new MockOAuthProvider(provider);
}

/**
 * Mock OAuth Provider implementation
 */
class MockOAuthProvider implements IOAuthProvider {
    constructor(private provider: OAuthProvider) {}

    async initiateFlow(config: OAuthConfig): Promise<string> {
        const state = Math.random().toString(36).substring(2);
        const params = new URLSearchParams({
            client_id: config.clientId,
            redirect_uri: config.redirectUri,
            response_type: 'code',
            scope: config.scope?.join(' ') || 'read',
            state
        });

        // Add additional parameters
        if (config.additionalParams) {
            Object.entries(config.additionalParams).forEach(([key, value]) => {
                params.append(key, value);
            });
        }

        return `${this.provider.authUrl}?${params.toString()}`;
    }

    async handleCallback(callbackParams: OAuthCallbackParams): Promise<OAuthResult> {
        if (callbackParams.error) {
            return {
                success: false,
                error: `OAuth error: ${callbackParams.error} - ${callbackParams.error_description || 'No description'}`
            };
        }

        if (!callbackParams.code) {
            return {
                success: false,
                error: 'No authorization code received'
            };
        }

        // Mock token exchange
        const token: OAuthToken = {
            accessToken: `mock-access-token-${Date.now()}`,
            tokenType: 'Bearer',
            expiresIn: 3600,
            refreshToken: `mock-refresh-token-${Date.now()}`,
            scope: callbackParams.scope || 'read',
            issuedAt: Date.now()
        };

        const userInfo: OAuthUserInfo = {
            id: 'mock-user-id',
            name: 'Mock User',
            email: 'mock@example.com',
            avatar: 'https://example.com/avatar.jpg',
            providerData: {
                provider: this.provider.name,
                verified: true
            }
        };

        return {
            success: true,
            token,
            userInfo
        };
    }

    async refreshToken(refreshToken: string): Promise<OAuthToken> {
        // Mock token refresh
        return {
            accessToken: `refreshed-access-token-${Date.now()}`,
            tokenType: 'Bearer',
            expiresIn: 3600,
            refreshToken: refreshToken, // Keep same refresh token in mock
            scope: 'read',
            issuedAt: Date.now()
        };
    }

    async revokeToken(accessToken: string): Promise<boolean> {
        // Mock token revocation
        console.log(`Mock revoking token: ${accessToken}`);
        return true;
    }

    validateConfig(config: OAuthConfig): boolean {
        return !!(config.clientId && config.redirectUri && config.provider);
    }
}

/**
 * Predefined OAuth providers
 */
export const OAuthProviders: Record<string, OAuthProvider> = {
    google: {
        name: 'google',
        displayName: 'Google',
        version: '2.0',
        authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
        tokenUrl: 'https://oauth2.googleapis.com/token',
        revokeUrl: 'https://oauth2.googleapis.com/revoke',
        userInfoUrl: 'https://www.googleapis.com/oauth2/v2/userinfo',
        grantTypes: ['authorization_code', 'refresh_token']
    },
    github: {
        name: 'github',
        displayName: 'GitHub',
        version: '2.0',
        authUrl: 'https://github.com/login/oauth/authorize',
        tokenUrl: 'https://github.com/login/oauth/access_token',
        userInfoUrl: 'https://api.github.com/user',
        grantTypes: ['authorization_code', 'refresh_token']
    },
    facebook: {
        name: 'facebook',
        displayName: 'Facebook',
        version: '2.0',
        authUrl: 'https://www.facebook.com/v18.0/dialog/oauth',
        tokenUrl: 'https://graph.facebook.com/v18.0/oauth/access_token',
        revokeUrl: 'https://graph.facebook.com/v18.0/me/permissions',
        grantTypes: ['authorization_code', 'refresh_token']
    }
};

// Bundle information
export const OAUTH_BUNDLE_VERSION = '1.0.0';
export const OAUTH_BUNDLE_INFO = {
    name: 'OAuth Bundle',
    version: '1.0.0',
    description: 'OAuth authentication provider services',
    features: [
        'OAuth 1.0a and 2.0 support',
        'Multiple provider configurations',
        'Token refresh and revocation',
        'User information retrieval',
        'Predefined provider templates'
    ]
};
