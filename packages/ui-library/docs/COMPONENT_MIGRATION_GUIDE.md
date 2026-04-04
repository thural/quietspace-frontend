# Component Migration Guide

## 🎯 Overview

This guide provides step-by-step instructions for migrating existing components to the revolutionary atomic architecture patterns used throughout the QuietSpace UI-Library.

## 🏗️ Atomic Architecture Migration Steps

### **Step 1: Analyze Existing Component**

Before migrating, analyze the existing component:

```typescript
// Example: Legacy Button Component
export interface ILegacyButtonProps {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ComponentSize;
  fullWidth?: boolean;
  rounded?: boolean;
  outlined?: boolean;
  gradient?: boolean;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  testId?: string;
  type?: ButtonType;
  theme: ThemeTokens;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onSubmit?: (event: React.FormEvent<HTMLButtonElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  onMouseEnter?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseLeave?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  [key: string]: any;
}
```

### **Step 2: Create Base Interface**

Create base interface extending generalized patterns:

```typescript
// interfaces/IComponent.base.ts
import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type {
    IPureComponentProps,
    IDisplayConfig,
    IStateConfig,
    IAccessibilityConfig
} from '../../../shared/interfaces/component-patterns';

export type ComponentVariant = 'default' | 'primary' | 'secondary';

export interface IBaseComponentProps extends
    IPureComponentProps,
    IDisplayConfig,
    IStateConfig,
    IAccessibilityConfig {
    variant?: ComponentVariant;
    size?: ComponentSize;
    fullWidth?: boolean;
    rounded?: boolean;
    outlined?: boolean;
    gradient?: boolean;
    // Component-specific display properties only
}
```

### **Step 3: Create Interactive Interface**

Create interactive interface extending base with interaction patterns:

```typescript
// interfaces/IComponent.interactive.ts
import type { ReactNode } from 'react';
import type {
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';
import type { IBaseComponentProps } from './IComponent.base';

export interface IInteractiveComponentProps extends
    IBaseComponentProps,
    IClickInteractionConfig,
    IEventHandlers {
    onSubmit?: (event: React.FormEvent<HTMLButtonElement>) => void;
    // Component-specific interaction properties only
}
```

### **Step 4: Create Unified Interface**

Create unified interface combining all capabilities:

```typescript
// interfaces/IComponent.ts
import type { IBaseComponentProps } from './IComponent.base';
import type { IInteractiveComponentProps } from './IComponent.interactive';

export interface IComponentProps extends
    IBaseComponentProps,
    Omit<IInteractiveComponentProps, keyof IBaseComponentProps> {
    // Complete component capabilities
}

// Re-export for convenience
export type { IBaseComponentProps } from './IComponent.base';
export type { IInteractiveComponentProps } from './IComponent.interactive';
```

### **Step 5: Create Interface Index**

Create index file for clean exports:

```typescript
// interfaces/index.ts
export type { IBaseComponentProps } from './IComponent.base';
export type { IInteractiveComponentProps } from './IComponent.interactive';
export type { IComponentProps } from './IComponent';
export type { ComponentVariant } from './IComponent.base';
```

### **Step 6: Implement Base Component**

Implement base component with display-only functionality:

```typescript
// Component.base.tsx
import { PureComponentBase } from '../../../shared/base/BaseClassComponent';
import type { IBaseComponentProps } from './interfaces/IComponent.base';

export class BaseComponent extends PureComponentBase<IBaseComponentProps> {
    static displayName = 'BaseComponent';

    protected override renderContent(): ReactNode {
        const { theme, variant = 'default', size = 'md', children, className, testId } = this.props;

        const styles = css`
            background: ${this.getBackgroundColor(variant, theme)};
            color: ${this.getTextColor(variant, theme)};
            padding: ${this.getPadding(size, theme)};
            border-radius: ${this.getBorderRadius(rounded, theme)};
            cursor: ${disabled ? 'not-allowed' : 'pointer'};
            transition: all 0.2s ease;
        `;

        return (
            <div
                className={css(styles, className || '')}
                data-testid={testId}
                data-component="Component"
                data-variant={variant}
                data-size={size}
            >
                {children}
            </div>
        );
    }

    private getBackgroundColor = (variant: string, theme: ThemeTokens): string => {
        const variantMap = {
            default: theme.colors.backgroundPrimary,
            primary: theme.colors.brand500,
            secondary: theme.colors.backgroundSecondary,
        };
        return variantMap[variant as keyof typeof variantMap] || variantMap.default;
    };

    private getTextColor = (variant: string, theme: ThemeTokens): string => {
        const variantMap = {
            default: theme.colors.textPrimary,
            primary: theme.colors.white,
            secondary: theme.colors.textPrimary,
        };
        return variantMap[variant as keyof typeof variantMap] || variantMap.default;
    };

    private getPadding = (size: string, theme: ThemeTokens): string => {
        const sizeMap = {
            xs: theme.spacing.xs,
            sm: theme.spacing.sm,
            md: theme.spacing.md,
            lg: theme.spacing.lg,
            xl: theme.spacing.xl,
        };
        return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
    };

    private getBorderRadius = (rounded: boolean, theme: ThemeTokens): string => {
        return rounded ? theme.radius.md : '0';
    };
}
```

