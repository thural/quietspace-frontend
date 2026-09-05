import { jest } from '@jest/globals';

describe('main entry', () => {
    it('imports without throwing', async () => {
        const mod = await import('@/main.js');
        expect(mod).toBeDefined();
    });
});
