import { jest } from '@jest/globals';

describe('App entry', () => {
    it('imports without throwing', async () => {
        const mod = await import('@/App.js');
        expect(mod.App).toBeDefined();
    });
});
