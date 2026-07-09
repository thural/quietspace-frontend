jest.mock('react-router-dom', () => ({
    useNavigate: jest.fn(),
}));

import { renderHook } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';
import useNavigation from '@/services/hook/shared/useNavigation';

const mockUseNavigate = useNavigate as jest.Mock;

describe('useNavigation', () => {
    it('should navigate to the given path', () => {
        const navigate = jest.fn();
        mockUseNavigate.mockReturnValue(navigate);
        const { result } = renderHook(() => useNavigation());

        result.current.navigatePath('/test');

        expect(navigate).toHaveBeenCalledWith('/test');
    });
});
