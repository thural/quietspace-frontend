import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IToggleFormSectionProps, IToggleFormSectionState } from './interfaces/ToggleFormSection';

/**
 * ToggleFormSection Service - Handles toggle form section data management and operations
 */
class ToggleFormSectionService {
    /**
     * Handle input click events
     */
    handleInputClick(handleClick: () => void, disabled: boolean): void {
        if (!disabled) {
            handleClick();
        }
    }

    /**
     * Handle button click events
     */
    handleButtonClick(handleClick: () => void, disabled: boolean): void {
        if (!disabled) {
            handleClick();
        }
    }

    /**
     * Handle input value changes
     */
    handleInputChange(value: string, onInputChange?: (value: string) => void): string {
        if (onInputChange) {
            onInputChange(value);
        }
        return value;
    }

    /**
     * Handle key press events (Enter to submit)
     */
    handleKeyPress(e: React.KeyboardEvent<HTMLInputElement>, handleClick: () => void, disabled: boolean): void {
        if (e.key === 'Enter' && !disabled) {
            e.preventDefault();
            handleClick();
        }
    }

    /**
     * Get layout-specific styles
     */
    getLayoutStyles(layout: 'horizontal' | 'vertical' | 'stacked'): React.CSSProperties {
        switch (layout) {
            case 'vertical':
                return {
                    flexDirection: 'column' as const,
                    alignItems: 'stretch' as const,
                    gap: '0.75rem'
                };
            case 'stacked':
                return {
                    flexDirection: 'column' as const,
                    alignItems: 'center' as const,
                    gap: '1rem'
                };
            default:
                return {
                    justifyContent: 'space-between' as const,
                    gap: '1rem'
                };
        }
    }

    /**
     * Validate user data
     */
    validateUser(user: any): boolean {
        return user !== null && user !== undefined;
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('ToggleFormSection error:', error);
    }
}

/**
 * ToggleFormSection Component - Class-based implementation
 * 
 * This component provides a UI section for creating a new post with toggle functionality.
 * It displays the user's avatar, an input field for starting a topic, and a button to submit
 * the post. The component implements the IToggleFormSection interface for consistent behavior
 * across the application. It supports multiple layout options and customizable styling.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IToggleFormSectionProps} props - The component props.
 * @returns {JSX.Element} - The rendered ToggleFormSection component.
 */
class ToggleFormSection extends BaseClassComponent<IToggleFormSectionProps, IToggleFormSectionState> {
    private toggleFormSectionService: ToggleFormSectionService;

    constructor(props: IToggleFormSectionProps) {
        super(props);

        this.toggleFormSectionService = new ToggleFormSectionService();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            localInputValue: props.inputValue || ''
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentDidUpdate(prevProps: IToggleFormSectionProps): void {
        if (prevProps.inputValue !== this.props.inputValue) {
            this.setState({ localInputValue: this.props.inputValue || '' });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle input click events
     */
    private handleInputClick = (): void => {
        this.toggleFormSectionService.handleInputClick(this.props.handleClick, this.props.disabled || false);
    };

    /**
     * Handle button click events
     */
    private handleButtonClick = (): void => {
        this.toggleFormSectionService.handleButtonClick(this.props.handleClick, this.props.disabled || false);
    };

    /**
     * Handle input value changes
     */
    private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const value = e.target.value;
        this.setState({ localInputValue: value });
        this.toggleFormSectionService.handleInputChange(value, this.props.onInputChange);
    };

    /**
     * Handle key press events (Enter to submit)
     */
    private handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
        this.toggleFormSectionService.handleKeyPress(e, this.props.handleClick, this.props.disabled || false);
    };

    /**
     * Render user avatar
     */
    private renderUserAvatar = (): React.ReactNode => {
        const { user } = this.props;
        const avatarUrl = user?.avatar || user?.photo;
        const userName = user?.name || user?.username || 'User';

        if (avatarUrl) {
            return (
                <img
                    src={avatarUrl}
                    alt={userName}
                    className="user-avatar"
                />
            );
        }

        return (
            <div className="user-avatar-placeholder">
                {userName.charAt(0).toUpperCase()}
            </div>
        );
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="toggle-form-section-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            placeholder = "start a topic...",
            buttonText = "Post",
            disabled = false,
            layout = 'horizontal',
            className,
            testId
        } = this.props;
        const { localInputValue } = this.state;

        const layoutStyles = this.toggleFormSectionService.getLayoutStyles(layout);

        return (
            <div
                className={`toggle-form-section ${layout} ${className || ''}`}
                data-testid={testId}
                style={{
                    margin: "1rem 0",
                    opacity: disabled ? 0.6 : 1,
                    pointerEvents: disabled ? 'none' : 'auto'
                }}
            >
                {this.renderError()}

                <div
                    className="form-content"
                    style={layoutStyles}
                >
                    {this.renderUserAvatar()}

                    <input
                        type="text"
                        className="form-input"
                        placeholder={placeholder}
                        value={localInputValue}
                        onChange={this.handleInputChange}
                        onClick={this.handleInputClick}
                        onKeyPress={this.handleKeyPress}
                        disabled={disabled}
                        style={{
                            width: "100%",
                            cursor: disabled ? 'not-allowed' : 'pointer'
                        }}
                    />

                    <button
                        className="form-button"
                        onClick={this.handleButtonClick}
                        disabled={disabled}
                    >
                        {buttonText}
                    </button>
                </div>
            </div>
        );
    }
}

export default ToggleFormSection;
