/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Props for LikeToggle component
 */
export interface ILikeToggleProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** Current active state */
    isActive?: boolean;

    /** Click handler callback */
    handleClick?: () => void;

    /** Additional CSS class name */
    className?: string;

    /** Test ID for testing */
    testId?: string;

    /** Size variant */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';

    /** Disabled state */
    disabled?: boolean;
}

/**
 * State for LikeToggle component
 */
interface ILikeToggleState {
    isHovered: boolean;
}

/**
 * Creates styles for LikeToggle component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ILikeToggleProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createLikeToggleStyles = (theme: ThemeTokens, props: ILikeToggleProps): { [key: string]: string } => {
    const { disabled = false, size = 'md' } = props;

    // Size mappings
    const sizeMap = {
        xs: '1rem',
        sm: '1.25rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '2.5rem'
    };

    return {
        container: css`
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: ${disabled ? 'not-allowed' : 'pointer'};
            opacity: ${disabled ? 0.6 : 1};
            transition: all 0.2s ease-in-out;
        `,

        button: css`
            width: ${sizeMap[size]};
            height: ${sizeMap[size]};
            background: ${props.isActive ? theme.colors.brand[500] : 'transparent'};
            border: 2px solid ${props.isActive ? theme.colors.brand[500] : theme.colors.border.light};
            border-radius: ${theme.radius.md};
            color: ${props.isActive ? 'white' : theme.colors.text.primary};
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: ${theme.typography.fontFamily.sans[0]};
            font-size: ${size === 'xs' ? theme.typography.fontSize.sm : theme.typography.fontSize.base};
            transition: all 0.2s ease-in-out;
            cursor: pointer;
            
            &:hover {
                background: ${props.isActive ? theme.colors.brand[600] : theme.colors.background.secondary};
                border-color: ${props.isActive ? theme.colors.brand[600] : theme.colors.border.medium};
                transform: scale(1.05);
            }
            
            &:active {
                transform: scale(0.95);
            }
            
            &:disabled {
                cursor: not-allowed;
                opacity: 0.6;
            }
        `,

        icon: css`
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
        `
    };
};

/**
 * LikeToggle Component - Enterprise Class-Based Implementation
 * 
 * LikeToggle component for like/unlike interactions with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class LikeToggle extends PureComponent<ILikeToggleProps, ILikeToggleState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<ILikeToggleProps> = {
        isActive: false,
        disabled: false,
        className: '',
        size: 'md',
        testId: 'like-toggle'
    };

    /**
     * Constructor with proper initialization
     * @param {ILikeToggleProps} props - Component props
     */
    constructor(props: ILikeToggleProps) {
        super(props);

        this.state = {
            isHovered: false
        };

        // Explicit method binding for enterprise patterns
        this.handleClick = this.handleClick.bind(this);
        this.handleMouseEnter = this.handleMouseEnter.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('LikeToggle: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Handles click events
     */
    private handleClick = (): void => {
        const { handleClick, disabled } = this.props;

        if (!disabled && handleClick) {
            handleClick();
        }
    };

    /**
     * Handles mouse enter events
     */
    private handleMouseEnter = (): void => {
        this.setState({ isHovered: true });
    };

    /**
     * Handles mouse leave events
     */
    private handleMouseLeave = (): void => {
        this.setState({ isHovered: false });
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const {
            isActive,
            disabled,
            className,
            testId,
            size
        } = this.props;
        const { isHovered } = this.state;
        const styles = createLikeToggleStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                <button
                    className={styles.button}
                    onClick={this.handleClick}
                    disabled={disabled}
                    type="button"
                    aria-label={isActive ? "Unlike" : "Like"}
                    aria-pressed={isActive}
                >
                    {/* Like icon - would use proper icon component here */}
                    <div className={styles.icon}>
                        {isActive ? '▲' : '△'}
                    </div>
                </button>
            </div>
        );
    }
}

export default LikeToggle;
