import { IToggleFormSection } from '../../interfaces/componentInterfaces';
import { Container } from "@shared/ui/components";
import { FlexStyled } from "@shared/ui/components/layout";
import { Input } from "@shared/ui/components";
import { UserAvatarPhoto } from "@shared/ui/components/user";
import { Button } from "@shared/ui/components";

/**
 * Props for ToggleFormSection component.
 * 
 * @interface ToggleFormSectionProps
 * @extends IToggleFormSection
 */
interface ToggleFormSectionProps extends IToggleFormSection {
    // Additional props can be added here if needed
}

/**
 * ToggleFormSection component.
 * 
 * This component provides a UI section for creating a new post with toggle functionality.
 * It displays the user's avatar, an input field for starting a topic, and a button to submit
 * the post. The component implements the IToggleFormSection interface for consistent behavior
 * across the application. It supports multiple layout options and customizable styling.
 * 
 * @param {ToggleFormSectionProps} props - The component props.
 * @returns {JSX.Element} - The rendered ToggleFormSection component.
 */
const ToggleFormSection: React.FC<ToggleFormSectionProps> = ({
    user,
    handleClick,
    placeholder = "start a topic...",
    buttonText = "Post",
    disabled = false,
    layout = 'horizontal',
    className
}) => {
    const handleInputClick = () => {
        if (!disabled) {
            handleClick();
        }
    };

    const handleButtonClick = () => {
        if (!disabled) {
            handleClick();
        }
    };

    // Determine layout styles based on layout prop
    const layoutStyles = layout === 'vertical' ? {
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

    return (
        <Container
            className={className}
            style={{
                margin: "1rem 0",
                opacity: disabled ? 0.6 : 1,
                pointerEvents: disabled ? 'none' : 'auto'
            }}
        >
            <FlexStyled
                justify={layout === 'horizontal' ? "space-between" : undefined}
                align={layout === 'vertical' ? "stretch" : layout === 'stacked' ? "center" : undefined}
                gap={layoutStyles.gap}
                style={layoutStyles}
            >
                <UserAvatarPhoto userId={String(user.id)} />
                <Input
                    variant="light"
                    style={{
                        width: "100%",
                        cursor: disabled ? 'not-allowed' : 'pointer'
                    }}
                    placeholder={placeholder}
                    onClick={handleInputClick}
                    disabled={disabled}
                />
                <Button
                    variant="light"
                    onClick={handleButtonClick}
                    disabled={disabled}
                >
                    {buttonText}
                </Button>
            </FlexStyled>
        </Container>
    );
};

export default ToggleFormSection;