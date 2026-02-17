/** @jsxImportSource @emotion/react */
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ICenterContainerProps } from './interfaces';
import {
    centerContainerBaseStyles,
    centerContainerResponsiveStyles,
    centerContainerVariantStyles
} from './styles';

/**
 * CenterContainer Component State
 */
interface ICenterContainerState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * CenterContainer Component
 * 
 * A specialized container that centers its content both horizontally
 * and vertically using flexbox. Perfect for modals, overlays, and
 * centered layouts. Built using enterprise class-based pattern with theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class CenterContainer extends BaseClassComponent<ICenterContainerProps, ICenterContainerState> {
    static displayName = 'CenterContainer';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<ICenterContainerState> {
        return {};
    }

    /**
     * Get container styles based on props and theme tokens
     */
    private getContainerStyles = (theme: any) => {
        const { variant = 'default' } = this.props;

        return `
        ${centerContainerBaseStyles(theme)}
        ${centerContainerResponsiveStyles(theme)}
        ${centerContainerVariantStyles(variant, theme)}
      `;
    };

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            children,
            theme,
            className,
            testId,
            style,
            variant,
            ...props
        } = this.props;

        const containerStyles = this.getContainerStyles(theme);

        return (
            <div
                css={containerStyles}
                className={className}
                data-testid={testId}
                style={style}
                {...props}
            >
                {children}
            </div>
        );
    }
}
