/** @jsxImportSource @emotion/react */
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ReactNode } from 'react';
import { IInputBoxStyledProps, IInputBoxStyledState } from './interfaces';
import { InputBoxWrapper } from './styles';

/**
 * Enterprise InputBoxStyled Component
 * 
 * A flexible container component for form inputs that follows enterprise architecture patterns.
 * Features proper decoupling, BaseClassComponent inheritance, and Emotion CSS styling.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class InputBoxStyled extends BaseClassComponent<IInputBoxStyledProps, IInputBoxStyledState> {
  static displayName = 'InputBoxStyled';

  protected override getInitialState(): Partial<IInputBoxStyledState> {
    return {};
  }

  protected override renderContent(): ReactNode {
    const {
      children,
      theme,
      className,
      testId = 'input-box-styled'
    } = this.props;

    return (
      <div
        css={InputBoxWrapper(theme || {} as any)}
        className={className}
        data-testid={testId}
      >
        {children}
      </div>
    );
  }
}

export default InputBoxStyled;
