/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock ThemeTokens interface
interface ThemeTokens {
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
  };
  radius: {
    sm: string;
    md: string;
    lg: string;
  };
  colors: {
    background: {
      primary: string;
      secondary: string;
    };
    text: {
      primary: string;
      secondary: string;
    };
    border: {
      light: string;
      medium: string;
    };
  };
  animation: {
    duration: {
      normal: string;
      fast: string;
    };
    easing: {
      ease: string;
    };
  };
  shadows: {
    sm: string;
    md: string;
    xl: string;
  };
  border: {
    sm: string;
    md: string;
  };
  breakpoints: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  typography: {
    sizes: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
    };
    weights: {
      normal: string;
      medium: string;
      semibold: string;
      bold: string;
    };
  };
}

// Mock theme
const mockTheme: ThemeTokens = {
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px'
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px'
  },
  colors: {
    background: {
      primary: '#ffffff',
      secondary: '#f9fafb'
    },
    text: {
      primary: '#1f2937',
      secondary: '#6b7280'
    },
    border: {
      light: '#e5e7eb',
      medium: '#d1d5db'
    }
  },
  animation: {
    duration: {
      normal: '0.3s',
      fast: '0.15s'
    },
    easing: {
      ease: 'ease'
    }
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px rgba(0, 0, 0, 0.1)'
  },
  border: {
    sm: '1px',
    md: '2px'
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px'
  },
  typography: {
    sizes: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '30px'
    },
    weights: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700'
    }
  }
};

interface IThemeComponentsProps {
  className?: string;
  children?: ReactNode;
}

interface IThemeComponentsState {
  error?: Error | null;
}

/**
 * Theme Components Class Component
 * 
 * Enterprise theme components with @emotion/css styling and comprehensive
 * theme integration. Provides theme container, flex, grid, and text components.
 */
