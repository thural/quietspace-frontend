import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for TruncatedContent component.
 * 
 * @interface ITruncatedContentProps
 * @property {string} content - The content to be displayed and potentially truncated.
 * @property {number} [maxLength] - Maximum character length before truncation.
 * @property {boolean} [showFull] - Whether to show full content initially.
 * @property {() => void} [onToggle] - Callback function when toggle is clicked.
 * @property {string} [truncationSuffix] - Suffix to add to truncated content.
 * @property {boolean} [showToggleButton] - Whether to show the toggle button.
 * @property {string} [expandText] - Text for expand button.
 * @property {string} [collapseText] - Text for collapse button.
 * @property {'character' | 'line'} [truncationType] - Type of truncation to apply.
 * @property {number} [maxLines] - Maximum number of lines for line-based truncation.
 */
export interface ITruncatedContentProps extends ISharedComponentProps {
    content: string;
    maxLength?: number;
    showFull?: boolean;
    onToggle?: () => void;
    truncationSuffix?: string;
    showToggleButton?: boolean;
    expandText?: string;
    collapseText?: string;
    truncationType?: 'character' | 'line';
    maxLines?: number;
}
