/**
 * Core Authentication Basic Module
 *
 * Provides essential authentication interfaces and factory functions.
 * This is the minimal authentication module that should be imported initially.
 */

// Essential types (minimal set)
export interface AuthCredentials {
    username?: string;
    email?: string;
    password?: string;
    token?: string;
    [key: string]: unknown;
}

export interface AuthUser {
    id: string;
    username: string;
    email?: string;
    roles: string[];
    permissions: string[];
    metadata?: Record<string, unknown>;
}

export interface AuthToken {
    accessToken: string;
    refreshToken?: string;
    tokenType: string;
    expiresIn: number;
    scope?: string[];
}

export interface AuthSession {
    id: string;
    userId: string;
    tokenId: string;
    createdAt: Date;
    expiresAt: Date;
    isActive: boolean;
    metadata?: Record<string, unknown>;
}

export interface AuthEvent {
    type: string;
    timestamp: Date;
    userId?: string;
    sessionId?: string;
    data?: Record<string, unknown>;
}

export interface AuthResult<T = unknown> {
    success: boolean;
    data?: T;
    error?: {
        type: string;
        message: string;
        code?: string;
        details?: Record<string, unknown>;
    };
}

// Essential enums
export enum AuthProviderType {
    JWT = 'jwt',
    OAUTH = 'oauth',
    SAML = 'saml',
    LDAP = 'ldap',
    SESSION = 'session'
}

export enum AuthEventType {
    LOGIN = 'login',
    LOGOUT = 'logout',
    TOKEN_REFRESH = 'token_refresh',
    SESSION_EXPIRED = 'session_expired',
    AUTH_ERROR = 'auth_error'
}

export enum AuthErrorType {
    VALIDATION_ERROR = 'validation_error',
    AUTHENTICATION_FAILED = 'authentication_failed',
    TOKEN_EXPIRED = 'token_expired',
    SESSION_EXPIRED = 'session_expired',
    NETWORK_ERROR = 'network_error',
    SERVER_ERROR = 'server_error'
}

export enum AuthStatus {
    AUTHENTICATED = 'authenticated',
    UNAUTHENTICATED = 'unauthenticated',
    PENDING = 'pending',
    ERROR = 'error'
}

export enum AuthLogLevel {
    DEBUG = 'debug',
    INFO = 'info',
    WARN = 'warn',
    ERROR = 'error'
}

// Essential constants
export const DEFAULT_AUTH_CONFIG = {
    tokenRefreshThreshold: 300, // 5 minutes
    sessionTimeout: 3600, // 1 hour
    maxRetries: 3,
    retryDelay: 1000,
    enableLogging: true,
    logLevel: AuthLogLevel.INFO
} as const;

export const AUTH_CONSTANTS = {
    TOKEN_PREFIX: 'Bearer ',
    SESSION_KEY: 'auth_session',
    TOKEN_KEY: 'auth_token',
    REFRESH_TOKEN_KEY: 'refresh_token',
    USER_KEY: 'auth_user'
} as const;

// Essential utility functions
export function validateAuthConfig(config: unknown): boolean {
    return config !== null && typeof config === 'object';
}

export function sanitizeAuthData(data: unknown): unknown {
    if (!data || typeof data !== 'object') return {};
    const sanitized = { ...data as Record<string, unknown> };
    delete sanitized.password;
    delete sanitized.token;
    delete sanitized.secret;
    return sanitized;
}

export function extractAuthError(error: unknown): string {
    if (error instanceof Error) return error.message;
    if (typeof error === 'string') return error;
    return 'Unknown authentication error';
}

export function formatAuthResult<T>(success: boolean, data?: T, error?: string): AuthResult<T> {
    return {
        success,
        data,
        error: error ? {
            type: AuthErrorType.SERVER_ERROR,
            message: error
        } : undefined
    };
}

export function isAuthResult(result: unknown): result is AuthResult {
    return result !== null && typeof result === 'object' && 'success' in result;
}

export function isAuthError(error: unknown): boolean {
    return error !== null && typeof error === 'object' && 'type' in error && 'message' in error;
}

export function isAuthToken(token: unknown): token is AuthToken {
    return token !== null && typeof token === 'object' &&
        'accessToken' in token && 'tokenType' in token && 'expiresIn' in token;
}

export function isAuthSession(session: unknown): session is AuthSession {
    return session !== null && typeof session === 'object' &&
        'id' in session && 'userId' in session && 'isActive' in session;
}

export function isTokenExpired(token: AuthToken): boolean {
    return Date.now() >= (token.expiresIn * 1000);
}

export function isSessionExpired(session: AuthSession): boolean {
    return Date.now() >= session.expiresAt.getTime();
}

export function getTokenTimeToExpiry(token: AuthToken): number {
    return Math.max(0, (token.expiresIn * 1000) - Date.now());
}

export function getSessionTimeToExpiry(session: AuthSession): number {
    return Math.max(0, session.expiresAt.getTime() - Date.now());
}

export function formatToken(token: AuthToken): string {
    return `${token.tokenType} ${token.accessToken}`;
}

// Mock functions for testing
export function createMockAuthResult<T>(data?: T, error?: string): AuthResult<T> {
    return formatAuthResult(!!data, data, error);
}

export function createMockAuthSession(overrides: Partial<AuthSession> = {}): AuthSession {
    const now = new Date();
    return {
        id: 'mock-session-id',
        userId: 'mock-user-id',
        tokenId: 'mock-token-id',
        createdAt: now,
        expiresAt: new Date(now.getTime() + 3600000), // 1 hour
        isActive: true,
        ...overrides
    };
}

export function createMockAuthToken(overrides: Partial<AuthToken> = {}): AuthToken {
    return {
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
        tokenType: 'Bearer',
        expiresIn: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
        scope: ['read', 'write'],
        ...overrides
    };
}

export function createMockAuthUser(overrides: Partial<AuthUser> = {}): AuthUser {
    return {
        id: 'mock-user-id',
        username: 'mockuser',
        email: 'mock@example.com',
        roles: ['user'],
        permissions: ['read'],
        ...overrides
    };
}

// Module information
export const AUTH_BASIC_VERSION = '1.0.0';
export const AUTH_BASIC_INFO = {
    name: 'Core Authentication Basic Module',
    version: '1.0.0',
    description: 'Essential authentication interfaces and utilities',
    features: [
        'Core authentication interfaces',
        'Basic validation utilities',
        'Essential type definitions',
        'Configuration management'
    ]
};
