import { renderHook } from '@testing-library/react';
import { useSocket } from '@/services/socket/useSocket';

describe('useSocket Hook', () => {
    test('returns expected API methods', () => {
        const { result } = renderHook(() => useSocket());
        expect(result.current).toEqual(
            expect.objectContaining({
                createClient: expect.any(Function),
                openConnection: expect.any(Function),
                disconnect: expect.any(Function),
                sendMessage: expect.any(Function),
                subscribe: expect.any(Function),
                subscribeWithId: expect.any(Function),
                unsubscribe: expect.any(Function),
            })
        );
    });
});
