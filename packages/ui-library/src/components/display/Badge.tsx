
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { BaseComponentProps } from '../types';
import type { ThemeTokens } from '@quiet-space/core-theming';

interface IBadgeProps extends BaseComponentProps {
    children: ReactNode;
    variant?: 'filled' | 'outline' | 'light';
    color?: string;
    size?: string;
    leftSection?: ReactNode;
    rightSection?: ReactNode;
    theme?: ThemeTokens;
}

class Badge extends PureComponent<IBadgeProps> {
    static defaultProps: Partial<IBadgeProps> = {
        variant: 'filled',
        size: 'md'
    };

    // Get badge color using theme tokens
    private getBadgeColor = (theme: ThemeTokens, color?: string): string => {
        if (!theme) {
            throw new Error('Badge component requires a theme prop');
        }
        if (color) return (theme.colors as any)[color] || theme.colors.brand[500];
        // Default to brand color from theme
        return theme.colors.brand[500];
    };

    override render(): ReactNode {
        const {
            children,
            variant,
            color,
            size,
            leftSection,
            rightSection,
            className,
            style,
            testId,
            theme
        } = this.props;

        if (!theme) {
            throw new Error('Badge component requires a theme prop');
        }

        const badgeColor = this.getBadgeColor(theme, color);
        const sizeValue = size || 'md';

        // Size variants using theme spacing tokens
        const gapMap = {
            xs: theme.spacing.xs,
            sm: theme.spacing.sm,
            md: theme.spacing.md,
            lg: theme.spacing.lg,
            xl: theme.spacing.xl
        };
        const paddingMap = {
            xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
            sm: `${theme.spacing.sm} ${theme.spacing.md}`,
            md: `${theme.spacing.sm} ${theme.spacing.lg}`,
            lg: `${theme.spacing.md} ${theme.spacing.xl}`,
            xl: `${theme.spacing.lg} ${theme.spacing.xl}`
        };
        const fontSizeMap = {
            xs: theme.typography.fontSize.xs,
            sm: theme.typography.fontSize.sm,
            md: theme.typography.fontSize.base,
            lg: theme.typography.fontSize.lg,
            xl: theme.typography.fontSize.xl
        };
        const radiusMap = {
            xs: theme.radius.sm,
            sm: theme.radius.sm,
            md: theme.radius.md,
            lg: theme.radius.lg,
            xl: theme.radius.lg
        };

        // Variant styles using theme tokens
        const getBackgroundColor = () => {
            switch (variant) {
                case 'filled':
                    return (theme.colors as any)[badgeColor] || theme.colors.brand[500];
                case 'outline':
                    return 'transparent';
                case 'light':
                    return `${(theme.colors as any)[badgeColor] || theme.colors.brand[500]}15`;
                default:
                    return (theme.colors as any)[badgeColor] || theme.colors.brand[500];
            }
        };

        const getTextColor = () => {
            switch (variant) {
                case 'filled':
                    return theme.colors.text.inverse;
                case 'outline':
                    return (theme.colors as any)[badgeColor] || theme.colors.brand[500];
                case 'light':
                    return (theme.colors as any)[badgeColor] || theme.colors.brand[500];
                default:
                    return theme.colors.text.inverse;
            }
        };

        const getBorder = () => {
            if (variant === 'outline') {
                return `${theme.border.sm} solid ${(theme.colors as any)[badgeColor] || theme.colors.brand[500]}`;
            }
            return 'none';
        };

        const badgeStyles = css`
            display: inline-flex;
            align-items: center;
            font-weight: ${theme.typography.fontWeight.medium};
            font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            /* Size variants using theme spacing tokens */
            gap: ${(gapMap as any)[sizeValue]};
            padding: ${(paddingMap as any)[sizeValue]};
            font-size: ${(fontSizeMap as any)[sizeValue]};
            border-radius: ${(radiusMap as any)[sizeValue]};
            
            /* Variant styles using theme tokens */
            background-color: ${getBackgroundColor()};
            color: ${getTextColor()};
            border: ${getBorder()};
            
            /* Hover states */
            &:hover {
                transform: translateY(-1px);
                box-shadow: ${theme.shadows.sm};
            }
        `;

        return (
            <span
                className={`${badgeStyles} ${className || ''}`}
                data-testid={testId}
            >
                {leftSection}
                {children}
                {rightSection}
            </span>
        );
    }
}

export default Badge;
