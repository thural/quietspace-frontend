
import { cx } from '@emotion/css';
import { PureComponent, ReactNode } from 'react';
import { ICenterContainerProps } from './interfaces';
import {
    createCenterContainerBaseStyles,
    createCenterContainerResponsiveStyles,
    createCenterContainerVariantStyles
} from './styles';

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
export class CenterContainer extends PureComponent<ICenterContainerProps> {
    static displayName = 'CenterContainer';

    override render(): ReactNode {
        const {
            children,
            theme,
            className,
            testId,
            style,
            variant = 'default'
        } = this.props;

        // Handle optional theme with fallback
        const themeTokens = theme || {
            spacing: { xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '1.5rem', xl: '2rem' },
            colors: { background: { primary: '#ffffff' }, text: { primary: '#000000' } },
            breakpoints: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' }
        } as any;

        const containerClasses = cx(
            createCenterContainerBaseStyles(themeTokens),
            createCenterContainerResponsiveStyles(themeTokens),
            createCenterContainerVariantStyles(themeTokens),
            className
        );

        return (
            <div
                className={containerClasses}
                data-testid={testId}
                style={style}
            >
                {children}
            </div>
        );
    }
}
