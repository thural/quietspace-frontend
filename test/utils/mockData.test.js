import { jest } from '@jest/globals';
import { pollData } from '@/modules/utils/random';

describe('mockData', () => {
    describe('pollData', () => {
        it('is a plain object with the expected poll shape', () => {
            expect(typeof pollData).toBe('object');
            expect(pollData).toHaveProperty('votedOption');
            expect(pollData).toHaveProperty('voteCount');
            expect(pollData).toHaveProperty('isEnded');
            expect(pollData).toHaveProperty('options');
        });

        it('has the correct types for top-level fields', () => {
            expect(typeof pollData.votedOption).toBe('string');
            expect(typeof pollData.voteCount).toBe('number');
            expect(typeof pollData.isEnded).toBe('boolean');
            expect(Array.isArray(pollData.options)).toBe(true);
        });

        it('has options with label and voteShare', () => {
            pollData.options.forEach(option => {
                expect(option).toHaveProperty('label');
                expect(option).toHaveProperty('voteShare');
                expect(typeof option.label).toBe('string');
                expect(typeof option.voteShare).toBe('number');
            });
        });

        it('has vote shares that sum to 100', () => {
            const total = pollData.options.reduce((sum, option) => sum + option.voteShare, 0);
            expect(total).toBe(100);
        });

        it('is a stable reference (same object on every import)', async () => {
            const mod1 = await import('@/modules/utils/random');
            const mod2 = await import('@/modules/utils/random');
            expect(mod1.pollData).toBe(mod2.pollData);
        });
    });
});
