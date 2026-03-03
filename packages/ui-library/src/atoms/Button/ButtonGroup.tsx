/**
 * Button Group Component
 * 
 * Enterprise-grade button group with connected styling,
 * orientation options, and flexible configuration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createButtonStyles,
  createBaseButtonStyles,
  createVariantStyles,
  createSizeStyles,
  createModifierStyles
} from './Button.styles';

// Import atoms for composition
import Button from './Button';

/**
 * Button Group Item
 */
export interface IButtonGroupItem {
  /** Button ID */
  id: string;
  /** Button label */
  label: string;
  /** Button value */
  value?: any;
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  /** Button disabled state */
  disabled?: boolean;
  /** Button icon */
  icon?: React.ReactNode;
  /** Button tooltip */
  tooltip?: string;
  /** On click handler */
  onClick?: (item: IButtonGroupItem) => void;
}

/**
 * Button Group Props
 */
export interface IButtonGroupProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Button items */
  items: IButtonGroupItem[];
  
  /** Group orientation */
  orientation?: 'horizontal' | 'vertical';
  
  /** Group variant (applied to all items unless overridden) */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /** Group size (applied to all items unless overridden) */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Allow multiple selection */
  multiSelect?: boolean;
  
  /** Selected values */
  selectedValues?: any[];
  
  /** Default selected values */
  defaultSelectedValues?: any[];
  
  /** Group spacing */
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  
  /** Group shape */
  shape?: 'rounded' | 'square';
  
  /** Full width */
  fullWidth?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On selection change */
  onSelectionChange?: (selectedValues: any[]) => void;
  
  /** On item click */
  onItemClick?: (item: IButtonGroupItem) => void;
}

