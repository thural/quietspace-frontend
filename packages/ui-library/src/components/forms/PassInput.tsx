
/**
 * PassInput Component
 * 
 * Enterprise password input component with theme integration and
 * proper separation of interfaces and styles.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ChangeEvent, PureComponent, ReactNode } from 'react';
import { IPassInputProps } from './interfaces';
import { createPassInputStyles } from './styles';

/**
 * Enterprise PassInput Component
 */
class PassInput extends PureComponent<IPassInputProps> {
  static defaultProps: Partial<IPassInputProps> = {
    name: "",
    value: "",
    handleChange: () => { },
    variant: 'default',
    size: 'md'
  };

  override render(): ReactNode {
    const { name, value, handleChange, theme, className, ...props } = this.props;

    const inputStyles = createPassInputStyles(theme, { variant: this.props.variant, size: this.props.size });

    return (
      <input
        css={inputStyles}
        type='password'
        name={name}
        placeholder={name}
        value={value}
        onChange={handleChange}
        className={className}
        {...props}
      />
    );
  }
}

export default PassInput;