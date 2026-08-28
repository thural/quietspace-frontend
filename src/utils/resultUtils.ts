import {normalizeError} from './jwtAuthUtils';

export interface Result<T = unknown> {
    success: boolean;
    data?: T;
    error?: Error;
}

export const toResult = async <T>(fn: () => Promise<T>): Promise<Result<T>> => {
    try {
        return {success: true, data: await fn()};
    } catch (error) {
        return {success: false, error: normalizeError(error)};
    }
};
