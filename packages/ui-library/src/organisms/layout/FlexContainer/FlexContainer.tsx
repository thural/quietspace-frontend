
import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { IFlexContainerProps } from './interfaces';
import {
  createFlexContainerBaseStyles,
  createFlexDirectionStyles,
  createFlexWrapStyles,
  createFlexJustifyStyles,
  createFlexAlignStyles,
  createFlexGapStyles,
  createFlexSpacingStyles,
  createFlexMarginStyles,
  createFlexResponsiveStyles,
  createFlexDimensionStyles,
  createFlexItemStyles,
  createFlexInlineStyles
} from './styles';

/**
 * FlexContainer Component
 * 
 * Enterprise-grade flexbox container that provides comprehensive flexbox
 * utilities for creating flexible and responsive layouts with advanced
 * alignment and spacing controls.
 */
export class FlexContainer extends PureComponent<IFlexContainerProps> {
  static defaultProps: Partial<IFlexContainerProps> = {
    direction: 'row',
    wrap: 'nowrap',
    justify: 'flex-start',
    align: 'stretch',
  };

  override render(): ReactNode {
    const {
      children,
      direction,
      wrap,
      justify,
      align,
      gap,
      padding,
      margin,
      className,
      testId,
      id,
      onClick,
      style,
      ref,
      inline,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order,
      minHeight,
      maxHeight,
      containerClassName,
      theme
    } = this.props;

    // Handle optional theme with fallback
    const themeTokens = theme || {
      spacing: { xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '1.5rem', xl: '2rem' },
      colors: { background: { primary: '#ffffff' }, text: { primary: '#000000' } },
      breakpoints: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' }
    } as any;

    const flexClasses = cx(
      createFlexContainerBaseStyles(themeTokens),
      createFlexDirectionStyles(themeTokens, direction),
      createFlexWrapStyles(themeTokens, wrap),
      createFlexJustifyStyles(themeTokens, justify),
      createFlexAlignStyles(themeTokens, align),
      createFlexGapStyles(themeTokens, gap),
      createFlexSpacingStyles(themeTokens, padding),
      createFlexMarginStyles(themeTokens, margin),
      createFlexResponsiveStyles(themeTokens, direction),
      createFlexDimensionStyles(themeTokens, minHeight, maxHeight),
      createFlexItemStyles(themeTokens, flexGrow, flexShrink, flexBasis, alignSelf, order),
      createFlexInlineStyles(themeTokens, inline),
      className,
      containerClassName
    );

    return (
      <div
        ref={ref}
        className={flexClasses}
        id={id?.toString()}
        data-testid={testId}
        onClick={onClick}
        style={style}
      >
        {children}
      </div>
    );
  }
}

export default FlexContainer;
