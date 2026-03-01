/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock theme components
const MockEnhancedThemeProvider = ({ children, defaultVariant, overrides }: { 
  children: ReactNode; 
  defaultVariant?: string; 
  overrides?: any;
}) => (
  <div className={css`
    min-height: 100vh;
    background: ${defaultVariant === 'dark' ? '#1f2937' : '#f9fafb'};
    color: ${defaultVariant === 'dark' ? '#f9fafb' : '#1f2937'};
  `}>
    <div className={css`
      font-size: 12px;
      color: #6b7280;
      margin-bottom: 8px;
    `}>
      EnhancedThemeProvider (variant: {defaultVariant})
    </div>
    {children}
  </div>
);

// Mock useEnhancedTheme hook
const MockUseEnhancedTheme = () => ({
  theme: {
    getBreakpoint: (key: string) => {
      const breakpoints: Record<string, string> = {
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px'
      };
      return breakpoints[key] || '768px';
    },
    spacing: {
      'xs': '4px',
      'sm': '8px',
      'md': '16px',
      'lg': '24px',
      'xl': '32px',
      'xxl': '48px'
    },
    colors: {
      primary: '#3b82f6',
      secondary: '#6b7280',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444'
    }
  },
  variant: 'light',
  toggleVariant: () => {},
  setVariant: (variant: string) => {}
});

// Mock useThemeSwitch hook
const MockUseThemeSwitch = () => ({
  currentVariant: 'light',
  availableVariants: ['light', 'dark', 'auto'],
  switchTo: (variant: string) => {},
  toggle: () => {}
});

// Mock DisplayType
type DisplayType = 'mobile' | 'wide';

export interface PlatformContextType {
  display: DisplayType;
  isMobile: boolean;
  isWide: boolean;
  theme: ReturnType<typeof MockUseEnhancedTheme>;
  themeSwitch: ReturnType<typeof MockUseThemeSwitch>;
  platform: 'mobile' | 'wide' | 'auto';
}

interface IEnhancedAppShellProps {
  children: ReactNode;
  defaultThemeVariant?: string;
  platform?: 'mobile' | 'wide' | 'auto';
  themeOverrides?: any;
  className?: string;
}

interface IEnhancedAppShellState {
  display: DisplayType;
  isMobile: boolean;
  isWide: boolean;
  error?: Error | null;
}

/**
 * Enhanced App Shell with full theme integration
 * 
 * Platform shell that fully utilizes the composable theme system.
 * Provides adaptive styling, responsive design, and theme-aware components.
 */
class EnhancedAppShell extends PureComponent<IEnhancedAppShellProps, IEnhancedAppShellState> {
  private themeData = MockUseEnhancedTheme();
  private themeSwitch = MockUseThemeSwitch();

  constructor(props: IEnhancedAppShellProps) {
    super(props);
    this.state = {
      display: this.getInitialDisplay(),
      isMobile: false,
      isWide: false,
      error: null
    };
  }

  public override componentDidMount(): void {
    this.initializeEnhancedAppShell();
    this.setupResponsiveDetection();
  }

  public override componentWillUnmount(): void {
    this.cleanupResponsiveDetection();
  }

  /**
   * Get initial display type
   */
  private getInitialDisplay = (): DisplayType => {
    const { platform = 'auto' } = this.props;
    
    if (platform === 'mobile') return 'mobile';
    if (platform === 'wide') return 'wide';
    
    // Auto-detect using theme breakpoints
    const mobileBreakpoint = parseInt(this.themeData.theme.getBreakpoint('md'));
    return typeof window !== 'undefined' && window.innerWidth <= mobileBreakpoint ? 'mobile' : 'wide';
  };

  /**
   * Initialize enhanced app shell
   */
  private initializeEnhancedAppShell = (): void => {
    try {
      const display = this.getInitialDisplay();
      this.setState({
        display,
        isMobile: display === 'mobile',
        isWide: display === 'wide'
      });
    } catch (error: unknown) {
      console.error('EnhancedAppShell initialization failed:', error);
      this.setState({ 
        error: error instanceof Error ? error : new Error(String(error)) 
      });
    }
  };

  /**
   * Setup responsive detection
   */
  private setupResponsiveDetection = (): void => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      const { platform = 'auto' } = this.props;
      
