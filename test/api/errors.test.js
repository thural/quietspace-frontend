import { jest } from '@jest/globals';
import { ApiError } from '@/api/errors.js';

describe('ApiError', () => {
    it('is an instance of Error with the correct name', () => {
        const error = new ApiError('Something went wrong', 500);
        expect(error).toBeInstanceOf(Error);
        expect(error.name).toBe('ApiError');
    });

    it('captures the message and status', () => {
        const error = new ApiError('Not found', 404);
        expect(error.message).toBe('Not found');
        expect(error.status).toBe(404);
    });

    it('defaults status to undefined when not provided', () => {
        const error = new ApiError('Bad request');
        expect(error.message).toBe('Bad request');
        expect(error.status).toBeUndefined();
    });
});
