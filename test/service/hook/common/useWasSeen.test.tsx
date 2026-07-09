import { renderHook } from '@testing-library/react';
import useWasSeen from '@/services/hook/common/useWasSeen';

describe('useWasSeen', () => {
    let mockIntersectionObserver: jest.Mock;
    let mockObserve: jest.Mock;
    let mockDisconnect: jest.Mock;

    beforeEach(() => {
        mockObserve = jest.fn();
        mockDisconnect = jest.fn();
        mockIntersectionObserver = jest.fn().mockImplementation((callback) => {
            mockIntersectionObserver.callback = callback;
            return {
                observe: mockObserve,
                disconnect: mockDisconnect,
            };
        });
        window.IntersectionObserver = mockIntersectionObserver;
    });

    it('should return wasSeen as false initially', () => {
        const { result } = renderHook(() => useWasSeen());
        expect(result.current[0]).toBe(false);
        expect(result.current[1]).toBeDefined();
    });

    it('should return wasSeen as true when IntersectionObserver is not available', () => {
        window.IntersectionObserver = undefined as any;
        const { result } = renderHook(() => useWasSeen());
        expect(result.current[0]).toBe(true);
    });
});
