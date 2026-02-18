/** @jsxImportSource @emotion/react */
import { BaseClassComponent } from '@/shared/components/base/BaseClassComponent';
import { boxContainerStyles } from './styles';
import { IBoxStyledProps, IBoxStyledState } from './interfaces';
import Container from '../Container';

/**
 * Enterprise BoxStyled Component
 * 
 * A versatile box container component with enterprise-grade styling,
 * theme integration, and responsive design. Built with Emotion CSS
 * for optimal performance and consistency.
 * 
 * @example
 * ```tsx
 * <BoxStyled className="custom-box">
 *   <Content />
 * </BoxStyled>
 * ```
 */
export class BoxStyled extends BaseClassComponent<IBoxStyledProps, IBoxStyledState> {
  protected override getInitialState(): Partial<IBoxStyledState> {
    return {};
  }

  protected override renderContent(): React.ReactNode {
    const { forwardedRef, children, className, ...props } = this.props;

    return (
      <div
        css={boxContainerStyles(undefined)}
        ref={forwardedRef}
        className={className}
        {...props}
      >
        {children}
      </div>
    );
  }
}

export default BoxStyled;
