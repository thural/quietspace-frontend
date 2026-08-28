import {AuthResponse} from '@/api/schemas/auth';

export interface AuthResult<T = unknown> {
    success: boolean;
    data?: T;
    error?: Error;
}

/**
 * Normalizes an unknown error into an Error instance.
 */
export const normalizeError = (error: unknown): Error => {
    return error instanceof Error ? error : new Error(String(error));
};

/**
 * Validates that a refresh token exists and returns it.
 * Throws if the token is empty, null, or undefined.
 */
export const validateRefreshToken = (token: string | null | undefined): string => {
    if (!token) {
        throw new Error('No refresh token available');
    }
    return token;
};

/**
 * Creates a successful auth result.
 */
export const createSuccessResult = <T = unknown>(data?: T): AuthResult<T> => ({
    success: true,
    data,
});

/**
 * Creates a failed auth result.
 */
export const createErrorResult = (error: Error): AuthResult => ({
    success: false,
    error,
});

/**
 * Extracts the refresh token from an AuthResponse.
 */
export const extractRefreshToken = (response: AuthResponse): string => {
    return response.refreshToken;
};
