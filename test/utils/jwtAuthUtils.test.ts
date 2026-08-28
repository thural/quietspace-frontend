import {describe, expect, it} from '@jest/globals';
import type {AuthResponse} from '@/api/schemas/auth.ts';
import {
    normalizeError,
    validateRefreshToken,
    createSuccessResult,
    createErrorResult,
    extractRefreshToken
} from '@/utils/jwtAuthUtils.ts';

describe('jwtAuthUtils', () => {
    describe('normalizeError', () => {
        it('should return the same Error instance if already an Error', () => {
            const error = new Error('test error');
            expect(normalizeError(error)).toBe(error);
        });

        it('should wrap a string in an Error', () => {
            const result = normalizeError('string error');
            expect(result).toBeInstanceOf(Error);
            expect(result.message).toBe('string error');
        });

        it('should wrap a number in an Error', () => {
            const result = normalizeError(42);
            expect(result).toBeInstanceOf(Error);
            expect(result.message).toBe('42');
        });

        it('should wrap null in an Error', () => {
            const result = normalizeError(null);
            expect(result).toBeInstanceOf(Error);
            expect(result.message).toBe('null');
        });

        it('should wrap undefined in an Error', () => {
            const result = normalizeError(undefined);
            expect(result).toBeInstanceOf(Error);
        });
    });

    describe('validateRefreshToken', () => {
        it('should return the token if valid', () => {
            expect(validateRefreshToken('valid-token')).toBe('valid-token');
        });

        it('should throw for empty string', () => {
            expect(() => validateRefreshToken('')).toThrow('No refresh token available');
        });

        it('should throw for null', () => {
            expect(() => validateRefreshToken(null)).toThrow('No refresh token available');
        });

        it('should throw for undefined', () => {
            expect(() => validateRefreshToken(undefined)).toThrow('No refresh token available');
        });
    });

    describe('createSuccessResult', () => {
        it('should create a success result with data', () => {
            const result = createSuccessResult('test-data');
            expect(result).toEqual({success: true, data: 'test-data'});
        });

        it('should create a success result without data', () => {
            const result = createSuccessResult();
            expect(result).toEqual({success: true, data: undefined});
        });
    });

    describe('createErrorResult', () => {
        it('should create an error result', () => {
            const error = new Error('test error');
            const result = createErrorResult(error);
            expect(result).toEqual({success: false, error});
        });
    });

    describe('extractRefreshToken', () => {
        it('should extract refreshToken from AuthResponse', () => {
            const response: AuthResponse = {
                id: '1',
                userId: '1',
                message: 'success',
                accessToken: 'access-token',
                refreshToken: 'refresh-token'
            };
            expect(extractRefreshToken(response)).toBe('refresh-token');
        });
    });
});
