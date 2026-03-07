import * as React from 'react';
import { PureComponent } from 'react';
import { css, cx } from '@emotion/css';
import { IBaseComponentState } from '../../shared/base/BaseClassComponent';
import { ITextProps } from './interfaces/IText';

/**
 * Text Component State
 */
interface ITextState extends IBaseComponentState {
  isHovered?: boolean;
  isFocused?: boolean;
}

/**
 * Text Component - Class-Based Implementation
 * 
 * Enterprise-grade text component for consistent typography
 * with theme integration and responsive design.
 * 
 * Converted to class-based architecture following enterprise patterns
 * with proper lifecycle management and state handling.
 */
export class Text extends PureComponent<ITextProps, ITextState> {
  static displayName = 'Text';

  static defaultProps: Partial<ITextProps> = {
    variant: 'body1',
    as: 'p',
    className: '',
    testId: 'text-component'
  };

  /**
   * Get initial state for component
   */
  protected getInitialState(): Partial<ITextState> {
    return {
      isHovered: false,
      isFocused: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('Text component requires a theme prop for enterprise consistency');
    }
  }

  /**
   * Handles mouse enter event
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handles mouse leave event
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Handles focus event
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handles blur event
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Gets variant styles
   * @returns {string} CSS for variant styling
   */
  private getVariantStyles = (): string => {
    const { theme, variant } = this.props;

    if (!theme) {
      return css`font-size: 16px; line-height: 1.5; font-weight: 400;`;
    }

    const variants = {
      h1: css`font-size: ${theme.typography?.fontSize?.['2xl'] || '2rem'}; line-height: ${theme.typography?.lineHeight?.tight || '1.25'}; font-weight: ${theme.typography?.fontWeight?.bold || '700'};`,
      h2: css`font-size: ${theme.typography?.fontSize?.xl || '1.5rem'}; line-height: ${theme.typography?.lineHeight?.tight || '1.25'}; font-weight: ${theme.typography?.fontWeight?.semibold || '600'};`,
      h3: css`font-size: ${theme.typography?.fontSize?.lg || '1.125rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.semibold || '600'};`,
      h4: css`font-size: ${theme.typography?.fontSize?.base || '1rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.medium || '500'};`,
      h5: css`font-size: ${theme.typography?.fontSize?.sm || '0.875rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.medium || '500'};`,
      h6: css`font-size: ${theme.typography?.fontSize?.sm || '0.875rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.bold || '700'};`,
      body1: css`font-size: ${theme.typography?.fontSize?.base || '1rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.normal || '400'};`,
      body2: css`font-size: ${theme.typography?.fontSize?.sm || '0.875rem'}; line-height: ${theme.typography?.lineHeight?.relaxed || '1.625'}; font-weight: ${theme.typography?.fontWeight?.normal || '400'};`,
      caption: css`font-size: ${theme.typography?.fontSize?.xs || '0.75rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.normal || '400'};`,
      overline: css`font-size: ${theme.typography?.fontSize?.xs || '0.75rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.medium || '500'}; text-transform: uppercase; letter-spacing: 0.1em;`,
      small: css`font-size: ${theme.typography?.fontSize?.sm || '0.875rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.normal || '400'};`,
      xs: css`font-size: ${theme.typography?.fontSize?.xs || '0.75rem'}; line-height: ${theme.typography?.lineHeight?.normal || '1.5'}; font-weight: ${theme.typography?.fontWeight?.normal || '400'};`
    };
    return variants[variant as keyof typeof variants] || variants.body1;
  };

  /**
   * Gets color styles
   * @returns {string} CSS for color styling
   */
  private getColorStyles = (): string => {
    const { theme, color } = this.props;
    if (!color || !theme) return '';

    if (color.includes('.')) {
      const [category, shade] = color.split('.');
      const colorValue = (theme.colors as Record<string, Record<string, string>>)?.[category]?.[shade];
      return colorValue ? css`color: ${colorValue};` : '';
    }
    return css`color: ${color};`;
  };

  /**
   * Gets interactive styles based on state
   * @returns {string} CSS for interactive states
   */
  private getInteractiveStyles = (): string => {
    const { theme } = this.props;
    const { isHovered, isFocused } = this.state;

    if (!theme) {
      return css`
        &:hover {
          opacity: ${isHovered ? 0.8 : 1};
        }
      `;
    }

    return css`
      &:hover {
        opacity: ${isHovered ? 0.8 : 1};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.brand?.['500'] || theme?.colors?.text?.primary || '#000'};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Gets responsive styles
   * @returns {string} CSS for responsive design
   */
  private getResponsiveStyles = (): string => {
    const { theme } = this.props;

    if (!theme?.breakpoints?.sm) {
      return css`
        @media (max-width: 640px) {
          font-size: 0.9em;
        }
      `;
    }

    return css`
      @media (max-width: ${theme.breakpoints.sm}) {
        font-size: 0.9em;
      }
    `;
  };

  /**
   * Main render method using BaseClassComponent pattern
   */
  public render(): React.ReactNode {
    const {
      children,
      variant = 'body1',
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp,
      as = 'p',
      className,
      testId,
      id,
      onClick,
      theme
    } = this.props;

    const textStyles = css`
      margin: 0;
      box-sizing: border-box;
      color: ${theme?.colors?.text?.primary || '#000'};
      font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || 'system-ui, sans-serif'};
      ${this.getVariantStyles()}
      ${size ? css`font-size: ${size};` : ''}
      ${weight ? css`font-weight: ${weight};` : ''}
      ${this.getColorStyles()}
      ${textAlign ? css`text-align: ${textAlign};` : ''}
      ${textTransform ? css`text-transform: ${textTransform};` : ''}
      ${textDecoration ? css`text-decoration: ${textDecoration};` : ''}
      ${truncate ? css`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` : ''}
      ${lineClamp ? css`display: -webkit-box; -webkit-line-clamp: ${lineClamp}; -webkit-box-orient: vertical; overflow: hidden;` : ''}
      ${lineHeight ? css`line-height: ${lineHeight};` : ''}
      ${letterSpacing ? css`letter-spacing: ${letterSpacing};` : ''}
      ${this.getInteractiveStyles()}
      ${this.getResponsiveStyles()}
    `;

    const Component = as;

    return (
      <Component
        className={cx(textStyles, className)}
        data-testid={testId}
        id={id}
        onClick={onClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
      >
        {children}
      </Component>
    );
  }
}

export default Text;
