/**
 * TruncatedContent Component Interfaces
 * 
 * Defines TypeScript interfaces for the TruncatedContent component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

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

export interface ITruncatedContentState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    isExpanded: boolean;
    shouldTruncate: boolean;
    displayContent: string;
    shouldShowToggleButton: boolean;
}

export interface ITruncatedContentService {
    handleToggle(currentExpanded: boolean, onToggle?: () => void): boolean;
    shouldTruncateContent(content: string, isExpanded: boolean, truncationType: 'character' | 'line', maxLength: number, maxLines: number): boolean;
    getDisplayContent(content: string, shouldTruncate: boolean, truncationType: 'character' | 'line', maxLength: number, truncationSuffix: string, maxLines: number): string;
    shouldShowToggleButton(showToggleButton: boolean, content: string, truncationType: 'character' | 'line', maxLength: number, maxLines: number): boolean;
    validateContent(content: string): boolean;
    handleError(error: Error): void;
}
