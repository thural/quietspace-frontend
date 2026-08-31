import { jest } from '@jest/globals';

describe('App entry', () => {
    it('imports without throwing', async () => {
        jest.unstable_mockModule('@/api/client.js', () => ({
            __esModule: true,
            default: {
                interceptors: {
                    request: { use: jest.fn() },
                    response: { use: jest.fn() },
                },
            },
        }));

        const mod = await import('@/App.js');
        expect(mod.App).toBeDefined();
    });
});
