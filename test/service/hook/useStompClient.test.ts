import { jest } from '@jest/globals';
import { renderHook } from '@testing-library/react';
import { useStompClient } from '@/services/socket/useStompClient';

describe('useStompClient Hook', () => {
    test('initializes with default states', () => {
        const { result } = renderHook(() => useStompClient());

        expect(result.current.isClientConnected).toBe(false);
        expect(result.current.isConnecting).toBe(true);
        expect(result.current.isError).toBe(false);
        expect(result.current.error).toBe(null);
    });
});
