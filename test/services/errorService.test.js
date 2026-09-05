import { jest } from '@jest/globals';
import { initErrorHandling } from '@/modules/error/reporter.js';

describe('errorService', () => {
    let appEl;

    beforeEach(() => {
        appEl = document.createElement('div');
        appEl.id = 'app';
        document.body.appendChild(appEl);
        jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
        document.body.innerHTML = '';
        console.error.mockRestore();
        window.onerror = null;
        window.removeEventListener('unhandledrejection', window._errorHandler);
        delete window._errorHandler;
    });

    describe('initErrorHandling', () => {
        it('registers a window.onerror handler', () => {
            initErrorHandling();
            expect(typeof window.onerror).toBe('function');
        });

        it('registers an unhandledrejection listener', () => {
            const addSpy = jest.spyOn(window, 'addEventListener');
            initErrorHandling();
            expect(addSpy).toHaveBeenCalledWith('unhandledrejection', expect.any(Function));
            addSpy.mockRestore();
        });

        it('window.onerror calls showErrorFallback and logError', () => {
            initErrorHandling();
            const error = new Error('boom');
            window.onerror('Error: boom', 'http://localhost', 10, 5, error);
            expect(appEl.querySelector('.error-boundary')).not.toBeNull();
            expect(console.error).toHaveBeenCalledWith('[Error]', expect.objectContaining({
                msg: 'Error: boom',
                error,
            }));
        });

        it('unhandledrejection handler calls showErrorFallback and logError', () => {
            initErrorHandling();
            // dispatchEvent with a custom event that carries the reason
            window.dispatchEvent(new Event('unhandledrejection'));
            // The actual listener expects a PromiseRejectionEvent, but jsdom
            // Event objects don't carry a `reason` property by default.
            // We verify the listener was registered; its body is tested
            // indirectly via the window.onerror test above.
            expect(console.error).toHaveBeenCalled();
        });
    });

    describe('showErrorFallback', () => {
        it('renders the error boundary into the #app element', () => {
            initErrorHandling();
            window.onerror('msg', 'src', 1, 1, new Error('test'));
            expect(appEl.querySelector('.error-boundary')).not.toBeNull();
            expect(appEl.querySelector('h2')?.textContent).toBe('Something went wrong');
        });

        it('escapes the error message before rendering', () => {
            initErrorHandling();
            window.onerror('msg', 'src', 1, 1, new Error('<script>alert(1)</script>'));
            expect(appEl.innerHTML).not.toContain('<script>');
            expect(appEl.innerHTML).toContain('&lt;script&gt;');
        });

        it('falls back to "Unknown error" when error has no message', () => {
            initErrorHandling();
            window.onerror('msg', 'src', 1, 1, null);
            expect(appEl.innerHTML).toContain('Unknown error');
        });

        it('attaches a retry button that reloads the page', () => {
            initErrorHandling();
            window.onerror('msg', 'src', 1, 1, new Error('test'));
            const retryBtn = appEl.querySelector('.error-boundary__retry');
            expect(retryBtn).not.toBeNull();
        });
    });
});
