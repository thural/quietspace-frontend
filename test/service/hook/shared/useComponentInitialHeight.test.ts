jest.mock('react-dom/client', () => ({
    createRoot: jest.fn(),
}));

import { renderHook } from '@testing-library/react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import useComponentInitialHeight from '@/services/hook/shared/useComponentInitialHeight';

describe('useComponentInitialHeight', () => {
    let mockRoot: { render: jest.Mock; unmount: jest.Mock };

    beforeEach(() => {
        mockRoot = { render: jest.fn(), unmount: jest.fn() };
        (ReactDOM.createRoot as jest.Mock).mockReturnValue(mockRoot);
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should call createRoot and render the component', () => {
        const component = React.createElement('div');
        renderHook(() => useComponentInitialHeight(component));

        jest.advanceTimersByTime(16);

        expect(ReactDOM.createRoot).toHaveBeenCalled();
        expect(mockRoot.render).toHaveBeenCalled();
    });
});
