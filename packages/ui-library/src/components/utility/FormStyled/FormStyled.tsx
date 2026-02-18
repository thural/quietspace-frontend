/** @jsxImportSource @emotion/react */
import { PureComponent, ReactNode } from 'react';
import { formContainerStyles } from './styles';
import { IFormStyledProps } from './interfaces';

/**
 * FormStyled Component
 * 
 * Enterprise form container with theme integration and responsive design.
 * 
 * @component
 * @example
 * ```tsx
 * <FormStyled className="my-form">
 *   <Input placeholder="Email" />
 *   <Button>Submit</Button>
 * </FormStyled>
 * ```
 */
class FormStyled extends PureComponent<IFormStyledProps> {
  /**
   * Renders styled form container with theme integration
   * 
   * @returns ReactNode - Form container with children
   */
  override render(): ReactNode {
    const { forwardedRef, children, className } = this.props;

    return (
      <div
        css={formContainerStyles()}
        className={className}
        ref={forwardedRef}
      >
        {children}
      </div>
    );
  }
}

export default FormStyled;
