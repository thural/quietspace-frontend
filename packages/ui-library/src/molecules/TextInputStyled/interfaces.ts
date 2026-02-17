import { IBaseComponentProps } from '../../components/base/BaseClassComponent';

/**
 * TextInputStyled Props Interface
 */
export interface ITextInputStyledProps extends IBaseComponentProps {
  /** Input field name */
  name: string;
  /** Input field value */
  value: string | number;
  /** Change handler function */
  handleChange: (value: string | number) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Maximum length */
  maxLength?: string;
  /** Minimum length */
  minLength?: string;
  /** Whether field is hidden */
  hidden?: boolean;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Whether field has error */
  error?: boolean;
  /** Whether field should be styled */
  isStyled?: boolean;
  /** Theme object */
  theme?: any;
}

/**
 * TextInputStyled State Interface
 */
export interface ITextInputStyledState {
  /** Additional state if needed */
}