/**
 * Button Group Component
 * 
 * A comprehensive button group that provides connected styling,
 * orientation options, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class ButtonGroup extends React.PureComponent<IButtonGroupProps, { 
  selectedValues: any[];
}> {
  static defaultProps: Partial<IButtonGroupProps> = {
    orientation: 'horizontal',
    variant: 'primary',
    size: 'md',
    multiSelect: false,
    spacing: 'none',
    shape: 'rounded',
    fullWidth: false,
    testId: 'button-group'
  };

  /**
   * Component state
   */
  public state = {
    selectedValues: this.props.defaultSelectedValues || []
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: IButtonGroupItem): void => {
    const { multiSelect, onSelectionChange, onItemClick } = this.props;
    const { selectedValues } = this.state;
    
    // Handle selection
    let newSelectedValues: any[];
    
    if (multiSelect) {
      // Toggle selection for multi-select
      if (selectedValues.includes(item.value)) {
        newSelectedValues = selectedValues.filter(v => v !== item.value);
      } else {
        newSelectedValues = [...selectedValues, item.value];
      }
    } else {
      // Single select
      newSelectedValues = [item.value];
    }
    
    this.setState({ selectedValues: newSelectedValues });
    
    // Call callbacks
    if (onSelectionChange) {
      onSelectionChange(newSelectedValues);
    }
    
    if (onItemClick) {
      onItemClick(item);
    }
    
    // Call item's onClick if provided
    if (item.onClick) {
      item.onClick(item);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IButtonGroupProps): boolean => {
    if (!props.theme) {
      console.warn('ButtonGroup: theme prop is required');
      return false;
    }
    
    if (!props.items || props.items.length === 0) {
      console.warn('ButtonGroup: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get spacing value
   */
  private getSpacingValue = (): string => {
    const { theme, spacing } = this.props;
    
    const spacingMap: Record<string, string> = {
      none: '0',
      sm: theme.spacing.xs,
      md: theme.spacing.sm,
      lg: theme.spacing.md
    };
    
    return spacingMap[spacing || 'none'] || spacingMap.none;
  };

  /**
   * Get group styles
   */
  private getGroupStyles = (): React.CSSProperties => {
    const { theme, orientation, fullWidth, spacing, shape } = this.props;
    const spacingValue = this.getSpacingValue();
    
    const baseStyles: React.CSSProperties = {
      display: orientation === 'horizontal' ? 'flex' : 'inline-flex',
      flexDirection: orientation === 'horizontal' ? 'row' : 'column',
      gap: spacingValue,
      width: fullWidth ? '100%' : 'auto'
    };
    
    // If no spacing, create connected buttons
    if (spacing === 'none') {
      return {
        ...baseStyles,
        display: 'inline-flex'
      };
    }
    
    return baseStyles;
  };

  /**
   * Get button styles for connected group
   */
  private getConnectedButtonStyles = (index: number, totalItems: number): React.CSSProperties => {
    const { theme, orientation, shape } = this.props;
    
    const styles: React.CSSProperties = {};
    
    if (orientation === 'horizontal') {
      // Horizontal orientation
      if (shape === 'square') {
        if (index === 0) {
          styles.borderTopLeftRadius = theme.radius.md;
          styles.borderBottomLeftRadius = theme.radius.md;
          styles.borderTopRightRadius = '0';
          styles.borderBottomRightRadius = '0';
        } else if (index === totalItems - 1) {
          styles.borderTopLeftRadius = '0';
          styles.borderBottomLeftRadius = '0';
          styles.borderTopRightRadius = theme.radius.md;
          styles.borderBottomRightRadius = theme.radius.md;
        } else {
          styles.borderRadius = '0';
        }
      } else {
        if (index === 0) {
          styles.borderTopRightRadius = '0';
          styles.borderBottomRightRadius = '0';
        } else if (index === totalItems - 1) {
          styles.borderTopLeftRadius = '0';
          styles.borderBottomLeftRadius = '0';
        } else {
          styles.borderRadius = '0';
        }
      }
      
      styles.marginRight = index < totalItems - 1 ? '-1px' : '0';
    } else {
      // Vertical orientation
      if (shape === 'square') {
        if (index === 0) {
          styles.borderTopLeftRadius = theme.radius.md;
          styles.borderTopRightRadius = theme.radius.md;
          styles.borderBottomLeftRadius = '0';
          styles.borderBottomRightRadius = '0';
        } else if (index === totalItems - 1) {
          styles.borderTopLeftRadius = '0';
          styles.borderTopRightRadius = '0';
          styles.borderBottomLeftRadius = theme.radius.md;
          styles.borderBottomRightRadius = theme.radius.md;
        } else {
          styles.borderRadius = '0';
        }
      } else {
        if (index === 0) {
          styles.borderBottomLeftRadius = '0';
          styles.borderBottomRightRadius = '0';
        } else if (index === totalItems - 1) {
          styles.borderTopLeftRadius = '0';
          styles.borderTopRightRadius = '0';
        } else {
          styles.borderRadius = '0';
        }
      }
      
      styles.marginBottom = index < totalItems - 1 ? '-1px' : '0';
    }
    
    return styles;
  };

  /**
   * Check if item is selected
   */
  private isItemSelected = (item: IButtonGroupItem): boolean => {
    const { selectedValues } = this.props;
    const controlValues = selectedValues || this.state.selectedValues;
    return controlValues.includes(item.value);
  };

  /**
   * Render button item
   */
  private renderButtonItem = (item: IButtonGroupItem, index: number, totalItems: number): React.ReactNode => {
    const { theme, variant, size, spacing } = this.props;
    const isSelected = this.isItemSelected(item);
    
    // Use item's variant or group variant
    const itemVariant = isSelected ? 'primary' : (item.variant || variant);
    
    // Custom styles for connected buttons
    const customStyles = spacing === 'none' ? this.getConnectedButtonStyles(index, totalItems) : {};
    
    return (
      <Button
        key={item.id}
        theme={theme}
        variant={itemVariant}
        size={item.size || size}
        disabled={item.disabled}
        style={customStyles}
        onClick={() => this.handleItemClick(item)}
        title={item.tooltip}
      >
        {item.icon && <span style={{ marginRight: theme.spacing.xs }}>{item.icon}</span>}
        {item.label}
      </Button>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      items,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const groupTheme = this.getTheme();

    // Generate group styles
    const groupStyles = this.getGroupStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={groupStyles}
        role="group"
        aria-label={this.props.orientation === 'vertical' ? 'Vertical button group' : 'Horizontal button group'}
      >
        {items.map((item, index) => 
          this.renderButtonItem(item, index, items.length)
        )}
      </div>
    );
  }
}

export default ButtonGroup;
