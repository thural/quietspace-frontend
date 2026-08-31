import { jest } from '@jest/globals';
import { LoadingFallback } from '@/LoadingFallback.js';

describe('LoadingFallback', () => {
    it('returns an object with mount and destroy methods', () => {
        const fallback = LoadingFallback();
        expect(typeof fallback.mount).toBe('function');
        expect(typeof fallback.destroy).toBe('function');
    });

    it('mount returns a DOM element', () => {
        const container = document.createElement('div');
        document.body.appendChild(container);

        const fallback = LoadingFallback();
        const result = fallback.mount(container);

        expect(result).toBeInstanceOf(HTMLElement);
    });

    it('destroy cleans up the instance', () => {
        const container = document.createElement('div');
        document.body.appendChild(container);

        const fallback = LoadingFallback();
        fallback.mount(container);
        fallback.destroy();

        expect(container.innerHTML).toBe('');
    });
});