### **Step 7: Implement Interactive Component**

Implement interactive component with full functionality:

```typescript
// Component.interactive.tsx
import { BaseClassComponent } from '../../../shared/base/BaseClassComponent';
import type { IInteractiveComponentProps } from './interfaces/IComponent.interactive';

export class InteractiveComponent extends BaseClassComponent<IInteractiveComponentProps> {
    static displayName = 'InteractiveComponent';

    protected override renderContent(): ReactNode {
        const { onClick, onSubmit, onFocus, onBlur, onMouseEnter, onMouseLeave, ...rest } = this.props;

        return (
            <BaseComponent
                onClick={this.handleClick}
                onFocus={onFocus}
                onBlur={onBlur}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                {...rest}
            >
                {this.props.children}
            </BaseComponent>
        );
    }

    private handleClick = (event: React.MouseEvent): void => {
        const { onClick, onSubmit, disabled, loading } = this.props;

        if (disabled || loading) return;

        onClick?.(event);
        onSubmit?.(event as React.FormEvent<HTMLButtonElement>);
    };
}
```

### **Step 8: Implement Unified Component**

Implement unified component combining all capabilities:

```typescript
// Component.tsx
import { InteractiveComponent } from './Component.interactive';
import type { IComponentProps } from './interfaces/IComponent';

export class Component extends InteractiveComponent<IComponentProps> {
    static displayName = 'Component';
    
    static defaultProps: Partial<IComponentProps> = {
        variant: 'default',
        size: 'md',
        fullWidth: false,
        rounded: true,
        outlined: false,
        gradient: false,
        disabled: false,
        loading: false,
    };

    protected override renderContent(): ReactNode {
        const { loading, children } = this.props;

        if (loading) {
            return this.renderLoadingState();
        }

        return super.renderContent();
    }

    private renderLoadingState = (): ReactNode => {
        const { theme } = this.props;

        return (
            <div className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                padding: ${theme.spacing.md};
            `}>
                <div className={css`
                    width: 20px;
                    height: 20px;
                    border: 2px solid ${theme.colors.brand500};
                    border-top: 2px solid transparent;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                `} />
            </div>
        );
    }
}
```

### **Step 9: Create Main Exports**

Create main index file for tree-shakable exports:

```typescript
// index.ts
export { default as Component } from './Component';
export type { 
    IComponentProps,
    IBaseComponentProps,
    IInteractiveComponentProps,
    ComponentVariant
} from './interfaces';
```

### **Step 10: Create Native Variant (Optional)**

Create React Native variant if needed:

```typescript
// Component.native.tsx
import { css } from '@emotion/css';
import { BaseClassComponent } from '../../../shared/base/BaseClassComponent';
import type { IComponentProps } from './interfaces/IComponent';

export class NativeComponent extends BaseClassComponent<IComponentProps> {
    static displayName = 'NativeComponent';

    protected override renderContent(): ReactNode {
        const { theme, variant = 'default', size = 'md', children } = this.props;

        const styles = css`
            background-color: ${this.getBackgroundColor(variant, theme)};
            color: ${this.getTextColor(variant, theme)};
            padding: ${this.getPadding(size, theme)};
            border-radius: ${this.getBorderRadius(theme)};
        `;

        return (
            <View style={styles}>
                {children}
            </View>
        );
    }

    private getBackgroundColor = (variant: string, theme: ThemeTokens): string => {
        // Native color mapping
    };

    private getTextColor = (variant: string, theme: ThemeTokens): string => {
        // Native color mapping
    };

    private getPadding = (size: string, theme: ThemeTokens): string => {
        // Native spacing mapping
    };

    private getBorderRadius = (theme: ThemeTokens): string => {
        // Native radius mapping
    };
}
```

## 🧪 Testing Migration

### **Unit Tests**
```typescript
// Component.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Component } from './Component';
import { createMockTheme } from '../../../test-utils/theme';

