import { Container } from "@/shared/ui/components/layout/Container";
import Clickable from "@/shared/Clickable";
import ListMenu from "@/shared/ListMenu";
import { IComboMenu } from "../../interfaces/componentInterfaces";

/**
 * Props for ComboMenu component.
 * 
 * @interface ComboMenuProps
 * @extends IComboMenu
 */
interface ComboMenuProps extends IComboMenu {
    // Additional props can be added here if needed
}

/**
 * ComboMenu component.
 * 
 * This component renders a dropdown menu (combo box) that displays a list of options.
 * It implements the IComboMenu interface for consistent behavior across the application.
 * The currently selected option is shown prominently, and users can select from the
 * available options with proper accessibility and event handling.
 * 
 * @param {ComboMenuProps} props - The component props.
 * @returns {JSX.Element} - The rendered ComboMenu component.
 */
const ComboMenu: React.FC<ComboMenuProps> = ({
    options,
    selectedOption,
    textContent,
    handleSelect,
    className,
    variant = 'default',
    disabled = false,
    placeholder
}) => {
    const handleOptionClick = (option: string) => {
        if (!disabled) {
            handleSelect(option);
        }
    };

    const displayText = placeholder && !selectedOption
        ? placeholder
        : `${selectedOption} ${textContent}`;

    return (
        <Container className={className} style={{ position: "relative" }}>
            <ListMenu menuIcon={displayText}>
                {options.map((option, index) => (
                    <Clickable
                        key={index}
                        onClick={() => handleOptionClick(option)}
                        disabled={disabled}
                    >
                        {option}
                    </Clickable>
                ))}
            </ListMenu>
        </Container>
    );
};

export default ComboMenu;