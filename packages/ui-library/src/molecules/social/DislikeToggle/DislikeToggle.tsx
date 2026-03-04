/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Props for DislikeToggle component
 */
export interface IDislikeToggleProps {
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
 * State for DislikeToggle component
 */
interface IDislikeToggleState {
    isHovered: boolean;
}

/**
 * Creates styles for DislikeToggle component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IDislikeToggleProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createDislikeToggleStyles = (theme: ThemeTokens, props: IDislikeToggleProps): { [key: string]: string } => {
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
            background: ${props.isActive ? theme.colors.semantic.error : 'transparent'};
            border: 2px solid ${props.isActive ? theme.colors.semantic.error : theme.colors.border.light};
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
                background: ${props.isActive ? theme.colors.semantic.error : theme.colors.background.secondary};
                border-color: ${props.isActive ? theme.colors.semantic.error : theme.colors.border.medium};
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
 * DislikeToggle Component - Enterprise Class-Based Implementation
 * 
 * DislikeToggle component for dislike interactions with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class DislikeToggle extends PureComponent<IDislikeToggleProps, IDislikeToggleState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<IDislikeToggleProps> = {
        isActive: false,
        disabled: false,
        className: '',
        size: 'md',
        testId: 'dislike-toggle'
    };

    /**
     * Constructor with proper initialization
     * @param {IDislikeToggleProps} props - Component props
     */
    constructor(props: IDislikeToggleProps) {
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
            throw new Error('DislikeToggle: theme prop is required for enterprise consistency');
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
        const styles = createDislikeToggleStyles(this.props.theme, this.props);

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
                    aria-label={isActive ? "Remove dislike" : "Dislike this post"}
                    aria-pressed={isActive}
                >
                    {/* Dislike icon - would use proper icon component here */}
                    <div className={styles.icon}>
                        {isActive ? '▼' : '▽'}
                    </div>
                </button>
            </div>
        );
    }
}

export default DislikeToggle;