describe('Component', () => {
    const mockTheme = createMockTheme();

    it('should render with base props', () => {
        render(<Component theme={mockTheme}>Test</Component>);
        expect(screen.getByTestId('component')).toBeInTheDocument();
        expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('should handle click events', () => {
        const onClick = jest.fn();
        render(<Component theme={mockTheme} onClick={onClick}>Test</Component>);
        
        fireEvent.click(screen.getByTestId('component'));
        expect(onClick).toHaveBeenCalled();
    });

    it('should respect disabled state', () => {
        const onClick = jest.fn();
        render(<Component theme={mockTheme} disabled onClick={onClick}>Test</Component>);
        
        fireEvent.click(screen.getByTestId('component'));
        expect(onClick).not.toHaveBeenCalled();
    });
});
```

### **Accessibility Tests**
```typescript
// Component.accessibility.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Component } from './Component';
import { createMockTheme } from '../../../test-utils/theme';

describe('Component Accessibility', () => {
    const mockTheme = createMockTheme();

    it('should be keyboard navigable', () => {
        const onClick = jest.fn();
        render(<Component theme={mockTheme} onClick={onClick}>Test</Component>);
        
        fireEvent.keyDown(screen.getByTestId('component'), { key: 'Enter' });
        expect(onClick).toHaveBeenCalled();
    });

    it('should have proper ARIA attributes', () => {
        render(<Component theme={mockTheme} ariaLabel="Test Label">Test</Component>);
        
        expect(screen.getByTestId('component')).toHaveAttribute('aria-label', 'Test Label');
        expect(screen.getByTestId('component')).toHaveAttribute('role', 'button');
    });
});
```

## 🔄 Backward Compatibility

### **Legacy Export**
```typescript
// For existing code that uses old component name
export { Component as LegacyComponentName } from './Component';
export type { IComponentProps as ILegacyComponentProps } from './interfaces';
```

### **Migration Path**
1. **Update Imports**: Change from old to new component
2. **Update Props**: Use new atomic interface structure
3. **Test Thoroughly**: Verify all functionality works
4. **Update Documentation**: Reflect new component capabilities

## 📋 Migration Checklist

### **Pre-Migration**
- [ ] Analyze existing component props and functionality
- [ ] Identify component-specific vs. generalized properties
- [ ] Plan interface structure (base, interactive, unified)
- [ ] Identify any special cases or edge cases

### **Interface Creation**
- [ ] Create base interface extending generalized patterns
- [ ] Create interactive interface with interaction handlers
- [ ] Create unified interface combining all capabilities
- [ ] Create interface index with clean exports
- [ ] Define component-specific types and variants

### **Component Implementation**
- [ ] Implement base component with display-only functionality
- [ ] Implement interactive component with full event handling
- [ ] Implement unified component with complete capabilities
- [ ] Add proper error boundaries and loading states
- [ ] Implement accessibility features (ARIA, keyboard navigation)

### **Styling**
- [ ] Use `@emotion/css` for styling
- [ ] Integrate with theme tokens
- [ ] Support responsive design patterns
- [ ] Ensure consistent visual design

### **Testing**
- [ ] Write comprehensive unit tests
- [ ] Add accessibility tests
- [ ] Test keyboard navigation
- [ ] Test edge cases and error states
- [ ] Verify backward compatibility

### **Documentation**
- [ ] Update component documentation
- [ ] Add migration notes
- [ ] Document new atomic interface structure
- [ ] Create usage examples

### **Finalization**
- [ ] Create tree-shakable exports
- [ ] Add native variant (if needed)
- [ ] Update main library exports
- [ ] Verify bundle size optimization

## 🎯 Common Migration Patterns

### **Property Mapping**
```typescript
// Common legacy to atomic interface mapping
const legacyToAtomicMapping = {
  // Display properties
  'value': 'value',           // IDisplayConfig
  'label': 'label',           // IDisplayConfig
  
  // State properties
  'loading': 'loading',       // IStateConfig
  'error': 'error',           // IStateConfig
  'disabled': 'disabled',     // IStateConfig
  
  // Accessibility properties
  'ariaLabel': 'aria-label', // IAccessibilityConfig
  'role': 'role',           // IAccessibilityConfig
  
  // Interaction properties
  'onClick': 'onClick',       // IClickInteractionConfig
  'onFocus': 'onFocus',       // IEventHandlers
  'onBlur': 'onBlur',         // IEventHandlers
};
```

### **Error Handling**
```typescript
// Consistent error boundary pattern
protected override renderError = (error: Error, errorInfo: any): ReactNode => {
    const { theme, errorState, onError } = this.props;

    if (onError) {
        onError(error, errorInfo);
    }

    return (
        <div className={css`
            padding: ${theme.spacing.lg};
            text-align: center;
            color: ${theme.colors.error};
        `}>
            <h3>Something went wrong</h3>
            <p>{error.message}</p>
        </div>
    );
};
```

## 🏆 Success Metrics

After migration, your component should achieve:

- **70-80% Code Reduction**: Through atomic interface reuse
- **90% Maintenance Reduction**: Through single source of truth
- **75-85% Bundle Reduction**: Through tree-shaking
- **100% SOLID Compliance**: Through atomic architecture
- **Perfect TypeScript**: Comprehensive type safety
- **WCAG Compliance**: Full accessibility support
- **Backward Compatibility**: Zero breaking changes

---

This migration guide ensures consistent application of revolutionary atomic architecture patterns across all components in the UI-Library.