class ThemeComponents extends PureComponent<IThemeComponentsProps, IThemeComponentsState> {
  constructor(props: IThemeComponentsProps) {
    super(props);
    this.state = {
      error: null
    };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ThemeComponents caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Creates theme container styles
   */
  private createThemeContainerStyles = (variant: 'default' | 'card' | 'modal' = 'default', responsive: boolean = false): string => css`
    padding: ${mockTheme.spacing.md};
    border-radius: ${mockTheme.radius.md};
    background-color: ${mockTheme.colors.background.primary};
    color: ${mockTheme.colors.text.primary};
    transition: all ${mockTheme.animation.duration.normal} ${mockTheme.animation.easing.ease};
    
    ${variant === 'card' ? css`
      box-shadow: ${mockTheme.shadows.md};
      border: ${mockTheme.border.sm} solid ${mockTheme.colors.border.light};
    ` : variant === 'modal' ? css`
      box-shadow: ${mockTheme.shadows.xl};
      border: ${mockTheme.border.sm} solid ${mockTheme.colors.border.medium};
    ` : css``}
    
    ${responsive && css`
      @media (max-width: ${mockTheme.breakpoints.md}) {
        padding: ${mockTheme.spacing.sm};
        border-radius: ${mockTheme.radius.sm};
      }
    `}
  `;

  /**
   * Creates theme flex container styles
   */
  private createThemeFlexContainerStyles = (
    direction: 'row' | 'column' = 'row',
    align: 'flex-start' | 'center' | 'flex-end' | 'space-between' = 'flex-start',
    justify: 'flex-start' | 'center' | 'flex-end' | 'space-between',
    gap: keyof typeof mockTheme.spacing = 'md',
    responsive: boolean = false,
    wrap: boolean = false
  ): string => css`
    display: flex;
    flex-direction: ${direction};
    align-items: ${align};
    justify-content: ${justify};
    gap: ${mockTheme.spacing[gap]};
    flex-wrap: ${wrap ? 'wrap' : 'nowrap'};
    
    ${responsive && css`
      @media (max-width: ${mockTheme.breakpoints.md}) {
        flex-direction: column;
        gap: ${mockTheme.spacing.sm};
      }
    `}
  `;

  /**
   * Creates theme grid container styles
   */
  private createThemeGridContainerStyles = (
    columns: number = 1,
    gap: keyof typeof mockTheme.spacing = 'md',
    responsive: boolean = false
  ): string => css`
    display: grid;
    grid-template-columns: repeat(${columns}, 1fr);
    gap: ${mockTheme.spacing[gap]};
    
    ${responsive && css`
      @media (max-width: ${mockTheme.breakpoints.md}) {
        grid-template-columns: 1fr;
        gap: ${mockTheme.spacing.sm};
      }
    `}
  `;

  /**
   * Creates theme text styles
   */
  private createThemeTextStyles = (
    variant: 'body' | 'heading' | 'subheading' | 'caption' = 'body',
    size: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' = 'base',
    weight: 'normal' | 'medium' | 'semibold' | 'bold' = 'normal',
    color: string = mockTheme.colors.text.primary,
    responsive: boolean = false
  ): string => css`
    font-size: ${mockTheme.typography.sizes[size]};
    font-weight: ${mockTheme.typography.weights[weight]};
    color: ${color};
    
    ${variant === 'heading' ? css`
      line-height: 1.2;
      margin-bottom: ${mockTheme.spacing.md};
    ` : variant === 'subheading' ? css`
      line-height: 1.3;
      margin-bottom: ${mockTheme.spacing.sm};
    ` : variant === 'caption' ? css`
      line-height: 1.4;
      font-size: ${mockTheme.typography.sizes.xs};
    ` : css`
      line-height: 1.5;
    `}
    
    ${responsive && css`
      @media (max-width: ${mockTheme.breakpoints.md}) {
        font-size: ${mockTheme.typography.sizes.sm};
      }
    `}
  `;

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
          `}>🚨 Theme Components Error</h1>
          
          <p className={css`
            font-size: 16px;
            color: #7f1d1d;
            margin: 0 0 16px 0;
            line-height: 1.5;
          `}>
            Failed to render theme components. Please try refreshing the page.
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
    const { className, children } = this.props;
    const { error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <div className={`theme-components ${className}`}>
        <div className={css`
          padding: 20px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          margin-bottom: 20px;
        `}>
          <h2 className={this.createThemeTextStyles('heading', 'lg', 'semibold')}>
            Theme Components Demo
          </h2>
          
          <div className={css`
            margin-bottom: 20px;
          `}>
            <h3 className={this.createThemeTextStyles('subheading', 'md', 'medium')}>
              Container Variants
            </h3>
            
            <div className={css`
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 16px;
              margin-bottom: 16px;
            `}>
              <div className={this.createThemeContainerStyles('default')}>
                Default Container
              </div>
              <div className={this.createThemeContainerStyles('card')}>
                Card Container
              </div>
              <div className={this.createThemeContainerStyles('modal')}>
                Modal Container
              </div>
            </div>
          </div>
          
          <div className={css`
            margin-bottom: 20px;
          `}>
            <h3 className={this.createThemeTextStyles('subheading', 'md', 'medium')}>
              Flex Container
            </h3>
            <div className={this.createThemeFlexContainerStyles('row', 'center', 'space-between', 'md')}>
              <div>Flex Item 1</div>
              <div>Flex Item 2</div>
              <div>Flex Item 3</div>
            </div>
          </div>
          
          <div className={css`
            margin-bottom: 20px;
          `}>
            <h3 className={this.createThemeTextStyles('subheading', 'md', 'medium')}>
              Grid Container
            </h3>
            <div className={this.createThemeGridContainerStyles(3, 'md')}>
              <div>Grid Item 1</div>
              <div>Grid Item 2</div>
              <div>Grid Item 3</div>
            </div>
          </div>
          
          <div className={css`
            margin-bottom: 20px;
          `}>
            <h3 className={this.createThemeTextStyles('subheading', 'md', 'medium')}>
              Text Variants
            </h3>
            <div className={css`
              space-y: 8px;
            `}>
              <div className={this.createThemeTextStyles('heading', '2xl', 'bold')}>
                Heading Text
              </div>
              <div className={this.createThemeTextStyles('subheading', 'lg', 'semibold')}>
                Subheading Text
              </div>
              <div className={this.createThemeTextStyles('body', 'base', 'normal')}>
                Body Text
              </div>
              <div className={this.createThemeTextStyles('caption', 'sm', 'normal')}>
                Caption Text
              </div>
            </div>
          </div>
        </div>
        
        {children}
      </div>
    );
  }
}

export default ThemeComponents;

// Export theme style creators for external use
export const createThemeContainerStyles = (variant: 'default' | 'card' | 'modal' = 'default', responsive: boolean = false): string => {
  const component = new ThemeComponents({});
  return component.createThemeContainerStyles(variant, responsive);
};

export const createThemeFlexContainerStyles = (
  direction: 'row' | 'column' = 'row',
  align: 'flex-start' | 'center' | 'flex-end' | 'space-between' = 'flex-start',
  justify: 'flex-start' | 'center' | 'flex-end' | 'space-between',
  gap: keyof typeof mockTheme.spacing = 'md',
  responsive: boolean = false,
  wrap: boolean = false
): string => {
  const component = new ThemeComponents({});
  return component.createThemeFlexContainerStyles(direction, align, justify, gap, responsive, wrap);
};

export const createThemeGridContainerStyles = (
  columns: number = 1,
  gap: keyof typeof mockTheme.spacing = 'md',
  responsive: boolean = false
): string => {
  const component = new ThemeComponents({});
  return component.createThemeGridContainerStyles(columns, gap, responsive);
};

export const createThemeTextStyles = (
  variant: 'body' | 'heading' | 'subheading' | 'caption' = 'body',
  size: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' = 'base',
  weight: 'normal' | 'medium' | 'semibold' | 'bold' = 'normal',
  color: string = mockTheme.colors.text.primary,
  responsive: boolean = false
): string => {
  const component = new ThemeComponents({});
  return component.createThemeTextStyles(variant, size, weight, color, responsive);
};
