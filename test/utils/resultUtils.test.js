import {jest} from '@jest/globals';
import {toResult} from '@/utils/resultUtils';

describe('resultUtils', () => {
    describe('toResult', () => {
        it('should return success result with data when async function succeeds', async () => {
            const fn = jest.fn().mockResolvedValue('test-data');
            const result = await toResult(fn);
            expect(result).toEqual({ success: true, data: 'test-data' });
            expect(fn).toHaveBeenCalled();
        });

        it('should return error result when async function throws an Error', async () => {
            const error = new Error('test error');
            const fn = jest.fn().mockRejectedValue(error);
            const result = await toResult(fn);
            expect(result.success).toBe(false);
            expect(result.error).toBe(error);
        });

        it('should return success with undefined when async function returns undefined', async () => {
            const fn = jest.fn().mockResolvedValue(undefined);
            const result = await toResult(fn);
            expect(result).toEqual({ success: true, data: undefined });
        });

        it('should handle non-Error thrown values', async () => {
            const fn = jest.fn().mockRejectedValue('string error');
            const result = await toResult(fn);
            expect(result.success).toBe(false);
            expect(result.error).toBeInstanceOf(Error);
            expect(result.error.message).toBe('string error');
        });
    });
});
