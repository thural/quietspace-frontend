import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { ITruncatedContentProps, ITruncatedContentState } from './interfaces/TruncatedContent';

/**
 * TruncatedContent Service - Handles truncated content data management and operations
 */
class TruncatedContentService {
    /**
     * Handle toggle action
     */
    handleToggle(currentExpanded: boolean, onToggle?: () => void): boolean {
        const newExpanded = !currentExpanded;
        if (onToggle) {
            onToggle();
        }
        return newExpanded;
    }

    /**
     * Determines if content should be truncated
     */
    shouldTruncateContent(content: string, isExpanded: boolean, truncationType: 'character' | 'line', maxLength: number, maxLines: number): boolean {
        if (isExpanded) return false;

        if (truncationType === 'character') {
            return content.length > maxLength;
        } else {
            // For line-based truncation, we'll estimate based on average line length
            const estimatedLines = Math.ceil(content.length / 80); // ~80 chars per line
            return estimatedLines > maxLines;
        }
    }

    /**
     * Gets the display content based on truncation settings
     */
    getDisplayContent(content: string, shouldTruncate: boolean, truncationType: 'character' | 'line', maxLength: number, truncationSuffix: string, maxLines: number): string {
        if (!shouldTruncate) return content;

        if (truncationType === 'character') {
            return content.substring(0, maxLength) + truncationSuffix;
        } else {
            // For line-based truncation, estimate characters based on maxLines
            const estimatedChars = maxLines * 80; // ~80 chars per line
            return content.substring(0, Math.min(estimatedChars, content.length)) + truncationSuffix;
        }
    }

    /**
     * Determines if toggle button should be shown
     */
    shouldShowToggleButton(showToggleButton: boolean, content: string, truncationType: 'character' | 'line', maxLength: number, maxLines: number): boolean {
        return showToggleButton && (
            (truncationType === 'character' && content.length > maxLength) ||
            (truncationType === 'line' && Math.ceil(content.length / 80) > maxLines)
        );
    }

    /**
     * Validate content
     */
    validateContent(content: string): boolean {
        return typeof content === 'string' && content.length > 0;
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('TruncatedContent error:', error);
    }
}

/**
 * TruncatedContent Component - Class-based implementation
 * 
 * This component provides content truncation functionality with expand/collapse capabilities.
 * It implements the ITruncatedContent interface for consistent behavior across the application.
 * The component can truncate text based on character count or line count, with optional
 * toggle functionality to show/hide the full content.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {ITruncatedContentProps} props - The component props.
 * @returns {JSX.Element} - The rendered TruncatedContent component.
 */
class TruncatedContent extends BaseClassComponent<ITruncatedContentProps, ITruncatedContentState> {
    private truncatedContentService: TruncatedContentService;

    constructor(props: ITruncatedContentProps) {
        super(props);

        this.truncatedContentService = new TruncatedContentService();

        // Calculate initial state based on props
        const initialExpanded = props.showFull || false;
        const initialShouldTruncate = this.truncatedContentService.shouldTruncateContent(
            props.content,
            initialExpanded,
            props.truncationType || 'character',
            props.maxLength || 150,
            props.maxLines || 3
        );
        const initialDisplayContent = this.truncatedContentService.getDisplayContent(
            props.content,
            initialShouldTruncate,
            props.truncationType || 'character',
            props.maxLength || 150,
            props.truncationSuffix || "...",
            props.maxLines || 3
        );
        const initialShouldShowToggleButton = this.truncatedContentService.shouldShowToggleButton(
            props.showToggleButton || true,
            props.content,
            props.truncationType || 'character',
            props.maxLength || 150,
            props.maxLines || 3
        );

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            isExpanded: initialExpanded,
            shouldTruncate: initialShouldTruncate,
            displayContent: initialDisplayContent,
            shouldShowToggleButton: initialShouldShowToggleButton
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentDidUpdate(prevProps: ITruncatedContentProps): void {
        if (prevProps.content !== this.props.content ||
            prevProps.showFull !== this.props.showFull ||
            prevProps.maxLength !== this.props.maxLength ||
            prevProps.truncationType !== this.props.truncationType ||
            prevProps.maxLines !== this.props.maxLines) {

            const shouldTruncate = this.truncatedContentService.shouldTruncateContent(
                this.props.content,
                this.state.isExpanded,
                this.props.truncationType || 'character',
                this.props.maxLength || 150,
                this.props.maxLines || 3
            );
            const displayContent = this.truncatedContentService.getDisplayContent(
                this.props.content,
                shouldTruncate,
                this.props.truncationType || 'character',
                this.props.maxLength || 150,
                this.props.truncationSuffix || "...",
                this.props.maxLines || 3
            );
            const shouldShowToggleButton = this.truncatedContentService.shouldShowToggleButton(
                this.props.showToggleButton || true,
                this.props.content,
                this.props.truncationType || 'character',
                this.props.maxLength || 150,
                this.props.maxLines || 3
            );

            this.setState({
                shouldTruncate,
                displayContent,
                shouldShowToggleButton
            });
        }

        if (prevProps.showFull !== this.props.showFull) {
            this.setState({ isExpanded: this.props.showFull || false });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle toggle action
     */
    private handleToggle = (): void => {
        const newExpanded = this.truncatedContentService.handleToggle(this.state.isExpanded, this.props.onToggle);
        this.setState({ isExpanded: newExpanded });
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="truncated-content-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            expandText = "Show more",
            collapseText = "Show less",
            className,
            testId
        } = this.props;
        const { isExpanded, displayContent, shouldShowToggleButton } = this.state;

        return (
            <div
                className={`truncated-content ${className || ''}`}
                data-testid={testId}
            >
                {this.renderError()}

                <div className="content-text">
                    {displayContent}
                </div>

                {shouldShowToggleButton && (
                    <button
                        className="toggle-button"
                        onClick={this.handleToggle}
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? collapseText : expandText}
                    >
                        {isExpanded ? collapseText : expandText}
                    </button>
                )}
            </div>
        );
    }
}

export default TruncatedContent;
