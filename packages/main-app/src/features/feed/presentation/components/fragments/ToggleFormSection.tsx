/** @jsxImportSource @emotion/css */
import React, { ReactNode } from 'react';
import { IToggleFormSection } from '../../interfaces/componentInterfaces';
import { Container, FlexContainer, Input, Button, Image } from '@quiet-space/ui-library';
import { BaseClassComponent, IBaseComponentProps } from "@/shared/components/base/BaseClassComponent";

/**
 * Props for ToggleFormSection component.
 * 
 * @interface ToggleFormSectionProps
 * @extends IToggleFormSection
 */
interface ToggleFormSectionProps extends IToggleFormSection, IBaseComponentProps {
    // Additional props can be added here if needed
}

/**
 * State for ToggleFormSection component
 */
interface ToggleFormSectionState {
    // No additional state needed as all data comes from props
}

/**
 * ToggleFormSection component.
 * 
 * This component provides a UI section for creating a new post with toggle functionality.
 * It displays user's avatar, an input field for starting a topic, and a button to submit
 * post. The component implements IToggleFormSection interface for consistent behavior
 * across application. It supports multiple layout options and customizable styling.
 * 
 * Converted to class-based component following enterprise patterns with proper lifecycle handling.
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2023-01-01
 */
class ToggleFormSection extends BaseClassComponent<ToggleFormSectionProps, ToggleFormSectionState> {

    protected override getInitialState(): Partial<ToggleFormSectionState> {
        return {};
    }

    private handleInputClick = (): void => {
        const { disabled, handleClick } = this.props;
        if (!disabled) {
            handleClick();
        }
    };

    private handleButtonClick = (): void => {
        const { disabled, handleClick } = this.props;
        if (!disabled) {
            handleClick();
        }
    };

    private getLayoutStyles = () => {
        const { layout = 'horizontal' } = this.props;

        return layout === 'vertical' ? {
            flexDirection: 'column' as const,
            alignItems: 'stretch' as const,
            gap: '0.75rem'
        } : layout === 'stacked' ? {
            flexDirection: 'column' as const,
            alignItems: 'center' as const,
            gap: '1rem'
        } : {
            justifyContent: 'space-between' as const,
            gap: '1rem'
        };
    };

    protected override renderContent(): ReactNode {
        const {
            user,
            placeholder = "start a topic...",
            buttonText = "Post",
            disabled = false,
            layout = 'horizontal',
            className
        } = this.props;

        const layoutStyles = this.getLayoutStyles();

        return (
            <Container
                className={className}
                style={{
                    margin: "1rem 0",
                    opacity: disabled ? 0.6 : 1,
                    pointerEvents: disabled ? 'none' : 'auto'
                }}
            >
                <FlexContainer
                    justify={layout === 'horizontal' ? "space-between" : undefined}
                    align={layout === 'vertical' ? "stretch" : layout === 'stacked' ? "center" : undefined}
                    gap={layoutStyles.gap}
                    style={layoutStyles}
                >
                    <Image
                        src={`/api/users/${user.id}/avatar`}
                        alt={`${user.name || 'User'} avatar`}
                        size="sm"
                        variant="circle"
                    />
                    <Input
                        variant="light"
                        style={{
                            width: "100%",
                            cursor: disabled ? 'not-allowed' : 'pointer'
                        }}
                        placeholder={placeholder}
                        onClick={this.handleInputClick}
                        disabled={disabled}
                    />
                    <Button
                        variant="light"
                        onClick={this.handleButtonClick}
                        disabled={disabled}
                    >
                        {buttonText}
                    </Button>
                </FlexContainer>
            </Container>
        );
    }
}

export default ToggleFormSection;