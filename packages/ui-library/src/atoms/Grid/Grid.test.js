import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
// Import Grid components
import Grid from './Grid';
import GridColumn from './GridColumn';
import GridContainer from './GridContainer';
// Mock theme for testing
const mockTheme = {
    spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '48px'
    },
    breakpoints: {
        xs: '480px',
        sm: '768px',
        md: '1024px',
        lg: '1280px',
        xl: '1536px',
        xxl: '1920px'
    },
    colors: {
        background: {
            primary: '#ffffff',
            secondary: '#f8f9fa'
        },
        text: {
            primary: '#212529',
            secondary: '#6c757d'
        },
        border: {
            primary: '#dee2e6'
        }
    },
    radius: {
        sm: '4px',
        md: '8px',
        lg: '12px'
    },
    typography: {
        fontSize: {
            xs: '12px',
            sm: '14px',
            base: '16px',
            lg: '18px',
            xl: '20px'
        },
        fontWeight: {
            normal: '400',
            medium: '500',
            semibold: '600',
            bold: '700'
        }
    }
};
describe('Grid Component', () => {
    const defaultProps = {
        theme: mockTheme,
        testId: 'test-grid'
    };
    beforeEach(() => {
        // Mock ResizeObserver
        global.ResizeObserver = jest.fn().mockImplementation(() => ({
            observe: jest.fn(),
            unobserve: jest.fn(),
            disconnect: jest.fn()
        }));
    });
    it('should render with default props', () => {
        render(_jsx(Grid, { ...defaultProps }));
        const grid = screen.getByTestId('test-grid');
        expect(grid).toBeInTheDocument();
        expect(grid).toHaveAttribute('role', 'grid');
        expect(grid).toHaveAttribute('aria-label', 'Grid layout container');
    });
    it('should render with custom columns', () => {
        render(_jsx(Grid, { ...defaultProps, columns: 6 }));
        const grid = screen.getByTestId('test-grid');
        expect(grid).toBeInTheDocument();
        expect(grid).toHaveAttribute('data-testid', 'test-grid');
    });
    it('should render with custom gap', () => {
        render(_jsx(Grid, { ...defaultProps, gap: "lg" }));
        const grid = screen.getByTestId('test-grid');
        expect(grid).toBeInTheDocument();
    });
    it('should render with responsive configuration', () => {
        const responsiveProps = {
            ...defaultProps,
            responsive: {
                xs: 1,
                sm: 2,
                md: 3,
                lg: 4,
                xl: 6
            }
        };
        render(_jsx(Grid, { ...responsiveProps }));
        const grid = screen.getByTestId('test-grid');
        expect(grid).toBeInTheDocument();
        expect(grid).toHaveAttribute('data-responsive', 'true');
    });
    it('should render children correctly', () => {
        render(_jsxs(Grid, { ...defaultProps, children: [_jsx("div", { children: "Child 1" }), _jsx("div", { children: "Child 2" })] }));
        expect(screen.getByText('Child 1')).toBeInTheDocument();
        expect(screen.getByText('Child 2')).toBeInTheDocument();
    });
    it('should handle custom className', () => {
        render(_jsx(Grid, { ...defaultProps, className: "custom-grid-class" }));
        const grid = screen.getByTestId('test-grid');
        expect(grid).toBeInTheDocument();
        expect(grid).toHaveClass('custom-grid-class');
    });
    it('should throw error when theme is not provided', () => {
        expect(() => {
            render(_jsx(Grid, { testId: "test-grid" }));
        }).toThrow('Grid component requires a theme prop');
    });
    it('should validate props and warn on invalid values', () => {
        const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
        render(_jsx(Grid, { ...defaultProps, columns: 13 })); // Invalid column count
        expect(consoleSpy).toHaveBeenCalledWith('Grid: Invalid props provided', expect.objectContaining({ columns: 13 }));
        consoleSpy.mockRestore();
    });
});
describe('GridColumn Component', () => {
    const defaultProps = {
        theme: mockTheme,
        testId: 'test-grid-column'
    };
    it('should render with default props', () => {
        render(_jsx(GridColumn, { ...defaultProps }));
        const column = screen.getByTestId('test-grid-column');
        expect(column).toBeInTheDocument();
        expect(column).toHaveAttribute('role', 'gridcell');
        expect(column).toHaveAttribute('data-span', '1');
    });
    it('should render with custom span', () => {
        render(_jsx(GridColumn, { ...defaultProps, span: 4 }));
        const column = screen.getByTestId('test-grid-column');
        expect(column).toBeInTheDocument();
        expect(column).toHaveAttribute('data-span', '4');
    });
    it('should render with offset', () => {
        render(_jsx(GridColumn, { ...defaultProps, span: 4, offset: 2 }));
        const column = screen.getByTestId('test-grid-column');
        expect(column).toBeInTheDocument();
        expect(column).toHaveAttribute('data-offset', '2');
    });
    it('should render with order', () => {
        render(_jsx(GridColumn, { ...defaultProps, order: 2 }));
        const column = screen.getByTestId('test-grid-column');
        expect(column).toBeInTheDocument();
        expect(column).toHaveAttribute('data-order', '2');
    });
    it('should render with responsive configuration', () => {
        const responsiveProps = {
            ...defaultProps,
            responsive: {
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3
            }
        };
        render(_jsx(GridColumn, { ...responsiveProps }));
        const column = screen.getByTestId('test-grid-column');
        expect(column).toBeInTheDocument();
    });
    it('should render children correctly', () => {
        render(_jsx(GridColumn, { ...defaultProps, children: _jsx("div", { children: "Column Content" }) }));
        expect(screen.getByText('Column Content')).toBeInTheDocument();
    });
    it('should throw error when theme is not provided', () => {
        expect(() => {
            render(_jsx(GridColumn, { testId: "test-grid-column" }));
        }).toThrow('GridColumn component requires a theme prop');
    });
});
describe('GridContainer Component', () => {
    const defaultProps = {
        theme: mockTheme,
        testId: 'test-grid-container'
    };
    beforeEach(() => {
        // Mock ResizeObserver
        global.ResizeObserver = jest.fn().mockImplementation(() => ({
            observe: jest.fn(),
            unobserve: jest.fn(),
            disconnect: jest.fn()
        }));
    });
    it('should render with default props', () => {
        render(_jsx(GridContainer, { ...defaultProps }));
        const container = screen.getByTestId('test-grid-container');
        expect(container).toBeInTheDocument();
        expect(container).toHaveAttribute('role', 'main');
        expect(container).toHaveAttribute('data-max-width', 'xl');
        expect(container).toHaveAttribute('data-centered', 'true');
    });
    it('should render with custom maxWidth', () => {
        render(_jsx(GridContainer, { ...defaultProps, maxWidth: "lg" }));
        const container = screen.getByTestId('test-grid-container');
        expect(container).toBeInTheDocument();
        expect(container).toHaveAttribute('data-max-width', 'lg');
    });
    it('should render as fluid container', () => {
        render(_jsx(GridContainer, { ...defaultProps, maxWidth: "full" }));
        const container = screen.getByTestId('test-grid-container');
        expect(container).toBeInTheDocument();
        expect(container).toHaveAttribute('data-max-width', 'full');
        expect(container).toHaveAttribute('data-fluid', 'true');
    });
    it('should render without centering', () => {
        render(_jsx(GridContainer, { ...defaultProps, centered: false }));
        const container = screen.getByTestId('test-grid-container');
        expect(container).toBeInTheDocument();
        expect(container).toHaveAttribute('data-centered', 'false');
    });
    it('should render with custom padding', () => {
        render(_jsx(GridContainer, { ...defaultProps, padding: "lg" }));
        const container = screen.getByTestId('test-grid-container');
        expect(container).toBeInTheDocument();
    });
    it('should render children correctly', () => {
        render(_jsx(GridContainer, { ...defaultProps, children: _jsx("div", { children: "Container Content" }) }));
        expect(screen.getByText('Container Content')).toBeInTheDocument();
    });
    it('should throw error when theme is not provided', () => {
        expect(() => {
            render(_jsx(GridContainer, { testId: "test-grid-container" }));
        }).toThrow('GridContainer component requires a theme prop');
    });
});
describe('Grid System Integration', () => {
    const defaultProps = {
        theme: mockTheme
    };
    beforeEach(() => {
        // Mock ResizeObserver
        global.ResizeObserver = jest.fn().mockImplementation(() => ({
            observe: jest.fn(),
            unobserve: jest.fn(),
            disconnect: jest.fn()
        }));
    });
    it('should render complete grid layout', () => {
        render(_jsx(GridContainer, { ...defaultProps, children: _jsxs(Grid, { ...defaultProps, columns: 12, children: [_jsx(GridColumn, { ...defaultProps, span: 6, children: _jsx("div", { children: "Column 1" }) }), _jsx(GridColumn, { ...defaultProps, span: 6, children: _jsx("div", { children: "Column 2" }) })] }) }));
        expect(screen.getByText('Column 1')).toBeInTheDocument();
        expect(screen.getByText('Column 2')).toBeInTheDocument();
    });
    it('should render responsive grid layout', () => {
        render(_jsx(GridContainer, { ...defaultProps, children: _jsx(Grid, { ...defaultProps, responsive: {
                    xs: 1,
                    sm: 2,
                    md: 3,
                    lg: 4
                }, children: _jsx(GridColumn, { ...defaultProps, span: 3, responsive: {
                        xs: 12,
                        sm: 6,
                        md: 4,
                        lg: 3
                    }, children: _jsx("div", { children: "Responsive Column" }) }) }) }));
        expect(screen.getByText('Responsive Column')).toBeInTheDocument();
    });
});
//# sourceMappingURL=Grid.test.js.map