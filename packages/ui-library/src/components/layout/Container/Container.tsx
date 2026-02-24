
import { cx } from '@emotion/css';
import { defaultTheme } from '@quiet-space/core-theming';
import { BaseClassComponent } from '../../base/BaseClassComponent';
import { IContainerProps, IContainerState } from './interfaces';
import {
  createContainerAlignmentStyles,
  createContainerAppearanceStyles,
  createContainerBaseStyles,
  createContainerDimensionStyles,
  createContainerMarginStyles,
  createContainerOverflowStyles,
  createContainerResponsiveStyles,
  createContainerSizeStyles,
  createContainerSpacingStyles,
  createContainerVariantStyles
} from './styles';

/**
 * Container Component
 * 
 * Enterprise-grade layout container that provides consistent spacing,
 * positioning, and layout utilities across application with comprehensive
 * variant support and responsive design.
 */
export class Container extends BaseClassComponent<IContainerProps, IContainerState> {
  static defaultProps: Partial<IContainerProps> = {
    variant: 'default',
  };

  protected override getInitialState(): Partial<IContainerState> {
    return {};
  }

  protected override renderContent(): React.ReactNode {
    const {
      children,
      variant,
      size,
      padding,
      margin,
      className,
      testId,
      id,
      onClick,
      style,
      ref,
      maxWidth,
      minWidth,
      fullHeight,
      verticalAlign,
      horizontalAlign,
      overflow,
      backgroundColor,
      borderRadius,
      boxShadow,
      containerClassName
    } = this.props;

    if (!this.props.theme) {
      throw new Error('Container component requires a theme prop');
    }

    const theme = this.props.theme.tokens || defaultTheme.tokens;

    const containerClasses = cx(
      createContainerBaseStyles(theme),
      createContainerVariantStyles(theme, variant),
      createContainerSizeStyles(theme, size),
      createContainerSpacingStyles(theme, padding),
      createContainerMarginStyles(theme, margin),
      createContainerAlignmentStyles(verticalAlign, horizontalAlign),
      createContainerResponsiveStyles(theme, variant),
      createContainerDimensionStyles(fullHeight, maxWidth, minWidth),
      createContainerAppearanceStyles(theme, backgroundColor, borderRadius, boxShadow),
      createContainerOverflowStyles(overflow),
      className,
      containerClassName
    );

    return (
      <div
        ref={ref}
        className={containerClasses}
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

export default Container;
