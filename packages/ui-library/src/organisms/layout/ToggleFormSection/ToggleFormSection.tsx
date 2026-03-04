/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * User data interface
 */
export interface IUserData {
    id: string | number;
    name: string;
    avatar?: string;
    username?: string;
}

/**
 * Props for ToggleFormSection component
 */
export interface IToggleFormSectionProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** User data */
    user: IUserData;
    
    /** Click handler */
    handleClick?: () => void;
    
    /** Placeholder text */
    placeholder?: string;
    
    /** Button text */
    buttonText?: string;
    
    /** Disabled state */
    disabled?: boolean;
    
    /** Layout variant */
    layout?: 'horizontal' | 'vertical' | 'stacked';
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Custom avatar component */
    AvatarComponent?: React.ComponentType<{ userId: string; size?: string }>;
    
    /** Custom input component */
    InputComponent?: React.ComponentType<any>;
    
    /** Custom button component */
    ButtonComponent?: React.ComponentType<any>;
}

/**
 * State for ToggleFormSection component
 */
interface IToggleFormSectionState {
    isHovered: boolean;
    isInputFocused: boolean;
}

/**
 * Creates styles for ToggleFormSection component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IToggleFormSectionProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createToggleFormSectionStyles = (theme: ThemeTokens, props: IToggleFormSectionProps): { [key: string]: string } => {
    const { layout = 'horizontal', disabled } = props;

    return {
        container: css`
            margin: ${theme.spacing.md} 0;
            opacity: ${disabled ? 0.6 : 1};
            pointer-events: ${disabled ? 'none' : 'auto'};
            transition: opacity 0.2s ease-in-out;
        `,
        
        flexContainer: css`
            display: flex;
            ${layout === 'horizontal' ? `
                justify-content: space-between;
                align-items: center;
                gap: ${theme.spacing.md};
            ` : layout === 'vertical' ? `
                flex-direction: column;
                align-items: stretch;
                gap: ${theme.spacing.sm};
            ` : `
                flex-direction: column;
                align-items: center;
                gap: ${theme.spacing.md};
            `}
        `,
        
        avatar: css`
            flex-shrink: 0;
        `,
        
        inputContainer: css`
            flex: 1;
            min-width: 0;
        `,
        
        input: css`
            width: 100%;
            cursor: ${disabled ? 'not-allowed' : 'pointer'};
            transition: all 0.2s ease-in-out;
            
            &:hover {
                background: ${disabled ? 'transparent' : theme.colors.background.secondary};
            }
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
            }
        `,
        
        button: css`
            flex-shrink: 0;
            transition: all 0.2s ease-in-out;
            
            &:hover {
                transform: translateY(-1px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            }
            
            &:active {
                transform: translateY(0);
            }
        `
    };
};

/**
 * ToggleFormSection Component - Enterprise Class-Based Implementation
 * 
 * ToggleFormSection component for form section toggle with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class ToggleFormSection extends PureComponent<IToggleFormSectionProps, IToggleFormSectionState> {
    
    /**
     * Default props for component
     */
    static defaultProps: Partial<IToggleFormSectionProps> = {
        placeholder: 'start a topic...',
        buttonText: 'Post',
        disabled: false,
        layout: 'horizontal',
        className: '',
        testId: 'toggle-form-section'
    };

    /**
     * Constructor with proper initialization
     * @param {IToggleFormSectionProps} props - Component props
     */
    constructor(props: IToggleFormSectionProps) {
        super(props);

        this.state = {
            isHovered: false,
            isInputFocused: false
        };

        // Explicit method binding for enterprise patterns
        this.handleInputClick = this.handleInputClick.bind(this);
        this.handleButtonClick = this.handleButtonClick.bind(this);
        this.handleInputFocus = this.handleInputFocus.bind(this);
        this.handleInputBlur = this.handleInputBlur.bind(this);
        this.handleMouseEnter = this.handleMouseEnter.bind(this);
        this.handleMouseLeave = this.handleMouseLeave.bind(this);
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, user } = this.props;

        if (!theme) {
            throw new Error('ToggleFormSection: theme prop is required for enterprise consistency');
        }

        if (!user) {
            throw new Error('ToggleFormSection: user prop is required');
        }
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Handles input click events
     */
    private handleInputClick = (): void => {
        const { disabled, handleClick } = this.props;

        if (!disabled && handleClick) {
            handleClick();
        }
    };

    /**
     * Handles button click events
     */
    private handleButtonClick = (): void => {
        const { disabled, handleClick } = this.props;

        if (!disabled && handleClick) {
            handleClick();
        }
    };

    /**
     * Handles input focus events
     */
    private handleInputFocus = (): void => {
        this.setState({ isInputFocused: true });
    };

    /**
     * Handles input blur events
     */
    private handleInputBlur = (): void => {
        this.setState({ isInputFocused: false });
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
     * Renders avatar component
     * @returns {ReactNode} Rendered avatar
     */
    private renderAvatar = (): ReactNode => {
        const { user, AvatarComponent } = this.props;
        const styles = createToggleFormSectionStyles(this.props.theme, this.props);

        if (AvatarComponent) {
            return (
                <div className={styles.avatar}>
                    <AvatarComponent userId={String(user.id)} size="32px" />
                </div>
            );
        }

        // Default avatar rendering
        return (
            <div className={styles.avatar}>
                <div
                    style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: user.avatar ? `url(${user.avatar})` : '#ccc',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        border: '1px solid #ddd'
                    }}
                />
            </div>
        );
    };

    /**
     * Renders input component
     * @returns {ReactNode} Rendered input
     */
    private renderInput = (): ReactNode => {
        const { placeholder, disabled, InputComponent } = this.props;
        const { isInputFocused } = this.state;
        const styles = createToggleFormSectionStyles(this.props.theme, this.props);

        if (InputComponent) {
            return (
                <div className={styles.inputContainer}>
                    <InputComponent
                        placeholder={placeholder}
                        onClick={this.handleInputClick}
                        onFocus={this.handleInputFocus}
                        onBlur={this.handleInputBlur}
                        disabled={disabled}
                        className={styles.input}
                    />
                </div>
            );
        }

        // Default input rendering
        return (
            <div className={styles.inputContainer}>
                <input
                    type="text"
                    placeholder={placeholder}
                    onClick={this.handleInputClick}
                    onFocus={this.handleInputFocus}
                    onBlur={this.handleInputBlur}
                    disabled={disabled}
                    className={styles.input}
                    style={{
                        padding: '8px 12px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px',
                        background: isInputFocused ? '#fff' : '#f8f9fa'
                    }}
                />
            </div>
        );
    };

    /**
     * Renders button component
     * @returns {ReactNode} Rendered button
     */
    private renderButton = (): ReactNode => {
        const { buttonText, disabled, ButtonComponent } = this.props;
        const styles = createToggleFormSectionStyles(this.props.theme, this.props);

        if (ButtonComponent) {
            return (
                <div className={styles.button}>
                    <ButtonComponent
                        onClick={this.handleButtonClick}
                        disabled={disabled}
                    >
                        {buttonText}
                    </ButtonComponent>
                </div>
            );
        }

        // Default button rendering
        return (
            <div className={styles.button}>
                <button
                    onClick={this.handleButtonClick}
                    disabled={disabled}
                    type="button"
                    style={{
                        padding: '8px 16px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: '500',
                        background: disabled ? '#f8f9fa' : '#007bff',
                        color: disabled ? '#6c757d' : '#fff',
                        cursor: disabled ? 'not-allowed' : 'pointer'
                    }}
                >
                    {buttonText}
                </button>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId, layout } = this.props;
        const { isHovered } = this.state;
        const styles = createToggleFormSectionStyles(this.props.theme, this.props);

        return (
            <div
                className={css(styles.container, className)}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
            >
                <div className={styles.flexContainer}>
                    {this.renderAvatar()}
                    {this.renderInput()}
                    {this.renderButton()}
                </div>
            </div>
        );
    }
}

export default ToggleFormSection;
