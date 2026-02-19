/** @jsxImportSource @emotion/react */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/react';
import { BaseComponentProps } from '../types';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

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

        const themeTyped = (theme || THEME_DEFAULTS) as ThemeTokens;
        const badgeColor = this.getBadgeColor(themeTyped, color);
        const sizeValue = size || 'md';

        // Size variants using theme spacing tokens
        const gapMap = {
            xs: themeTyped.spacing.xs,
            sm: themeTyped.spacing.sm,
            md: themeTyped.spacing.md,
            lg: themeTyped.spacing.lg,
            xl: themeTyped.spacing.xl
        };
        const paddingMap = {
            xs: `${themeTyped.spacing.xs} ${themeTyped.spacing.sm}`,
            sm: `${themeTyped.spacing.sm} ${themeTyped.spacing.md}`,
            md: `${themeTyped.spacing.sm} ${themeTyped.spacing.lg}`,
            lg: `${themeTyped.spacing.md} ${themeTyped.spacing.xl}`,
            xl: `${themeTyped.spacing.lg} ${themeTyped.spacing.xl}`
        };
        const fontSizeMap = {
            xs: themeTyped.typography.fontSize.xs,
            sm: themeTyped.typography.fontSize.sm,
            md: themeTyped.typography.fontSize.base,
            lg: themeTyped.typography.fontSize.lg,
            xl: themeTyped.typography.fontSize.xl
        };
        const radiusMap = {
            xs: themeTyped.radius.sm,
            sm: themeTyped.radius.sm,
            md: themeTyped.radius.md,
            lg: themeTyped.radius.lg,
            xl: themeTyped.radius.lg
        };

        // Variant styles using theme tokens
        const getBackgroundColor = () => {
            switch (variant) {
                case 'filled':
                    return (themeTyped.colors as any)[badgeColor] || themeTyped.colors.brand[500];
                case 'outline':
                    return 'transparent';
                case 'light':
                    return `${(themeTyped.colors as any)[badgeColor] || themeTyped.colors.brand[500]}15`;
                default:
                    return (themeTyped.colors as any)[badgeColor] || themeTyped.colors.brand[500];
            }
        };

        const getTextColor = () => {
            switch (variant) {
                case 'filled':
                    return themeTyped.colors.text.inverse;
                case 'outline':
                    return (themeTyped.colors as any)[badgeColor] || themeTyped.colors.brand[500];
                case 'light':
                    return (themeTyped.colors as any)[badgeColor] || themeTyped.colors.brand[500];
                default:
                    return themeTyped.colors.text.inverse;
            }
        };

        const getBorder = () => {
            if (variant === 'outline') {
                return `${themeTyped.border.sm} solid ${(themeTyped.colors as any)[badgeColor] || themeTyped.colors.brand[500]}`;
            }
            return 'none';
        };

        const badgeStyles = css`
            display: inline-flex;
            align-items: center;
            font-weight: ${themeTyped.typography.fontWeight.medium};
            font-family: ${(themeTyped.typography.fontFamily.sans as string[]).join(', ')};
            transition: all ${themeTyped.animation.duration.fast} ${themeTyped.animation.easing.ease};
            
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
                box-shadow: ${themeTyped.shadows.sm};
            }
        `;

        return (
            <span
                css={badgeStyles}
                className={className}
                style={style}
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
