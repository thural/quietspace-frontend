import * as React from 'react';
import { ITruncatedContent } from '../../interfaces/componentInterfaces';
import Text from "@/shared/ui/components/typography/Text";
import { Button } from "@shared/ui/components";

/**
 * Props for TruncatedContent component.
 * 
 * @interface TruncatedContentProps
 * @extends ITruncatedContent
 */
interface TruncatedContentProps extends ITruncatedContent {
    // Additional props can be added here if needed
}

/**
 * TruncatedContent component.
 * 
 * This component provides content truncation functionality with expand/collapse capabilities.
 * It implements the ITruncatedContent interface for consistent behavior across the application.
 * The component can truncate text based on character count or line count, with optional
 * toggle functionality to show/hide the full content.
 * 
 * @param {TruncatedContentProps} props - The component props.
 * @returns {JSX.Element} - The rendered TruncatedContent component.
 */
const TruncatedContent: React.FC<TruncatedContentProps> = ({
    content,
    maxLength = 150,
    showFull = false,
    onToggle,
    truncationSuffix = "...",
    showToggleButton = true,
    expandText = "Show more",
    collapseText = "Show less",
    className
}) => {
    const [isExpanded, setIsExpanded] = React.useState(showFull);

    const handleToggle = () => {
        if (onToggle) {
            onToggle();
        } else {
            setIsExpanded(!isExpanded);
        }
    };

    const shouldTruncate = !isExpanded && content.length > maxLength;
    const displayContent = shouldTruncate
        ? content.substring(0, maxLength) + truncationSuffix
        : content;

    return (
        <div className={className}>
            <Text
                style={{
                    display: 'block',
                    lineHeight: '1.5',
                    color: '#333'
                }}
            >
                {displayContent}
            </Text>

            {showToggleButton && content.length > maxLength && (
                <Button
                    variant="light"
                    onClick={handleToggle}
                    style={{
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.875rem',
                        marginTop: '0.5rem',
                        border: 'none',
                        background: 'transparent',
                        color: '#007bff',
                        cursor: 'pointer'
                    }}
                >
                    {isExpanded ? collapseText : expandText}
                </Button>
            )}
        </div>
    );
};

export default TruncatedContent;