      if (platform === 'auto') {
        const mobileBreakpoint = parseInt(this.themeData.theme.getBreakpoint('md'));
        const newDisplay = window.innerWidth <= mobileBreakpoint ? 'mobile' : 'wide';
        
        this.setState({
          display: newDisplay,
          isMobile: newDisplay === 'mobile',
          isWide: newDisplay === 'wide'
        });
      }
    };

    window.addEventListener('resize', handleResize);
  };

  /**
   * Cleanup responsive detection
   */
  private cleanupResponsiveDetection = (): void => {
    if (typeof window === 'undefined') return;
    window.removeEventListener('resize', () => {});
  };

  /**
   * Get platform context value
   */
  private getPlatformContextValue = (): PlatformContextType => {
    const { platform = 'auto' } = this.props;
    const { display, isMobile, isWide } = this.state;

    return {
      display,
      isMobile,
      isWide,
      theme: this.themeData,
      themeSwitch: this.themeSwitch,
      platform,
    };
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        background: #fef2f2;
        border: 1px solid #fecaca;
      `}>
        <div className={css`
          text-align: center;
          max-width: 500px;
          padding: 40px;
        `}>
          <h1 className={css`
            font-size: 24px;
            font-weight: bold;
            color: #dc2626;
            margin: 0 0 16px 0;
          `}>🚨 Enhanced App Shell Error</h1>
          
          <p className={css`
            font-size: 16px;
            color: #7f1d1d;
            margin: 0 0 16px 0;
            line-height: 1.5;
          `}>
            Failed to initialize enhanced app shell. Please try refreshing the page.
          </p>
          
          <div className={css`
            background: #fee2e2;
            border: 1px solid #fecaca;
            border-radius: 6px;
            padding: 16px;
            margin: 16px 0;
            font-family: monospace;
            font-size: 14px;
            color: #991b1b;
            overflow-x: auto;
          `}>
            <strong className={css`
              display: block;
              margin-bottom: 8px;
              color: #dc2626;
            `}>Error Details:</strong>
            <pre className={css`
              white-space: pre-wrap;
              word-break: break-word;
            `}>{error.message}</pre>
          </div>
          
          <button
            onClick={() => window.location.reload()}
            className={css`
              padding: 12px 24px;
              background: #3b82f6;
              color: white;
              border: none;
              border-radius: 6px;
              font-size: 16px;
              font-weight: 500;
              cursor: pointer;
              transition: background-color 0.2s ease;
              
              &:hover {
                background: #2563eb;
              }
              
              &:active {
                background: #1d4ed8;
              }
            `}
          >
            🔄 Reload Page
          </button>
        </div>
      </div>
    );
  };

  public override render(): ReactNode {
    const { children, defaultThemeVariant = 'light', themeOverrides, className } = this.props;
    const { error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    const contextValue = this.getPlatformContextValue();

    return (
      <div className={`enhanced-app-shell ${className}`}>
        <div className={css`
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 8px;
          padding: 8px;
          background: #f3f4f6;
          border-radius: 4px;
        `}>
          PlatformContext: {JSON.stringify({
            display: contextValue.display,
            isMobile: contextValue.isMobile,
            isWide: contextValue.isWide,
            platform: contextValue.platform
          }, null, 2)}
        </div>
        
        <MockEnhancedThemeProvider 
          defaultVariant={defaultThemeVariant} 
          overrides={themeOverrides}
        >
          {children}
        </MockEnhancedThemeProvider>
      </div>
    );
  }
}

export default EnhancedAppShell;

/**
 * Mock hook for accessing platform context
 */
export const usePlatformContext = (): PlatformContextType => {
  // In a real implementation, this would access the context
  return {
    display: 'wide',
    isMobile: false,
    isWide: true,
    theme: MockUseEnhancedTheme(),
    themeSwitch: MockUseThemeSwitch(),
    platform: 'auto'
  };
};

/**
 * Mock hook for platform-aware styling
 */
export const usePlatformStyling = () => {
  const { display, theme } = usePlatformContext();
  
  return {
    // Platform-specific spacing
    getSpacing: (key: keyof typeof theme.theme.spacing) => {
      const baseSpacing = theme.theme.spacing[key];
      // Adjust spacing for mobile
      if (display === 'mobile') {
        const spacingMap: Record<string, string> = {
          'xs': '2px',
          'sm': '4px',
          'md': '8px',
          'lg': '12px',
          'xl': '16px',
          'xxl': '24px',
        };
        return spacingMap[key] || baseSpacing;
      }
      return baseSpacing;
    },
    
    // Platform-specific colors
    getColor: (key: keyof typeof theme.theme.colors) => {
      return theme.theme.colors[key];
    },
    
    // Platform-specific breakpoints
    getBreakpoint: (key: string) => {
      return theme.theme.getBreakpoint(key);
    }
  };
};
